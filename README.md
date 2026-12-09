# NeoPad

NeoPad is a lightweight, local-first desktop note pad for fast capture, quick
recall, and agent-friendly access to Markdown notes.

The app is inspired by FlashPad-style workflows: a small desktop window, tray
presence, global shortcuts, multiple note tabs, autosave, full-text search,
clipboard capture, and Markdown preview. Notes are stored as plain `.md` files
under the user's local NeoPad workspace.

## Current Status

Version **0.7.6** is being prepared for local testing, optimizing workspace
reconciliation (`mtime` + size fast path with racy-clean guard), batch note
reads, single-call library snapshots, and visibility-aware background polling
on top of the 0.7.5 financial tools. See the
[0.7.6 release notes](docs/releases/v0.7.6.md).
The source version does not imply a published GitHub Release; installers become
public only after the release checks below are complete.

Version 0.7.1 replaces the prompt library with ordinary project notes and
automatically migrates existing prompt files. Version 0.7.0 replaced MCP access
with the bundled native CLI; existing Agent connections require migration.
See [MCP-to-CLI migration](docs/cli.md#migrate-from-mcp) and the
[changelog](CHANGELOG.md).

The repository currently contains a working Windows-focused MVP:

- Tauri 2 desktop app with Vue 3, TypeScript, Vite, CodeMirror 6, and
  `markdown-it`.
- Shared Rust core crate for workspace initialization, note CRUD, atomic writes
  with startup recovery for a preserved failed note write, trash moves, search,
  config, tabs, and path safety.
- System tray integration with left-click window restore and a right-click
  menu, close-to-hide behavior, global shortcuts, and clipboard append.
- Flicker-free single-instance startup, first-launch placement at the screen's bottom-right,
  restoration of the last window position on later launches, and an option to
  keep the window hidden after any launch.
- Configurable global shortcuts for window visibility and clipboard capture,
  including reliable restore from the minimized state, plus `Alt+Enter`
  maximize/restore.
- Clipboard captures use readable local timestamps in compact separator lines.
- Edit, split, and preview editor modes selectable from the View menu, status
  bar, and fixed `F5` shortcut. The Default Mode selector in Settings > General
  takes effect immediately and is restored on later launches; new installations
  start in Edit mode.
- Optional Vim key bindings for the CodeMirror editor, with persisted settings
  in the Vim tab, configurable Insert exit sequence, and a visible Normal,
  Insert, or Visual mode indicator. NeoPad Ctrl shortcuts can optionally take
  priority over conflicting Vim mappings.
- Persistent light and dark themes available from the Format menu and status
  bar.
- Offline financial calculator from Tools or `Shift+F1`: interest, rate
  conversion, present/future value and annuities, plus general regular-coupon
  bond price/YTM, duration, convexity and yield DV01, plus maturity-interest
  and discount bonds, personal loans with repayment schedules, and financing /
  lending bond repos using actual funding days and explicit fees, bond
  holding-period returns, and actual dated cash-flow return / cost (XIRR).
  Grouped forms derive regular coupon schedules automatically. Copy results or a complete Markdown
  record, or insert at the captured cursor with one-step undo. Domestic bond
  conventions remain gated pending verification against Wind / ChinaBond.
  See [financial tools](docs/financial-tools.md) for supported conventions.
- Markdown preview appearance settings with well-known theme presets, including
  One Dark, Nord, Solarized, Monokai, GitHub Light, and Dracula, plus preview
  typography controls.
- Markdown source and fenced-code syntax highlighting, KaTeX math formulas,
  and asynchronously rendered Mermaid diagrams in split and preview modes.
- A compact editor font dialog with preset font choices, font-size control, and
  live preview.
- Lightweight Markdown reminders using
  `- [ ] @remind YYYY-MM-DD HH:mm content`, with a compact `Ctrl+E` editor,
  sortable and filterable reminder list, source-line navigation, and native
  notifications while NeoPad is running in the tray.
- `F1` opens shortcut help, `F2` and `F3` switch to the previous and next tab,
  and `F6` opens or closes the reminder list. "Mark Completed", "Mark Unfinished",
  and "Clear Due" update reminder checkboxes directly without deleting note
  content.
- `F4` opens a compact browser for capture notes, projects, archive, and Trash.
  Drag its right edge to resize it; NeoPad remembers the width. Double-click
  the divider to reset it, or use Left/Right when the divider has focus.
  Capture stays flat in `notes/`; project Markdown lives in `projects/<name>/`.
  Project notes use the same editor, search, reminders, export, and native CLI
  as capture notes. Drag notes into project folders, rename or move folders,
  or archive an entire project while preserving its directory structure.
  Deleting notes or projects moves their Markdown files to NeoPad Trash.
  Existing reusable prompts migrate automatically to `projects/原提示词/`;
  see [Projects and migration](docs/projects.md).
- Right-click a tab or a single note in the file browser to reveal
  its Markdown file in the system file manager. On Windows this opens the
  containing folder and selects the exact note, including project files in
  Chinese or punctuated directories. The tab menu can also copy the
  absolute Markdown file path for use with terminals and local agents, or move
  a note directly into a project folder with **Move to project**. For
  ordinary notes, it can ask the configured AI provider for a concise title
  and update both the tab title and the note's first-level heading.
- The reorganized Settings center groups General, Editor, Preview, Vim,
  Shortcuts, AI, Notion, and Agent tools controls in a focused dialog, including configurable
  visibility and clipboard-capture shortcuts.
- Optional **Send to Notion** lets you configure a Notion internal integration
  token (stored in the system credential manager) and a regular target parent
  page in **Settings -> Notion**, then send any open capture, project, or
  approved external Markdown tab via **`Shift+F8`** or the tab context menu.
  Each send creates a new standalone, editable child page directly via Notion's
  Markdown API (no sync, no local image upload, and no automatic retry after
  uncertain timeouts—check the target page first). See
  [Markdown preview, export, and Notion](docs/export.md#send-to-notion) for
  authorization, disconnecting, and limit details.
- Optional AI collaboration provides a compact `Ctrl+K` note chat, bounded all-note context search, and independent `//`
  commands for continue, polish, summarize, and Chinese-English translation.
  A selected `//` command applies its result directly as one undoable edit;
  right-clicking an exact editor selection exposes direct AI actions and the
  **Open Selection in New Tab** command, which creates a note from the selected
  body without changing the system clipboard. Chat results still require an
  explicit copy or insert action. The Help menu includes structured Software,
  shortcut, Markdown, Vim, expression, and AI guides.
  Provider credentials stay in the operating system credential manager.
- `Ctrl+W` closes the current non-pinned tab without changing its file. The tab
  context menu also provides explicit archive and trash actions, while recent
  documents provide a quick way to reopen closed or archived notes.
- Archived notes move to `~/.neopad/archive/`, remain available to full-text
  search, and can be listed and restored from the note browser without using
  the trash. File > Open NeoPad Data Folder opens the complete local workspace,
  including notes, projects, archives, Trash, and metadata.
- If a non-default note file is removed outside NeoPad, its stale tab and recent
  document record are removed on the next refresh; NeoPad does not recreate the
  missing file.
- Help > About NeoPad displays the version embedded in the running application
  build.
- Global search groups matching lines by note, shows a per-note match count,
  and lets you expand repeated matches only when needed.
- `Ctrl+O`, dragging `.md` or `.markdown` files onto the window, or opening an
  associated Markdown document from the operating system opens it in place.
  Changes autosave back to the original path with a SHA-256 content-revision
  conflict check. External files can be copied into the NeoPad archive without
  moving or deleting their originals. Native Save As dialogs export the active
  note as Markdown, PNG, or multi-page PDF, or export all notes as a ZIP archive
  containing one Markdown file per tab. PNG output can be saved to a file or
  copied directly to the system clipboard for pasting into other apps, with a
  narrower mobile-sharing layout available for phone viewing. PNG and PDF
  exports follow the current preview theme and typography, and PDF pages carry
  the theme background through the full page. Exported PNG and PDF output ends
  with a `Powered by NeoPad` footer. PNG and PDF actions are available from
  both the File menu and the tab context menu.
- Native `neopad-cli` for local agents, automatically deployed on desktop startup
  to `~/.neopad/.agents/bin/`. Settings > Agent tools checks and repairs it.
  Workspace initialization creates a short `AGENTS.md` only if absent; existing
  guides are preserved. Open and edit it from Settings > Agent tools. See the
  [workspace Agent guide](docs/agent-guide.md) for getting started.
  Saved editor content refreshes after external changes; unsaved edits are preserved.
- Save barriers prevent navigation and content-replacing actions from
  discarding pending edits. Note metadata is reconciled under a cross-process
  lock, and interrupted archive/trash state is recovered from Markdown files.
- Windows MSI packaging with app icon, branded WiX installer images, desktop and
  start-menu shortcut icons, and `.md` / `.markdown` file-association support.
  An English installer page selects the app language for first launch; only
  the Chinese-default option itself is bilingual. The MSI includes
  `neopad-cli.exe` as a bundled sidecar binary.

## Workspace Layout

```text
app/                  Tauri desktop app and Vue frontend
app/src-tauri/        Rust shell for Tauri commands, tray, hotkeys, packaging
crates/neopad-core/   Shared Rust core library
cli/                  Standalone neopad-cli binary
docs/                 Architecture, development, CLI, and task notes
```

## User Data

By default NeoPad stores all user data in:

```text
~/.neopad/
```

Important files and directories:

```text
~/.neopad/
  notes/              Flat active Markdown work area
  archive/            Categorized archived notes, included in search
  projects/           Active project Markdown notes
  meta/tabs.json      Tab and archive-path metadata
  meta/reminders.json Notification delivery state
  config.json         App settings
  trash/              Deleted notes are moved here
```

Capture note content lives in the flat `notes/*.md` work area. Project notes
live under `projects/**/*.md`; archived notes live under `archive/**/*.md`. Emptying NeoPad's Trash moves its
Markdown files to the operating system's Recycle Bin or Trash before removing
their entries from NeoPad's library. Files restored to NeoPad's `trash/`
directory by the operating system are rediscovered on refresh. Metadata files
do not contain note bodies.

## Development

Install dependencies:

```powershell
pnpm install
```

Run the app in development mode:

```powershell
pnpm tauri:dev
```

Build the frontend:

```powershell
pnpm build
```

Run Rust tests:

```powershell
cargo test
```

Run Rust and frontend unit/integration tests:

```powershell
pnpm test:all
```

Run the real Windows desktop interaction suite:

```powershell
pnpm test:e2e
```

Desktop tests use an isolated workspace under `target/e2e-workspace`.

Build all Rust crates:

```powershell
cargo build
```

Build the desktop app and platform bundle:

```powershell
pnpm tauri:build
```

This command builds the release native CLI first, prepares the Tauri sidecar
name, and then builds an explicit platform-native bundle set (`.msi` on
Windows, `.dmg` on macOS, `.deb` plus `.AppImage` on Linux). It does not build
NSIS.

The Windows MSI is written to:

```text
target/release/bundle/msi/NeoPad_<version>_x64_en-US.msi
```

Cross-platform release builds also run automatically in GitHub Actions when a
`v*` tag is pushed, producing Windows, macOS (ARM64), and Linux installers.
Before a release is created or published, run the
[release smoke checklist](docs/release-smoke-checklist.md) against the packaged
Windows build.
See [Release preparation](docs/release.md) for versioning, draft builds,
SHA-256 verification, and signing requirements.

## Native CLI

Start NeoPad once, then use Settings > Agent tools to copy the CLI path.
The CLI runs independently of the desktop app and returns JSON.

```powershell
$cli = "$env:USERPROFILE\.neopad\.agents\bin\neopad-cli.exe"
& $cli doctor
& $cli list
& $cli create --title "Agent note" --content-file .\content.md
```

Developers can build it with `cargo build -p neopad-cli --release`.
See [CLI usage and Agent setup](docs/cli.md) for all commands and conflict handling.

## Keyboard Shortcuts

Common local shortcuts:

```text
F1              Shortcut help
F2              Switch to the previous tab
F3              Switch to the next tab
F4              Show or hide the note and project file browser
F5              Cycle edit, split, and preview modes
F6              Open or close the reminder list
Shift+F1        Open or close the financial calculator
F7              Toggle window on top
F8              Rename current page and its untouched default heading
Shift+F8        Send the current note to Notion
F9              Toggle day/night mode
F10             Toggle preview theme
Ctrl+,          Open settings
F11             Toggle immersive fullscreen
F12             Archive the current page
Alt+Enter       Maximize or restore the main window
Esc             Close overlays, exit fullscreen, or hide the window
Ctrl+O          Open an external Markdown file
Ctrl+W          Close the current tab
Alt+Del         Move the current page to Trash
Ctrl+Z          Undo an edit in the current note
Ctrl+Y          Redo an edit in the current note
Ctrl+Shift+Z    Alternative redo shortcut
Ctrl+E          Insert a Markdown reminder
Ctrl+Tab        Next tab
Ctrl+Shift+Tab  Previous tab
```

Configurable global shortcuts:

```text
Alt+Z           Show or hide NeoPad
Ctrl+Shift+V    Append current clipboard text to clipboard.md
```

## More Documentation

- [中文说明](README_CN.md)
- [Architecture](docs/architecture.md)
- [Development](docs/development.md)
- [Release preparation](docs/release.md)
- [Projects and migration](docs/projects.md)
- [Workspace Agent guide](docs/agent-guide.md)
- [Markdown preview and export](docs/export.md)
- [Native CLI and Agent setup](docs/cli.md)
- [AI collaboration](docs/ai.md)
- [Tasks](docs/tasks.md)
- [Changelog](CHANGELOG.md)
- [Agent guide](AGENTS.md)
