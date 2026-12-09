use crate::commands::AppState;
use neopad_core::{load_config, lock_workspace_for_write, save_config, NotionConfig, Workspace};
use reqwest::{
    header::{HeaderValue, AUTHORIZATION, CONTENT_TYPE},
    redirect::Policy,
    Client, StatusCode,
};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::time::Duration;
use tauri::State;
use url::Url;

const KEYRING_SERVICE: &str = "com.neopad.app";
const KEYRING_USER: &str = "notion-integration-token";
const NOTION_API_BASE: &str = "https://api.notion.com";
const NOTION_API_VERSION: &str = "2026-12-01";
const NOTION_CONNECT_TIMEOUT: Duration = Duration::from_secs(10);
const NOTION_REQUEST_TIMEOUT: Duration = Duration::from_secs(30);
// Conservative ceiling below Notion's 500 KB request limit.
const MAX_REQUEST_BODY_BYTES: usize = 480 * 1024;
const MAX_RESPONSE_BYTES: usize = 2 * 1024 * 1024;
const MAX_DETAIL_CHARS: usize = 240;

#[derive(Debug, Clone, Copy, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub enum NotionTokenStatus {
    Configured,
    NotConfigured,
    Unavailable,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct NotionConfigInfo {
    pub parent_page_id: String,
    pub parent_page_title: String,
    pub token_configured: bool,
    pub token_status: NotionTokenStatus,
    pub token_storage_error: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct NotionTestResult {
    pub parent_page_id: String,
    pub parent_page_title: String,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct NotionSendRequest {
    pub title: String,
    pub markdown: String,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct NotionSendResult {
    pub page_id: String,
    pub url: String,
}

#[derive(Debug, Clone, Copy, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub enum NotionErrorCode {
    InvalidParentPage,
    CustomDomainUrl,
    NotConfigured,
    KeyringUnavailable,
    EmptyToken,
    EmptyNote,
    PayloadTooLarge,
    ConnectionFailed,
    Unauthorized,
    TargetInaccessible,
    NotAPage,
    InvalidContent,
    RateLimited,
    ServerError,
    OutcomeUnknown,
    ConfigIo,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct NotionCommandError {
    pub code: NotionErrorCode,
    pub message: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub status: Option<u16>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub notion_code: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub request_id: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub retry_after_seconds: Option<u64>,
}

impl NotionCommandError {
    fn new(code: NotionErrorCode, message: impl Into<String>) -> Self {
        Self {
            code,
            message: message.into(),
            status: None,
            notion_code: None,
            request_id: None,
            retry_after_seconds: None,
        }
    }

    fn with_http_meta(
        mut self,
        status: Option<u16>,
        notion_code: Option<String>,
        request_id: Option<String>,
        retry_after_seconds: Option<u64>,
    ) -> Self {
        self.status = status;
        self.notion_code = notion_code;
        self.request_id = request_id;
        self.retry_after_seconds = retry_after_seconds;
        self
    }
}

trait TokenStore {
    fn read_token(&self) -> Result<Option<String>, String>;
    fn write_token(&self, token: &str) -> Result<(), String>;
    fn delete_token(&self) -> Result<(), String>;
}

struct SystemKeyringStore;

impl SystemKeyringStore {
    fn entry() -> keyring::Result<keyring::Entry> {
        keyring::Entry::new(KEYRING_SERVICE, KEYRING_USER)
    }
}

impl TokenStore for SystemKeyringStore {
    fn read_token(&self) -> Result<Option<String>, String> {
        match Self::entry().and_then(|entry| entry.get_password()) {
            Ok(token) => {
                let trimmed = token.trim();
                if trimmed.is_empty() {
                    Ok(None)
                } else {
                    Ok(Some(trimmed.to_owned()))
                }
            }
            Err(keyring::Error::NoEntry) => Ok(None),
            Err(error) => Err(sanitize_storage_error(&error.to_string())),
        }
    }

    fn write_token(&self, token: &str) -> Result<(), String> {
        Self::entry()
            .and_then(|entry| entry.set_password(token))
            .map_err(|error| sanitize_storage_error(&error.to_string()))
    }

    fn delete_token(&self) -> Result<(), String> {
        match Self::entry().and_then(|entry| entry.delete_credential()) {
            Ok(()) | Err(keyring::Error::NoEntry) => Ok(()),
            Err(error) => Err(sanitize_storage_error(&error.to_string())),
        }
    }
}

fn sanitize_storage_error(raw: &str) -> String {
    let cleaned = raw.replace(['\r', '\n'], " ");
    cleaned.trim().chars().take(MAX_DETAIL_CHARS).collect()
}

fn config_info(
    workspace: &Workspace,
    store: &dyn TokenStore,
) -> Result<NotionConfigInfo, NotionCommandError> {
    let notion = load_config(workspace)
        .map_err(|error| {
            NotionCommandError::new(
                NotionErrorCode::ConfigIo,
                format!("failed to read config: {error}"),
            )
        })?
        .notion;
    Ok(build_config_info(notion, store))
}

fn build_config_info(notion: NotionConfig, store: &dyn TokenStore) -> NotionConfigInfo {
    match store.read_token() {
        Ok(Some(_)) => NotionConfigInfo {
            parent_page_id: notion.parent_page_id,
            parent_page_title: notion.parent_page_title,
            token_configured: true,
            token_status: NotionTokenStatus::Configured,
            token_storage_error: None,
        },
        Ok(None) => NotionConfigInfo {
            parent_page_id: notion.parent_page_id,
            parent_page_title: notion.parent_page_title,
            token_configured: false,
            token_status: NotionTokenStatus::NotConfigured,
            token_storage_error: None,
        },
        Err(error) => NotionConfigInfo {
            parent_page_id: notion.parent_page_id,
            parent_page_title: notion.parent_page_title,
            token_configured: false,
            token_status: NotionTokenStatus::Unavailable,
            token_storage_error: Some(error),
        },
    }
}

fn load_ready_credentials(
    workspace: &Workspace,
    store: &dyn TokenStore,
) -> Result<(String, String), NotionCommandError> {
    let notion = load_config(workspace)
        .map_err(|error| {
            NotionCommandError::new(
                NotionErrorCode::ConfigIo,
                format!("failed to read config: {error}"),
            )
        })?
        .notion;
    let parent_page_id = parse_uuid_or_hex32(notion.parent_page_id.trim()).ok_or_else(|| {
        NotionCommandError::new(
            NotionErrorCode::NotConfigured,
            "Notion target parent page is not configured",
        )
    })?;
    let token = match store.read_token() {
        Ok(Some(token)) => token,
        Ok(None) => {
            return Err(NotionCommandError::new(
                NotionErrorCode::NotConfigured,
                "Notion integration token is not configured",
            ))
        }
        Err(error) => {
            return Err(NotionCommandError::new(
                NotionErrorCode::KeyringUnavailable,
                format!("System credential store is unavailable: {error}"),
            ))
        }
    };
    Ok((parent_page_id, token))
}

fn save_parent_page(
    workspace: &Workspace,
    store: &dyn TokenStore,
    raw_target: &str,
) -> Result<NotionConfigInfo, NotionCommandError> {
    let normalized = parse_parent_page_id(raw_target)?;
    let _lock = lock_workspace_for_write(workspace).map_err(|error| {
        NotionCommandError::new(
            NotionErrorCode::ConfigIo,
            format!("failed to lock workspace: {error}"),
        )
    })?;
    let mut app_config = load_config(workspace).map_err(|error| {
        NotionCommandError::new(
            NotionErrorCode::ConfigIo,
            format!("failed to read config: {error}"),
        )
    })?;
    let target_changed = app_config.notion.parent_page_id != normalized;
    app_config.notion.parent_page_id = normalized;
    if target_changed {
        app_config.notion.parent_page_title.clear();
    }
    save_config(workspace, &app_config).map_err(|error| {
        NotionCommandError::new(
            NotionErrorCode::ConfigIo,
            format!("failed to save config: {error}"),
        )
    })?;
    Ok(build_config_info(app_config.notion, store))
}

fn clear_parent_page(
    workspace: &Workspace,
    store: &dyn TokenStore,
) -> Result<NotionConfigInfo, NotionCommandError> {
    let _lock = lock_workspace_for_write(workspace).map_err(|error| {
        NotionCommandError::new(
            NotionErrorCode::ConfigIo,
            format!("failed to lock workspace: {error}"),
        )
    })?;
    let mut app_config = load_config(workspace).map_err(|error| {
        NotionCommandError::new(
            NotionErrorCode::ConfigIo,
            format!("failed to read config: {error}"),
        )
    })?;
    app_config.notion = NotionConfig::default();
    save_config(workspace, &app_config).map_err(|error| {
        NotionCommandError::new(
            NotionErrorCode::ConfigIo,
            format!("failed to save config: {error}"),
        )
    })?;
    Ok(build_config_info(app_config.notion, store))
}

fn cache_parent_page_title(
    workspace: &Workspace,
    expected_parent_page_id: &str,
    title: &str,
) -> Result<(), NotionCommandError> {
    let _lock = lock_workspace_for_write(workspace).map_err(|error| {
        NotionCommandError::new(
            NotionErrorCode::ConfigIo,
            format!("failed to lock workspace: {error}"),
        )
    })?;
    let mut app_config = load_config(workspace).map_err(|error| {
        NotionCommandError::new(
            NotionErrorCode::ConfigIo,
            format!("failed to read config: {error}"),
        )
    })?;
    if app_config.notion.parent_page_id == expected_parent_page_id {
        app_config.notion.parent_page_title = title.to_owned();
        save_config(workspace, &app_config).map_err(|error| {
            NotionCommandError::new(
                NotionErrorCode::ConfigIo,
                format!("failed to save config: {error}"),
            )
        })?;
    }
    Ok(())
}

fn save_token(
    workspace: &Workspace,
    store: &dyn TokenStore,
    raw_token: &str,
) -> Result<NotionConfigInfo, NotionCommandError> {
    let token = raw_token.trim();
    if token.is_empty() {
        return Err(NotionCommandError::new(
            NotionErrorCode::EmptyToken,
            "Notion integration token cannot be empty",
        ));
    }
    store.write_token(token).map_err(|error| {
        NotionCommandError::new(
            NotionErrorCode::KeyringUnavailable,
            format!("failed to save token in secure storage: {error}"),
        )
    })?;
    config_info(workspace, store)
}

fn clear_token(
    workspace: &Workspace,
    store: &dyn TokenStore,
) -> Result<NotionConfigInfo, NotionCommandError> {
    store.delete_token().map_err(|error| {
        NotionCommandError::new(
            NotionErrorCode::KeyringUnavailable,
            format!("failed to clear token from secure storage: {error}"),
        )
    })?;
    config_info(workspace, store)
}

#[tauri::command]
pub fn get_notion_config_command(
    state: State<'_, AppState>,
) -> Result<NotionConfigInfo, NotionCommandError> {
    config_info(&state.workspace, &SystemKeyringStore)
}

#[tauri::command]
pub fn save_notion_parent_page_command(
    state: State<'_, AppState>,
    target: String,
) -> Result<NotionConfigInfo, NotionCommandError> {
    save_parent_page(&state.workspace, &SystemKeyringStore, &target)
}

#[tauri::command]
pub fn clear_notion_parent_page_command(
    state: State<'_, AppState>,
) -> Result<NotionConfigInfo, NotionCommandError> {
    clear_parent_page(&state.workspace, &SystemKeyringStore)
}

#[tauri::command]
pub fn save_notion_token_command(
    state: State<'_, AppState>,
    token: String,
) -> Result<NotionConfigInfo, NotionCommandError> {
    save_token(&state.workspace, &SystemKeyringStore, &token)
}

#[tauri::command]
pub fn clear_notion_token_command(
    state: State<'_, AppState>,
) -> Result<NotionConfigInfo, NotionCommandError> {
    clear_token(&state.workspace, &SystemKeyringStore)
}

#[tauri::command]
pub async fn test_notion_connection_command(
    state: State<'_, AppState>,
) -> Result<NotionTestResult, NotionCommandError> {
    let (parent_page_id, token) = load_ready_credentials(&state.workspace, &SystemKeyringStore)?;
    let transport = ReqwestTransport::new()?;
    let title = test_connection_with_transport(&transport, &parent_page_id, &token).await?;
    let _ = cache_parent_page_title(&state.workspace, &parent_page_id, &title);
    Ok(NotionTestResult {
        parent_page_id,
        parent_page_title: title,
    })
}

#[tauri::command]
pub async fn send_note_to_notion_command(
    state: State<'_, AppState>,
    request: NotionSendRequest,
) -> Result<NotionSendResult, NotionCommandError> {
    if request.markdown.trim().is_empty() {
        return Err(NotionCommandError::new(
            NotionErrorCode::EmptyNote,
            "Cannot send an empty note to Notion",
        ));
    }
    let (parent_page_id, token) = load_ready_credentials(&state.workspace, &SystemKeyringStore)?;
    let transport = ReqwestTransport::new()?;
    create_page_with_transport(
        &transport,
        &parent_page_id,
        &token,
        &request.title,
        &request.markdown,
    )
    .await
}

pub fn parse_parent_page_id(raw: &str) -> Result<String, NotionCommandError> {
    let trimmed = raw.trim();
    if trimmed.is_empty() {
        return Err(NotionCommandError::new(
            NotionErrorCode::InvalidParentPage,
            "Enter a Notion page URL or page ID",
        ));
    }

    if let Some(normalized) = parse_uuid_or_hex32(trimmed) {
        return Ok(normalized);
    }

    if trimmed.contains("://") {
        let parsed = Url::parse(trimmed).map_err(|_| {
            NotionCommandError::new(
                NotionErrorCode::InvalidParentPage,
                "Invalid Notion page URL or page ID",
            )
        })?;
        if !matches!(parsed.scheme(), "https" | "http") {
            return Err(NotionCommandError::new(
                NotionErrorCode::InvalidParentPage,
                "Invalid Notion page URL or page ID",
            ));
        }
        if !parsed.username().is_empty() || parsed.password().is_some() {
            return Err(NotionCommandError::new(
                NotionErrorCode::InvalidParentPage,
                "Notion page URL cannot contain credentials",
            ));
        }
        let host = parsed.host_str().ok_or_else(|| {
            NotionCommandError::new(
                NotionErrorCode::InvalidParentPage,
                "Invalid Notion page URL or page ID",
            )
        })?;
        if !is_notion_host(host) {
            return Err(NotionCommandError::new(
                NotionErrorCode::CustomDomainUrl,
                "Unrecognized custom domain link; paste the Notion page ID directly",
            ));
        }
        let last_segment = parsed
            .path_segments()
            .and_then(|mut segments| segments.rfind(|seg| !seg.is_empty()))
            .ok_or_else(|| {
                NotionCommandError::new(
                    NotionErrorCode::InvalidParentPage,
                    "Notion link does not contain a page ID in its path",
                )
            })?;
        return extract_page_id_from_segment(last_segment).ok_or_else(|| {
            NotionCommandError::new(
                NotionErrorCode::InvalidParentPage,
                "Could not extract a valid page ID from the Notion link",
            )
        });
    }

    Err(NotionCommandError::new(
        NotionErrorCode::InvalidParentPage,
        "Invalid Notion page URL or page ID",
    ))
}

fn is_notion_host(host: &str) -> bool {
    let lower = host.to_ascii_lowercase();
    lower == "notion.so"
        || lower == "notion.site"
        || lower.ends_with(".notion.so")
        || lower.ends_with(".notion.site")
}

fn extract_page_id_from_segment(segment: &str) -> Option<String> {
    if let Some(id) = parse_uuid_or_hex32(segment) {
        return Some(id);
    }
    if segment.len() > 37 && segment.is_char_boundary(segment.len() - 37) {
        let split_at = segment.len() - 37;
        if segment.as_bytes()[split_at] == b'-' {
            if let Some(id) = parse_uuid_or_hex32(&segment[split_at + 1..]) {
                return Some(id);
            }
        }
    }
    if segment.len() > 33 && segment.is_char_boundary(segment.len() - 33) {
        let split_at = segment.len() - 33;
        if segment.as_bytes()[split_at] == b'-' {
            if let Some(id) = parse_uuid_or_hex32(&segment[split_at + 1..]) {
                return Some(id);
            }
        }
    }
    None
}

fn parse_uuid_or_hex32(input: &str) -> Option<String> {
    let bytes = input.as_bytes();
    if bytes.len() == 32 && bytes.iter().all(u8::is_ascii_hexdigit) {
        let lower = input.to_ascii_lowercase();
        return Some(format!(
            "{}-{}-{}-{}-{}",
            &lower[0..8],
            &lower[8..12],
            &lower[12..16],
            &lower[16..20],
            &lower[20..32]
        ));
    }
    if bytes.len() == 36
        && bytes[8] == b'-'
        && bytes[13] == b'-'
        && bytes[18] == b'-'
        && bytes[23] == b'-'
        && bytes
            .iter()
            .enumerate()
            .all(|(idx, byte)| matches!(idx, 8 | 13 | 18 | 23) || byte.is_ascii_hexdigit())
    {
        return Some(input.to_ascii_lowercase());
    }
    None
}

fn construct_notion_page_url(page_id: &str) -> Option<String> {
    let normalized = parse_uuid_or_hex32(page_id)?;
    let compact: String = normalized.chars().filter(|ch| *ch != '-').collect();
    Some(format!("https://www.notion.so/{compact}"))
}

fn validated_notion_https_url(raw: &str) -> Option<String> {
    let parsed = Url::parse(raw.trim()).ok()?;
    if parsed.scheme() != "https" {
        return None;
    }
    if !parsed.username().is_empty() || parsed.password().is_some() {
        return None;
    }
    let host = parsed.host_str()?;
    if !is_notion_host(host) {
        return None;
    }
    Some(parsed.to_string())
}

#[derive(Debug, Serialize)]
struct CreatePageRequest<'a> {
    parent: CreatePageParent<'a>,
    properties: CreatePageProperties<'a>,
    markdown_version: &'static str,
    markdown: &'a str,
}

#[derive(Debug, Serialize)]
struct CreatePageParent<'a> {
    #[serde(rename = "type")]
    parent_type: &'static str,
    page_id: &'a str,
}

#[derive(Debug, Serialize)]
struct CreatePageProperties<'a> {
    title: CreatePageTitleProperty<'a>,
}

#[derive(Debug, Serialize)]
struct CreatePageTitleProperty<'a> {
    #[serde(rename = "type")]
    property_type: &'static str,
    title: [CreatePageRichText<'a>; 1],
}

#[derive(Debug, Serialize)]
struct CreatePageRichText<'a> {
    #[serde(rename = "type")]
    text_type: &'static str,
    text: CreatePageTextContent<'a>,
}

#[derive(Debug, Serialize)]
struct CreatePageTextContent<'a> {
    content: &'a str,
}

fn build_create_page_payload(
    parent_page_id: &str,
    title: &str,
    markdown: &str,
) -> Result<Vec<u8>, NotionCommandError> {
    if markdown.trim().is_empty() {
        return Err(NotionCommandError::new(
            NotionErrorCode::EmptyNote,
            "Cannot send an empty note to Notion",
        ));
    }
    let normalized_parent = parse_uuid_or_hex32(parent_page_id.trim()).ok_or_else(|| {
        NotionCommandError::new(
            NotionErrorCode::InvalidParentPage,
            "Notion target parent page ID is invalid",
        )
    })?;
    let trimmed_title = title.trim();
    let effective_title = if trimmed_title.is_empty() {
        "Untitled"
    } else {
        trimmed_title
    };
    let payload = CreatePageRequest {
        parent: CreatePageParent {
            parent_type: "page_id",
            page_id: &normalized_parent,
        },
        properties: CreatePageProperties {
            title: CreatePageTitleProperty {
                property_type: "title",
                title: [CreatePageRichText {
                    text_type: "text",
                    text: CreatePageTextContent {
                        content: effective_title,
                    },
                }],
            },
        },
        markdown_version: "v2",
        markdown,
    };
    let bytes = serde_json::to_vec(&payload).map_err(|error| {
        NotionCommandError::new(
            NotionErrorCode::InvalidContent,
            format!("failed to serialize Notion payload: {error}"),
        )
    })?;
    if bytes.len() > MAX_REQUEST_BODY_BYTES {
        return Err(NotionCommandError::new(
            NotionErrorCode::PayloadTooLarge,
            "Note exceeds the safe Notion request size limit; split it into smaller notes before sending",
        ));
    }
    Ok(bytes)
}

fn http_client() -> Result<Client, NotionCommandError> {
    http_client_with_timeouts(NOTION_CONNECT_TIMEOUT, NOTION_REQUEST_TIMEOUT)
}

fn http_client_with_timeouts(
    connect_timeout: Duration,
    request_timeout: Duration,
) -> Result<Client, NotionCommandError> {
    Client::builder()
        .redirect(Policy::none())
        .connect_timeout(connect_timeout)
        .timeout(request_timeout)
        .build()
        .map_err(|error| {
            NotionCommandError::new(
                NotionErrorCode::ConnectionFailed,
                format!("failed to initialize Notion HTTP client: {error}"),
            )
        })
}

fn bearer_header(token: &str) -> Result<HeaderValue, NotionCommandError> {
    HeaderValue::from_str(&format!("Bearer {}", token.trim())).map_err(|_| {
        NotionCommandError::new(
            NotionErrorCode::Unauthorized,
            "Notion integration token contains invalid header characters",
        )
    })
}

struct RawHttpResponse {
    status: StatusCode,
    retry_after: Option<String>,
    body: Vec<u8>,
}

enum TransportError {
    Connect,
    TimeoutOrInterrupted,
}

trait NotionTransport {
    async fn execute(&self, request: reqwest::Request) -> Result<RawHttpResponse, TransportError>;
    fn client(&self) -> &Client;
    fn base_url(&self) -> &str;
}

struct ReqwestTransport {
    client: Client,
}

impl ReqwestTransport {
    fn new() -> Result<Self, NotionCommandError> {
        Ok(Self {
            client: http_client()?,
        })
    }
}

impl NotionTransport for ReqwestTransport {
    async fn execute(&self, request: reqwest::Request) -> Result<RawHttpResponse, TransportError> {
        let is_write = request.method() == reqwest::Method::POST;
        let response = self.client.execute(request).await.map_err(|error| {
            if error.is_connect() {
                TransportError::Connect
            } else {
                eprintln!(
                    "Notion HTTP transport error (write={is_write}, timeout={})",
                    error.is_timeout()
                );
                TransportError::TimeoutOrInterrupted
            }
        })?;
        let status = response.status();
        let retry_after = response
            .headers()
            .get("retry-after")
            .and_then(|value| value.to_str().ok())
            .map(str::to_owned);
        let body = read_bounded_body(response)
            .await
            .map_err(|_| TransportError::TimeoutOrInterrupted)?;
        Ok(RawHttpResponse {
            status,
            retry_after,
            body,
        })
    }

    fn client(&self) -> &Client {
        &self.client
    }

    fn base_url(&self) -> &str {
        NOTION_API_BASE
    }
}

fn build_get_page_request(
    client: &Client,
    base_url: &str,
    parent_page_id: &str,
    token: &str,
) -> Result<reqwest::Request, NotionCommandError> {
    let url = format!(
        "{}/v1/pages/{parent_page_id}",
        base_url.trim_end_matches('/')
    );
    client
        .get(&url)
        .header(AUTHORIZATION, bearer_header(token)?)
        .header("Notion-Version", NOTION_API_VERSION)
        .build()
        .map_err(|error| {
            NotionCommandError::new(
                NotionErrorCode::ConnectionFailed,
                format!("failed to construct Notion GET request: {error}"),
            )
        })
}

fn build_create_page_request(
    client: &Client,
    base_url: &str,
    parent_page_id: &str,
    token: &str,
    title: &str,
    markdown: &str,
) -> Result<reqwest::Request, NotionCommandError> {
    let body_bytes = build_create_page_payload(parent_page_id, title, markdown)?;
    let url = format!("{}/v1/pages", base_url.trim_end_matches('/'));
    client
        .post(&url)
        .header(AUTHORIZATION, bearer_header(token)?)
        .header(CONTENT_TYPE, "application/json")
        .header("Notion-Version", NOTION_API_VERSION)
        .body(body_bytes)
        .build()
        .map_err(|error| {
            NotionCommandError::new(
                NotionErrorCode::ConnectionFailed,
                format!("failed to construct Notion POST request: {error}"),
            )
        })
}

async fn read_bounded_body(mut response: reqwest::Response) -> Result<Vec<u8>, ()> {
    if response
        .content_length()
        .is_some_and(|size| size > MAX_RESPONSE_BYTES as u64)
    {
        return Err(());
    }
    let mut bytes = Vec::new();
    while let Some(chunk) = response.chunk().await.map_err(|_| ())? {
        if bytes.len() + chunk.len() > MAX_RESPONSE_BYTES {
            return Err(());
        }
        bytes.extend_from_slice(&chunk);
    }
    Ok(bytes)
}

async fn test_connection_with_transport<T: NotionTransport>(
    transport: &T,
    parent_page_id: &str,
    token: &str,
) -> Result<String, NotionCommandError> {
    let request = build_get_page_request(
        transport.client(),
        transport.base_url(),
        parent_page_id,
        token,
    )?;
    let raw = transport.execute(request).await.map_err(|_| {
        NotionCommandError::new(
            NotionErrorCode::ConnectionFailed,
            "Could not reach Notion API",
        )
    })?;
    let result = classify_get_response(raw.status, raw.retry_after.as_deref(), &raw.body);
    if let Err(ref error) = result {
        log_notion_error("test_connection", error);
    }
    result
}

async fn create_page_with_transport<T: NotionTransport>(
    transport: &T,
    parent_page_id: &str,
    token: &str,
    title: &str,
    markdown: &str,
) -> Result<NotionSendResult, NotionCommandError> {
    let request = build_create_page_request(
        transport.client(),
        transport.base_url(),
        parent_page_id,
        token,
        title,
        markdown,
    )?;
    let raw = transport.execute(request).await.map_err(|error| match error {
        TransportError::Connect => NotionCommandError::new(
            NotionErrorCode::ConnectionFailed,
            "Could not connect to Notion API",
        ),
        TransportError::TimeoutOrInterrupted => NotionCommandError::new(
            NotionErrorCode::OutcomeUnknown,
            "Request timed out or connection dropped after sending; check the target page in Notion before retrying",
        ),
    })?;
    let result = classify_create_response(raw.status, raw.retry_after.as_deref(), &raw.body);
    if let Err(ref error) = result {
        log_notion_error("create_page", error);
    }
    result
}

fn log_notion_error(operation: &str, error: &NotionCommandError) {
    eprintln!(
        "Notion {operation} failed: code={:?} status={:?} notion_code={:?} request_id={:?}",
        error.code, error.status, error.notion_code, error.request_id
    );
}

#[derive(Debug, Default)]
struct NotionErrorBody {
    code: Option<String>,
    message: Option<String>,
    request_id: Option<String>,
}

fn parse_notion_error_body(body: &[u8]) -> NotionErrorBody {
    let Ok(value) = serde_json::from_slice::<Value>(body) else {
        return NotionErrorBody::default();
    };
    let code = value
        .get("code")
        .and_then(Value::as_str)
        .map(|s| sanitize_detail(s, 64));
    let message = value
        .get("message")
        .and_then(Value::as_str)
        .map(|s| sanitize_detail(s, MAX_DETAIL_CHARS));
    let request_id = value
        .get("request_id")
        .and_then(Value::as_str)
        .map(|s| sanitize_detail(s, 64));
    NotionErrorBody {
        code,
        message,
        request_id,
    }
}

fn sanitize_detail(raw: &str, max_chars: usize) -> String {
    raw.replace(['\r', '\n'], " ")
        .trim()
        .chars()
        .take(max_chars)
        .collect()
}

fn parse_retry_after_seconds(raw: Option<&str>) -> Option<u64> {
    raw?.trim().parse::<u64>().ok()
}

fn is_size_limit_error(err_body: &NotionErrorBody) -> bool {
    if let Some(code) = err_body.code.as_deref() {
        if code.eq_ignore_ascii_case("request_too_large")
            || code.eq_ignore_ascii_case("payload_too_large")
        {
            return true;
        }
    }
    if let Some(msg) = err_body.message.as_deref() {
        let lower = msg.to_ascii_lowercase();
        return lower.contains("too large")
            || lower.contains("request body size")
            || lower.contains("payload size")
            || lower.contains("500 kb")
            || lower.contains("500kb")
            || lower.contains("size limit");
    }
    false
}

fn classify_error_status(
    status: StatusCode,
    retry_after: Option<&str>,
    body: &[u8],
    is_write: bool,
) -> NotionCommandError {
    let parsed = parse_notion_error_body(body);
    let status_u16 = status.as_u16();
    let retry_secs = parse_retry_after_seconds(retry_after);

    match status {
        StatusCode::UNAUTHORIZED => NotionCommandError::new(
            NotionErrorCode::Unauthorized,
            "Notion integration token was rejected; check your token in Settings",
        )
        .with_http_meta(Some(status_u16), parsed.code, parsed.request_id, None),

        StatusCode::FORBIDDEN | StatusCode::NOT_FOUND => NotionCommandError::new(
            NotionErrorCode::TargetInaccessible,
            "Target page could not be accessed; check page ID, integration permissions, and Add connections on the target page",
        )
        .with_http_meta(Some(status_u16), parsed.code, parsed.request_id, None),

        StatusCode::PAYLOAD_TOO_LARGE => NotionCommandError::new(
            NotionErrorCode::PayloadTooLarge,
            "Note is too large for a single Notion request; split it into smaller notes before sending",
        )
        .with_http_meta(Some(status_u16), parsed.code, parsed.request_id, None),

        StatusCode::TOO_MANY_REQUESTS => NotionCommandError::new(
            NotionErrorCode::RateLimited,
            match retry_secs {
                Some(secs) => format!("Notion rate limited this request; wait {secs}s and try again"),
                None => "Notion rate limited this request; wait a moment and try again".to_owned(),
            },
        )
        .with_http_meta(Some(status_u16), parsed.code, parsed.request_id, retry_secs),

        StatusCode::BAD_REQUEST | StatusCode::UNPROCESSABLE_ENTITY => {
            if is_size_limit_error(&parsed) {
                NotionCommandError::new(
                    NotionErrorCode::PayloadTooLarge,
                    "Note is too large or complex for Notion; split it into smaller notes before sending",
                )
                .with_http_meta(Some(status_u16), parsed.code, parsed.request_id, None)
            } else {
                let message = match parsed.message {
                    Some(ref detail) if !detail.is_empty() => detail.clone(),
                    _ => "Notion rejected the page content; check Markdown formatting or unsupported local image links".to_owned(),
                };
                NotionCommandError::new(NotionErrorCode::InvalidContent, message)
                    .with_http_meta(Some(status_u16), parsed.code, parsed.request_id, None)
            }
        }

        _ => {
            if is_write {
                NotionCommandError::new(
                    NotionErrorCode::OutcomeUnknown,
                    "Notion returned an uncertain response; the page may have been created, so check the target page first",
                )
                .with_http_meta(Some(status_u16), parsed.code, parsed.request_id, None)
            } else {
                NotionCommandError::new(
                    NotionErrorCode::ServerError,
                    format!("Notion API returned unexpected status {status_u16}"),
                )
                .with_http_meta(Some(status_u16), parsed.code, parsed.request_id, None)
            }
        }
    }
}

fn classify_get_response(
    status: StatusCode,
    retry_after: Option<&str>,
    body: &[u8],
) -> Result<String, NotionCommandError> {
    if !status.is_success() {
        return Err(classify_error_status(status, retry_after, body, false));
    }
    let value: Value = serde_json::from_slice(body).map_err(|_| {
        NotionCommandError::new(NotionErrorCode::ServerError, "Notion returned invalid JSON")
            .with_http_meta(Some(status.as_u16()), None, None, None)
    })?;
    if value.get("object").and_then(Value::as_str) != Some("page") {
        return Err(NotionCommandError::new(
            NotionErrorCode::NotAPage,
            "Target is not a regular Notion page; databases and data sources are not supported",
        ));
    }
    Ok(extract_page_title(&value))
}

fn extract_page_title(value: &Value) -> String {
    let Some(properties) = value.get("properties").and_then(Value::as_object) else {
        return String::new();
    };
    for prop in properties.values() {
        if prop.get("type").and_then(Value::as_str) == Some("title") {
            if let Some(items) = prop.get("title").and_then(Value::as_array) {
                let title: String = items
                    .iter()
                    .filter_map(|item| {
                        item.get("plain_text")
                            .and_then(Value::as_str)
                            .or_else(|| item.pointer("/text/content").and_then(Value::as_str))
                    })
                    .collect();
                let trimmed = title.trim();
                if !trimmed.is_empty() {
                    return trimmed.to_owned();
                }
            }
        }
    }
    String::new()
}

fn classify_create_response(
    status: StatusCode,
    retry_after: Option<&str>,
    body: &[u8],
) -> Result<NotionSendResult, NotionCommandError> {
    if !status.is_success() {
        return Err(classify_error_status(status, retry_after, body, true));
    }
    let value: Value = serde_json::from_slice(body).map_err(|_| {
        NotionCommandError::new(
            NotionErrorCode::OutcomeUnknown,
            "Notion returned an unreadable response; check the target page in Notion first",
        )
        .with_http_meta(Some(status.as_u16()), None, None, None)
    })?;
    let page_id = value
        .get("id")
        .and_then(Value::as_str)
        .and_then(parse_uuid_or_hex32)
        .ok_or_else(|| {
            NotionCommandError::new(
                NotionErrorCode::OutcomeUnknown,
                "Notion response did not include a valid page ID; check the target page in Notion first",
            )
            .with_http_meta(Some(status.as_u16()), None, None, None)
        })?;
    let url = value
        .get("url")
        .and_then(Value::as_str)
        .and_then(validated_notion_https_url)
        .or_else(|| construct_notion_page_url(&page_id))
        .ok_or_else(|| {
            NotionCommandError::new(
                NotionErrorCode::OutcomeUnknown,
                "Could not construct Notion page URL; check the target page in Notion",
            )
        })?;
    Ok(NotionSendResult { page_id, url })
}

#[cfg(test)]
mod tests {
    use super::*;
    use neopad_core::init_workspace;
    use std::sync::{
        atomic::{AtomicUsize, Ordering},
        Mutex,
    };

    const SAMPLE_UUID: &str = "12345678-1234-4234-8234-123456789abc";
    const SAMPLE_HEX32: &str = "12345678123442348234123456789abc";

    struct MockTokenStore {
        state: Mutex<Result<Option<String>, String>>,
    }

    impl MockTokenStore {
        fn empty() -> Self {
            Self {
                state: Mutex::new(Ok(None)),
            }
        }

        fn with_token(token: &str) -> Self {
            Self {
                state: Mutex::new(Ok(Some(token.to_owned()))),
            }
        }

        fn unavailable(reason: &str) -> Self {
            Self {
                state: Mutex::new(Err(reason.to_owned())),
            }
        }
    }

    impl TokenStore for MockTokenStore {
        fn read_token(&self) -> Result<Option<String>, String> {
            self.state.lock().unwrap().clone()
        }

        fn write_token(&self, token: &str) -> Result<(), String> {
            let mut guard = self.state.lock().unwrap();
            if let Err(err) = guard.as_ref() {
                return Err(err.clone());
            }
            *guard = Ok(Some(token.to_owned()));
            Ok(())
        }

        fn delete_token(&self) -> Result<(), String> {
            let mut guard = self.state.lock().unwrap();
            if let Err(err) = guard.as_ref() {
                return Err(err.clone());
            }
            *guard = Ok(None);
            Ok(())
        }
    }

    struct CapturedRequest {
        method: String,
        url: String,
        headers: Vec<(String, String)>,
        body: String,
    }

    struct MockTransport {
        client: Client,
        hits: AtomicUsize,
        captured: Mutex<Vec<CapturedRequest>>,
        outcome: Mutex<Option<Result<RawHttpResponse, TransportError>>>,
    }

    impl MockTransport {
        fn responding(status: StatusCode, retry_after: Option<&str>, body: &str) -> Self {
            Self {
                client: http_client().expect("client"),
                hits: AtomicUsize::new(0),
                captured: Mutex::new(Vec::new()),
                outcome: Mutex::new(Some(Ok(RawHttpResponse {
                    status,
                    retry_after: retry_after.map(str::to_owned),
                    body: body.as_bytes().to_vec(),
                }))),
            }
        }

        fn failing(error: TransportError) -> Self {
            Self {
                client: http_client().expect("client"),
                hits: AtomicUsize::new(0),
                captured: Mutex::new(Vec::new()),
                outcome: Mutex::new(Some(Err(error))),
            }
        }
    }

    impl NotionTransport for MockTransport {
        async fn execute(
            &self,
            request: reqwest::Request,
        ) -> Result<RawHttpResponse, TransportError> {
            self.hits.fetch_add(1, Ordering::SeqCst);
            let method = request.method().as_str().to_owned();
            let url = request.url().as_str().to_owned();
            let headers = request
                .headers()
                .iter()
                .map(|(k, v)| {
                    (
                        k.as_str().to_ascii_lowercase(),
                        v.to_str().unwrap_or_default().to_owned(),
                    )
                })
                .collect();
            let body = request
                .body()
                .and_then(|b| b.as_bytes())
                .map(|bytes| String::from_utf8_lossy(bytes).to_string())
                .unwrap_or_default();
            self.captured.lock().unwrap().push(CapturedRequest {
                method,
                url,
                headers,
                body,
            });
            self.outcome
                .lock()
                .unwrap()
                .take()
                .expect("mock transport configured for single call")
        }

        fn client(&self) -> &Client {
            &self.client
        }

        fn base_url(&self) -> &str {
            NOTION_API_BASE
        }
    }

    #[test]
    fn parses_bare_uuid_hex32_and_notion_urls_to_same_normalized_id() {
        assert_eq!(parse_parent_page_id(SAMPLE_UUID).unwrap(), SAMPLE_UUID);
        assert_eq!(
            parse_parent_page_id("12345678-1234-4234-8234-123456789ABC").unwrap(),
            SAMPLE_UUID
        );
        assert_eq!(parse_parent_page_id(SAMPLE_HEX32).unwrap(), SAMPLE_UUID);
        assert_eq!(
            parse_parent_page_id(&format!(
                "https://www.notion.so/my-workspace/Bond-Notes-{SAMPLE_HEX32}?pvs=4#block12345678123442348234123456789def"
            ))
            .unwrap(),
            SAMPLE_UUID
        );
        assert_eq!(
            parse_parent_page_id(&format!(
                "https://team.notion.site/Inbox-{SAMPLE_UUID}/?v=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
            ))
            .unwrap(),
            SAMPLE_UUID
        );
    }

    #[test]
    fn ignores_query_and_fragment_when_extracting_page_id() {
        let query_only =
            "https://www.notion.so/my-workspace/overview?p=12345678123442348234123456789abc";
        assert_eq!(
            parse_parent_page_id(query_only).unwrap_err().code,
            NotionErrorCode::InvalidParentPage
        );
        let fragment_only =
            "https://www.notion.so/my-workspace/overview#12345678123442348234123456789abc";
        assert_eq!(
            parse_parent_page_id(fragment_only).unwrap_err().code,
            NotionErrorCode::InvalidParentPage
        );
    }

    #[test]
    fn rejects_custom_domain_and_invalid_targets_with_clear_codes() {
        let custom = format!("https://notes.example.com/My-Page-{SAMPLE_HEX32}");
        assert_eq!(
            parse_parent_page_id(&custom).unwrap_err().code,
            NotionErrorCode::CustomDomainUrl
        );
        assert_eq!(
            parse_parent_page_id("not-a-page").unwrap_err().code,
            NotionErrorCode::InvalidParentPage
        );
        assert_eq!(
            parse_parent_page_id("").unwrap_err().code,
            NotionErrorCode::InvalidParentPage
        );
        assert_eq!(
            parse_parent_page_id(&format!("https://user:pass@www.notion.so/{SAMPLE_HEX32}"))
                .unwrap_err()
                .code,
            NotionErrorCode::InvalidParentPage
        );
    }

    #[test]
    fn distinguishes_missing_token_from_unavailable_credential_store() {
        let temp = tempfile::tempdir().expect("temp dir");
        let workspace = init_workspace(Some(temp.path().join("workspace"))).expect("workspace");

        let unconfigured = config_info(&workspace, &MockTokenStore::empty()).expect("info");
        assert!(!unconfigured.token_configured);
        assert_eq!(unconfigured.token_status, NotionTokenStatus::NotConfigured);
        assert!(unconfigured.token_storage_error.is_none());

        let configured =
            config_info(&workspace, &MockTokenStore::with_token("ntn_fake_token")).expect("info");
        assert!(configured.token_configured);
        assert_eq!(configured.token_status, NotionTokenStatus::Configured);
        assert!(configured.token_storage_error.is_none());

        let unavailable =
            config_info(&workspace, &MockTokenStore::unavailable("keyring locked")).expect("info");
        assert!(!unavailable.token_configured);
        assert_eq!(unavailable.token_status, NotionTokenStatus::Unavailable);
        assert_eq!(
            unavailable.token_storage_error.as_deref(),
            Some("keyring locked")
        );

        let err =
            load_ready_credentials(&workspace, &MockTokenStore::unavailable("keyring locked"))
                .unwrap_err();
        assert_eq!(err.code, NotionErrorCode::NotConfigured);

        save_parent_page(&workspace, &MockTokenStore::empty(), SAMPLE_HEX32).expect("save parent");
        let err =
            load_ready_credentials(&workspace, &MockTokenStore::unavailable("keyring locked"))
                .unwrap_err();
        assert_eq!(err.code, NotionErrorCode::KeyringUnavailable);
    }

    #[test]
    fn saving_new_parent_page_clears_cached_title_and_keeps_token_out_of_config() {
        let temp = tempfile::tempdir().expect("temp dir");
        let workspace = init_workspace(Some(temp.path().join("workspace"))).expect("workspace");
        let store = MockTokenStore::empty();

        save_parent_page(&workspace, &store, SAMPLE_HEX32).expect("save first parent");
        save_token(&workspace, &store, "ntn_fake_secret_token_123").expect("save token");
        cache_parent_page_title(&workspace, SAMPLE_UUID, "Old Title").expect("cache title");

        let config_text = std::fs::read_to_string(&workspace.config_path).expect("read config");
        assert!(!config_text.contains("ntn_fake_secret_token_123"));

        let other_id = "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee";
        let updated = save_parent_page(&workspace, &store, other_id).expect("save second parent");
        assert_eq!(updated.parent_page_id, other_id);
        assert!(updated.parent_page_title.is_empty());
        assert!(updated.token_configured);
    }

    #[test]
    fn builds_exact_v2_markdown_payload_with_unicode_quotes_newlines_emoji_and_preserved_h1() {
        let title = "债市晨会 \"报价\" 🚀";
        let markdown = "# 正文原始一级标题\n\n## 观察\n\n收益率曲线变化。\n\n- [ ] 复核数据\n\n```json\n{\"quote\": \"ok\"}\n```";
        let bytes = build_create_page_payload(SAMPLE_UUID, title, markdown).expect("payload");
        let parsed: Value = serde_json::from_slice(&bytes).expect("valid json");

        assert_eq!(parsed["parent"]["type"], "page_id");
        assert_eq!(parsed["parent"]["page_id"], SAMPLE_UUID);
        assert_eq!(parsed["properties"]["title"]["type"], "title");
        assert_eq!(
            parsed["properties"]["title"]["title"][0]["text"]["content"],
            title
        );
        assert_eq!(parsed["markdown_version"], "v2");
        assert_eq!(parsed["markdown"], markdown);
    }

    #[test]
    fn rejects_blank_and_oversized_notes_before_network() {
        assert_eq!(
            build_create_page_payload(SAMPLE_UUID, "Title", "   \n\t  ")
                .unwrap_err()
                .code,
            NotionErrorCode::EmptyNote
        );
        let huge = "a".repeat(MAX_REQUEST_BODY_BYTES + 10);
        assert_eq!(
            build_create_page_payload(SAMPLE_UUID, "Title", &huge)
                .unwrap_err()
                .code,
            NotionErrorCode::PayloadTooLarge
        );
    }

    #[test]
    fn classifies_http_responses_and_constructs_url_from_page_id_when_missing() {
        let created_no_url = format!(r#"{{"object":"page","id":"{SAMPLE_UUID}"}}"#);
        let res = classify_create_response(StatusCode::OK, None, created_no_url.as_bytes())
            .expect("created without url");
        assert_eq!(res.page_id, SAMPLE_UUID);
        assert_eq!(res.url, format!("https://www.notion.so/{SAMPLE_HEX32}"));

        let unauth = classify_create_response(
            StatusCode::UNAUTHORIZED,
            None,
            br#"{"code":"unauthorized","message":"API token is invalid.","request_id":"req-1"}"#,
        )
        .unwrap_err();
        assert_eq!(unauth.code, NotionErrorCode::Unauthorized);
        assert_eq!(unauth.request_id.as_deref(), Some("req-1"));

        let forbidden = classify_create_response(
            StatusCode::FORBIDDEN,
            None,
            br#"{"code":"restricted_resource","message":"Insufficient permissions"}"#,
        )
        .unwrap_err();
        assert_eq!(forbidden.code, NotionErrorCode::TargetInaccessible);

        let not_found = classify_get_response(
            StatusCode::NOT_FOUND,
            None,
            br#"{"code":"object_not_found","message":"Could not find page"}"#,
        )
        .unwrap_err();
        assert_eq!(not_found.code, NotionErrorCode::TargetInaccessible);

        let database_obj = classify_get_response(
            StatusCode::OK,
            None,
            br#"{"object":"database","id":"12345678-1234-4234-8234-123456789abc"}"#,
        )
        .unwrap_err();
        assert_eq!(database_obj.code, NotionErrorCode::NotAPage);

        let rate_limited = classify_create_response(
            StatusCode::TOO_MANY_REQUESTS,
            Some("7"),
            br#"{"code":"rate_limited","message":"Rate limited"}"#,
        )
        .unwrap_err();
        assert_eq!(rate_limited.code, NotionErrorCode::RateLimited);
        assert_eq!(rate_limited.retry_after_seconds, Some(7));

        let server_err_write = classify_create_response(
            StatusCode::INTERNAL_SERVER_ERROR,
            None,
            br#"{"code":"internal_server_error","message":"oops"}"#,
        )
        .unwrap_err();
        assert_eq!(server_err_write.code, NotionErrorCode::OutcomeUnknown);

        let server_err_read = classify_get_response(
            StatusCode::INTERNAL_SERVER_ERROR,
            None,
            br#"{"code":"internal_server_error","message":"oops"}"#,
        )
        .unwrap_err();
        assert_eq!(server_err_read.code, NotionErrorCode::ServerError);

        let redirect_write = classify_create_response(StatusCode::FOUND, None, b"").unwrap_err();
        assert_eq!(redirect_write.code, NotionErrorCode::OutcomeUnknown);
    }

    #[test]
    fn get_test_reads_page_title_without_posting_and_sends_version_header() {
        let transport = MockTransport::responding(
            StatusCode::OK,
            None,
            r#"{"object":"page","id":"12345678-1234-4234-8234-123456789abc","properties":{"title":{"type":"title","title":[{"plain_text":"测试父页"}]}}}"#,
        );
        let title = tauri::async_runtime::block_on(test_connection_with_transport(
            &transport,
            SAMPLE_UUID,
            "ntn_test_token",
        ))
        .expect("test connection");
        assert_eq!(title, "测试父页");
        assert_eq!(transport.hits.load(Ordering::SeqCst), 1);
        let reqs = transport.captured.lock().unwrap();
        assert_eq!(reqs[0].method, "GET");
        assert_eq!(
            reqs[0].url,
            format!("https://api.notion.com/v1/pages/{SAMPLE_UUID}")
        );
        assert!(reqs[0]
            .headers
            .iter()
            .any(|(k, v)| k == "notion-version" && v == NOTION_API_VERSION));
        assert!(reqs[0]
            .headers
            .iter()
            .any(|(k, v)| k == "authorization" && v == "Bearer ntn_test_token"));
    }

    #[test]
    fn post_create_sends_exact_headers_and_body_and_never_retries_on_timeout_or_error() {
        let transport = MockTransport::responding(
            StatusCode::OK,
            None,
            r#"{"object":"page","id":"12345678-1234-4234-8234-123456789abc","url":"https://www.notion.so/Created-12345678123442348234123456789abc"}"#,
        );
        let result = tauri::async_runtime::block_on(create_page_with_transport(
            &transport,
            SAMPLE_UUID,
            "ntn_test_token",
            "债市晨会",
            "## 观察\n\n收益率曲线变化。",
        ))
        .expect("create page");
        assert_eq!(result.page_id, SAMPLE_UUID);
        assert_eq!(
            result.url,
            "https://www.notion.so/Created-12345678123442348234123456789abc"
        );
        assert_eq!(transport.hits.load(Ordering::SeqCst), 1);
        let reqs = transport.captured.lock().unwrap();
        assert_eq!(reqs[0].method, "POST");
        assert_eq!(reqs[0].url, "https://api.notion.com/v1/pages");
        assert!(reqs[0]
            .headers
            .iter()
            .any(|(k, v)| k == "notion-version" && v == NOTION_API_VERSION));
        assert!(reqs[0]
            .headers
            .iter()
            .any(|(k, v)| k == "content-type" && v == "application/json"));
        let body: Value = serde_json::from_str(&reqs[0].body).expect("json body");
        assert_eq!(body["markdown_version"], "v2");
        assert_eq!(body["markdown"], "## 观察\n\n收益率曲线变化。");

        // Timeout/interruption after write sent -> OutcomeUnknown, exactly 1 request (no auto-retry).
        let timeout_transport = MockTransport::failing(TransportError::TimeoutOrInterrupted);
        let err = tauri::async_runtime::block_on(create_page_with_transport(
            &timeout_transport,
            SAMPLE_UUID,
            "ntn_test_token",
            "Slow",
            "Body",
        ))
        .unwrap_err();
        assert_eq!(err.code, NotionErrorCode::OutcomeUnknown);
        assert_eq!(timeout_transport.hits.load(Ordering::SeqCst), 1);

        // Connection failure before send -> ConnectionFailed.
        let connect_transport = MockTransport::failing(TransportError::Connect);
        let connect_err = tauri::async_runtime::block_on(create_page_with_transport(
            &connect_transport,
            SAMPLE_UUID,
            "ntn_test_token",
            "Offline",
            "Body",
        ))
        .unwrap_err();
        assert_eq!(connect_err.code, NotionErrorCode::ConnectionFailed);
        assert_eq!(connect_transport.hits.load(Ordering::SeqCst), 1);

        // Readable page (GET 200) but unwritable (POST 403) -> TargetInaccessible.
        let forbidden_transport = MockTransport::responding(
            StatusCode::FORBIDDEN,
            None,
            r#"{"code":"restricted_resource","message":"Cannot insert child pages"}"#,
        );
        let forbidden_err = tauri::async_runtime::block_on(create_page_with_transport(
            &forbidden_transport,
            SAMPLE_UUID,
            "ntn_test_token",
            "ReadOnlyTarget",
            "Body",
        ))
        .unwrap_err();
        assert_eq!(forbidden_err.code, NotionErrorCode::TargetInaccessible);
        assert_eq!(forbidden_transport.hits.load(Ordering::SeqCst), 1);
    }
}
