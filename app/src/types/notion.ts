export type NotionTokenStatus = 'configured' | 'notConfigured' | 'unavailable'

export interface NotionConfigInfo {
  parentPageId: string
  parentPageTitle: string
  tokenConfigured: boolean
  tokenStatus: NotionTokenStatus
  tokenStorageError: string | null
}

export interface NotionTestResult {
  parentPageId: string
  parentPageTitle: string
}

export interface NotionSendResult {
  pageId: string
  url: string
}

export type NotionErrorCode =
  | 'invalidParentPage'
  | 'customDomainUrl'
  | 'notConfigured'
  | 'keyringUnavailable'
  | 'emptyToken'
  | 'emptyNote'
  | 'payloadTooLarge'
  | 'connectionFailed'
  | 'unauthorized'
  | 'targetInaccessible'
  | 'notAPage'
  | 'invalidContent'
  | 'rateLimited'
  | 'serverError'
  | 'outcomeUnknown'
  | 'configIo'

export interface NotionCommandError {
  code: NotionErrorCode
  message: string
  status?: number
  notionCode?: string
  requestId?: string
  retryAfterSeconds?: number
}

export type NotionSendFeedback =
  | { kind: 'idle' }
  | { kind: 'sending'; tabId: string; tabTitle: string }
  | {
    kind: 'succeeded'
    tabId: string
    tabTitle: string
    pageId: string
    url: string
    openError: string | null
  }
  | {
    kind: 'failed'
    tabId: string
    tabTitle: string
    message: string
    outcomeUnknown?: boolean
  }
