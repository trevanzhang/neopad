import type { EditorSearchLabels } from './editor-search-panel'

export type AppLanguage = 'en' | 'zh'

export type AppMessages = {
  tabs: {
    inbox: string
    clipboard: string
    untitled: string
    rename: string
    aiRename: string
    aiRenaming: string
    delete: string
    archive: string
    restore: string
    moveToProject: string
    loadingProjects: string
    loadProjectsFailed: string
    noProjects: string
    close: string
    color: string
    defaultColor: string
    previous: string
    next: string
    library: string
    revealInFileManager: string
    copyFilePath: string
    exportAsPng: string
    exportPngToFile: string
    exportPngToClipboard: string
    exportPngToClipboardMobile: string
    exportAsPdf: string
    sendToNotion: string
    f8: string
    shiftF8: string
    altDel: string
    f12: string
    ctrlW: string
    confirmDeleteTitle: string
    confirmDeleteMessage: string
    confirmArchiveMessage: string
  }
  editorFind: EditorSearchLabels
  menu: {
    file: string
    edit: string
    view: string
    page: string
    format: string
    insert: string
    tools: string
    help: string
    loadFromFile: string
    recentDocuments: string
    saveAsFile: string
    exportCurrentNote: string
    exportAsPng: string
    exportPngToFile: string
    exportPngToClipboard: string
    exportPngToClipboardMobile: string
    exportAsPdf: string
    exportAll: string
    openDataFolder: string
    trash: string
    hide: string
    exit: string
    esc: string
    newPage: string
    saveClipboard: string
    undo: string
    redo: string
    cut: string
    copy: string
    openSelectionInNewTab: string
    paste: string
    find: string
    findNext: string
    replace: string
    globalSearch: string
    selectAll: string
    ctrlZ: string
    ctrlY: string
    ctrlX: string
    ctrlC: string
    ctrlV: string
    ctrlF: string
    ctrlG: string
    f3: string
    ctrlR: string
    ctrlShiftF: string
    ctrlA: string
    ctrlN: string
    f2: string
    altDel: string
    f12: string
    ctrlO: string
    openNoteBrowser: string
    f4: string
    font: string
    backgroundColor: string
    togglePreviewTheme: string
    toggleTheme: string
    wordWrap: string
    ctrlW: string
    previousTab: string
    nextTab: string
    switchEditorMode: string
    fullscreen: string
    cycleEditorMode: string
    editMode: string
    splitMode: string
    previewMode: string
    alwaysOnTop: string
    renamePage: string
    deletePage: string
    archivePage: string
    unarchivePage: string
    closePage: string
    plainText: string
    markdown: string
    date: string
    separator: string
    insertSeparator: string
    dateTime: string
    dateTimeSeparator: string
    reminder: string
    insertTextSettings: string
    ctrlDash: string
    ctrlD: string
    ctrlShiftDash: string
    ctrlE: string
    keepOnTop: string
    f6: string
    f7: string
    f9: string
    f10: string
    f11: string
    windowOpacity: string
    textProcessing: string
    uppercase: string
    lowercase: string
    removeExtraSpaces: string
    trimLeadingSpaces: string
    removeEmptyLines: string
    removeDuplicateEmptyLines: string
    sortLines: string
    uniqueLines: string
    toSimplifiedChinese: string
    toTraditionalChinese: string
    toHalfWidth: string
    toFullWidth: string
    addLineNumbers: string
    removeLineNumbers: string
    urlEncode: string
    urlDecode: string
    base64Encode: string
    base64Decode: string
    md5Hash: string
    sha1Hash: string
    sha256Hash: string
    reminderList: string
    financeCalculator: string
    f5: string
    settingsWithKey: string
    f8: string
    ctrlComma: string
    search: string
    settings: string
    f1: string
    softwareHelp: string
    aiGuide: string
    markdownGuide: string
    vimGuide: string
    shortcutList: string
    expressionGuide: string
    about: string
  }
  settings: {
    title: string
    close: string
    general: string
    previewTab: string
    shortcutsTab: string
    insertTextTab: string
    advancedTab: string
    aiTab: string
    notionTab: string
    about: string
    aboutDescription: string
    version: string
    author: string
    openSource: string
    license: string
    builtWith: string
    generalOptions: string
    vimMode: string
    vimUseCtrlShortcuts: string
    vimModeDescription: string
    vimSettings: string
    vimInsertExitKey: string
    vimModeHint: string
    runAtStartup: string
    startHidden: string
    closeToMinimize: string
    snapToEdges: string
    windowOpacity: string
    enableTransparency: string
    titleDoubleClick: string
    noAction: string
    deletePage: string
    renameTitle: string
    baseKey: string
    modifiers: string
    separatorText: string
    dateTimeText: string
    dateTimeSeparatorText: string
    custom: string
    add: string
    edit: string
    delete: string
    ok: string
    cancel: string
    language: string
    english: string
    chinese: string
    alwaysOnTop: string
    theme: string
    system: string
    light: string
    dark: string
    shortcuts: string
    globalShortcuts: string
    globalShortcutHint: string
    applicationShortcuts: string
    applicationShortcutHint: string
    toggleWindow: string
    saveClipboard: string
    hideWindow: string
    editor: string
    defaultMode: string
    previewAppearance: string
    editorFont: string
    editorFontSize: string
    fontSample: string
    previewTheme: string
    previewThemeLight: string
    previewThemeOneDark: string
    previewThemeNord: string
    previewThemeSolarizedLight: string
    previewThemeSolarizedDark: string
    previewThemeMonokai: string
    previewThemeGitHubLight: string
    previewThemeDracula: string
    previewFont: string
    previewFontEditor: string
    previewFontSystem: string
    previewFontSerif: string
    previewFontMono: string
    previewFontSize: string
    previewLineHeight: string
    previewLineCompact: string
    previewLineStandard: string
    previewLineRelaxed: string
    previewContentWidth: string
    previewWidthCompact: string
    previewWidthStandard: string
    previewWidthWide: string
    cycleEditorMode: string
    togglePreviewThemeShortcut: string
    toggleThemeShortcut: string
    immersiveFullscreen: string
    switchTabs: string
    shortcut: string
    disabled: string
    agentTools: string
    agentCliDescription: string
    agentCliReady: string
    agentCliUnavailable: string
    repairAgentCli: string
    copyAgentCliPath: string
    agentCliUsage: string
    agentGuideDescription: string
    openAgentGuide: string
    workspace: string
    address: string
    status: string
    stopped: string
    aiInline: string
    aiDescription: string
    enableAi: string
    serviceUrl: string
    serviceUrlHint: string
    modelName: string
    apiKey: string
    apiKeyPlaceholder: string
    keyConfigured: string
    keyNotConfigured: string
    saveKey: string
    clearKey: string
    testConnection: string
    testingConnection: string
    connectionOk: string
    aiPrivacy: string
  }
  ai: {
    title: string
    close: string
    configure: string
    disabled: string
    context: string
    selection: string
    paragraph: string
    note: string
    promptPlaceholder: string
    send: string
    thinking: string
    replace: string
    insertAtCursor: string
    insertBelow: string
    copy: string
    copied: string
    clearChat: string
    replaceSelection: string
    noteScope: string
    libraryScope: string
    noteScopeHint: string
    libraryScopeHint: string
    sources: string
    staleContext: string
    inserted: string
    replaced: string
    shortcutHint: string
    selectionActions: string
    selectionPolish: string
    selectionSummarize: string
    selectionTranslate: string
    polishCommand: string
    summarizeCommand: string
    translateCommand: string
    continueCommand: string
    polishPrompt: string
    summarizePrompt: string
    translatePrompt: string
    continuePrompt: string
    inlineEmptyContext: string
    inlineFailed: string
    renamePrompt: string
    renameEmptyTitle: string
  }
  notion: {
    sectionTitle: string
    description: string
    setupTitle: string
    setupStep1: string
    setupStep2: string
    setupStep3: string
    localImageNotice: string
    parentPageLabel: string
    parentPagePlaceholder: string
    parentPageHint: string
    saveParentPage: string
    clearParentPage: string
    parentPageSaved: string
    parentPageCleared: string
    parentPageNotConfigured: string
    parentPageConfigured: string
    parentPageCachedTitle: string
    tokenLabel: string
    tokenPlaceholder: string
    saveToken: string
    clearToken: string
    tokenSaved: string
    tokenCleared: string
    tokenConfigured: string
    tokenNotConfigured: string
    tokenUnavailable: string
    testConnection: string
    testingConnection: string
    testReadableWithTitle: string
    testReadableUntitled: string
    unsavedChangesBeforeTest: string
    privacyNote: string
    sending: string
    sent: string
    sentOpenFailed: string
    configureFirst: string
    desktopOnly: string
    noteLoading: string
    documentChangedRetry: string
    localSaveFailed: string
    readFailed: string
    openUrlFailed: string
    errInvalidParentPage: string
    errCustomDomainUrl: string
    errNotConfigured: string
    errKeyringUnavailable: string
    errEmptyToken: string
    errEmptyNote: string
    errPayloadTooLarge: string
    errConnectionFailed: string
    errUnauthorized: string
    errTargetInaccessible: string
    errNotAPage: string
    errInvalidContent: string
    errRateLimited: string
    errRateLimitedWithRetry: string
    errServerError: string
    errOutcomeUnknown: string
    errConfigIo: string
  }
  search: {
    title: string
    placeholder: string
    close: string
    searching: string
    noResults: string
    line: string
    summary: string
    matchCount: string
    showMoreInNote: string
    collapse: string
    loadMore: string
  }
  reminders: {
    title: string
    createTitle: string
    contentLabel: string
    dateLabel: string
    timeLabel: string
    insert: string
    cancel: string
    close: string
    refresh: string
    empty: string
    status: string
    dueAt: string
    content: string
    page: string
    pending: string
    due: string
    completed: string
    actions: string
    complete: string
    reopen: string
    completeAllDue: string
    filterLabel: string
    filterAll: string
    filterPending: string
    filterDue: string
    filterCompleted: string
    notificationTitle: string
  }
  archive: {
    title: string
    close: string
    refresh: string
    empty: string
    restore: string
  }
  library: {
    title: string
    resizePane: string
    resizePaneHint: string
    notes: string
    projects: string
    archive: string
    trash: string
    emptyNotes: string
    emptyProjects: string
    emptyArchive: string
    emptyTrash: string
    newNote: string
    newProject: string
    newFolder: string
    renameFolderTitle: string
    deleteFolderTitle: string
    deleteFolderMessage: string
    deleteFolderConfirm: string
    newProjectTitle: string
    copySuffix: string
    refresh: string
    restore: string
    rename: string
    duplicate: string
    archiveAction: string
    delete: string
    clearTrash: string
    clearTrashTitle: string
    clearTrashMessage: string
    clearTrashConfirm: string
    revealInFileManager: string
    help: string
  }
  recovery: {
    title: string
    message: string
    restore: string
    restored: string
  }
  status: {
    editMode: string
    hybridMode: string
    previewMode: string
    saved: string
    saving: string
    failed: string
    markdown: string
    clipboard: string
    clipboardSaved: string
    captureSaved: string
    loadedFromFile: string
    savedAsFile: string
    exported: string
    exportingNote: string
    exportedPng: string
    copiedPng: string
    exportedPdf: string
    exportTooLong: string
    exportFailed: string
    workspaceOpened: string
    notePathCopied: string
    trashOpened: string
    noteFileMissing: string
    fontUpdated: string
    backgroundUpdated: string
    wordWrapOn: string
    wordWrapOff: string
    inserted: string
    textProcessed: string
    opacityUpdated: string
    unsupportedHash: string
    expressionCalculated: string
    expressionNotFound: string
    search: string
    settings: string
    alwaysOnTop: string
    pinned: string
    unpinned: string
    agentCliPathCopied: string
    aiRenamed: string
    openNotionPage: string
    chars: string
    switchToLight: string
    switchToDark: string
  }
}

export const messages: Record<AppLanguage, AppMessages> = {
  en: {
    tabs: {
      inbox: 'Inbox',
      clipboard: 'Clipboard',
      untitled: 'Untitled',
      rename: 'Rename',
      aiRename: 'AI Rename',
      aiRenaming: 'AI is renaming...',
      delete: 'Delete',
      archive: 'Archive',
      restore: 'Restore from Archive',
      moveToProject: 'Move to project',
      loadingProjects: 'Loading projects...',
      loadProjectsFailed: 'Could not load projects',
      noProjects: 'No projects. Press F4 to create one.',
      close: 'Close',
      color: 'Tab color',
      defaultColor: 'Default',
      previous: 'Previous tab',
      next: 'Next tab',
      library: 'Open note browser',
      revealInFileManager: 'Show in Explorer',
      copyFilePath: 'Copy Page File Path',
      exportAsPng: 'Export as PNG',
      exportPngToFile: 'Export PNG to File...',
      exportPngToClipboard: 'Export PNG to Clipboard',
      exportPngToClipboardMobile: 'Export PNG to Clipboard (Mobile)',
      exportAsPdf: 'Export as PDF...',
      sendToNotion: 'Send to Notion',
      f8: 'F8',
      shiftF8: 'Shift+F8',
      altDel: 'Alt+Del',
      f12: 'F12',
      ctrlW: 'Ctrl+W',
      confirmDeleteTitle: 'Delete tab?',
      confirmDeleteMessage: 'Delete "{title}"? The note will be moved to Trash.',
      confirmArchiveMessage: 'Archive "{title}"? The note will be moved to Archive.',
    },
    editorFind: {
      findPlaceholder: 'Find in current note',
      previous: 'Previous match',
      next: 'Next match',
      selectAllMatches: 'Select all matches',
      selectAll: 'All',
      caseSensitive: 'Match case',
      regexp: 'Use regular expression',
      wholeWord: 'Match whole word',
      showReplace: 'Show replace',
      hideReplace: 'Hide replace',
      replace: 'Replace',
      close: 'Close find',
      replacePlaceholder: 'Replace with',
      replaceCurrent: 'Replace current match',
      replaceAllMatches: 'Replace all matches',
      replaceAll: 'Replace all',
      noResults: 'No results',
    },
    menu: {
      file: 'File(F)',
      edit: 'Edit(E)',
      view: 'View(V)',
      page: 'Page(P)',
      format: 'Format(O)',
      insert: 'Insert(I)',
      tools: 'Tools(T)',
      help: 'Help(H)',
      loadFromFile: 'Load from File(L)',
      recentDocuments: 'Recent Documents',
      saveAsFile: 'Save As File(S)',
      exportCurrentNote: 'Export Current Note',
      exportAsPng: 'As PNG Image',
      exportPngToFile: 'Export PNG to File...',
      exportPngToClipboard: 'Export PNG to Clipboard',
      exportPngToClipboardMobile: 'Export PNG to Clipboard (Mobile)',
      exportAsPdf: 'As PDF Document...',
      exportAll: 'Export All(E)...',
      openDataFolder: 'Open NeoPad Data Folder(D)',
      trash: 'Trash(R)...',
      hide: 'Hide(H)',
      exit: 'Exit(X)',
      esc: 'Esc',
      newPage: 'New Page',
      saveClipboard: 'Save Clipboard',
      undo: 'Undo',
      redo: 'Redo',
      cut: 'Cut(X)',
      copy: 'Copy(C)',
      openSelectionInNewTab: 'Open Selection in New Tab',
      paste: 'Paste(P)',
      find: 'Find(F)...',
      findNext: 'Find Next(N)',
      replace: 'Replace(R)...',
      globalSearch: 'Global Search(G)',
      selectAll: 'Select All(A)',
      ctrlZ: 'Ctrl+Z',
      ctrlY: 'Ctrl+Y',
      ctrlX: 'Ctrl+X',
      ctrlC: 'Ctrl+C',
      ctrlV: 'Ctrl+V',
      ctrlF: 'Ctrl+F',
      ctrlG: 'Ctrl+G',
      f3: 'F3',
      ctrlR: 'Ctrl+R',
      ctrlShiftF: 'Ctrl+Shift+F',
      ctrlA: 'Ctrl+A',
      ctrlN: 'Ctrl+N',
      f2: 'F2',
      altDel: 'Alt+Del',
      f12: 'F12',
      ctrlO: 'Ctrl+O',
      openNoteBrowser: 'Open Note Browser',
      f4: 'F4',
      font: 'Font(F)...',
      backgroundColor: 'Background Color(B)...',
      togglePreviewTheme: 'Toggle Preview Theme',
      toggleTheme: 'Toggle Day/Night Mode',
      wordWrap: 'Word Wrap(W)',
      ctrlW: 'Ctrl+W',
      previousTab: 'Previous Tab',
      nextTab: 'Next Tab',
      switchEditorMode: 'Switch Editor Mode',
      fullscreen: 'Fullscreen',
      cycleEditorMode: 'Cycle Editor Mode(C)',
      editMode: 'Edit',
      splitMode: 'Hybrid',
      previewMode: 'Preview',
      alwaysOnTop: 'Always on Top',
      renamePage: 'Rename Page',
      deletePage: 'Delete Page',
      archivePage: 'Archive Page',
      unarchivePage: 'Restore from Archive',
      closePage: 'Close Tab',
      plainText: 'Plain Text',
      markdown: 'Markdown',
      date: 'Date',
      separator: 'Separator',
      insertSeparator: 'Separator(L)',
      dateTime: 'Date Time(D)',
      dateTimeSeparator: 'Date Time Separator(B)',
      reminder: 'Reminder(R)',
      insertTextSettings: 'Insert Text Settings(C)...',
      ctrlDash: 'Ctrl+-',
      ctrlD: 'Ctrl+D',
      ctrlShiftDash: 'Ctrl+Shift+-',
      ctrlE: 'Ctrl+E',
      keepOnTop: 'Keep Window on Top(T)',
      f6: 'F6',
      f7: 'F7',
      f9: 'F9',
      f10: 'F10',
      f11: 'F11',
      windowOpacity: 'Window Opacity(W)...',
      textProcessing: 'Text Processing(P)',
      uppercase: 'To Uppercase(U)',
      lowercase: 'To Lowercase(L)',
      removeExtraSpaces: 'Remove Extra Spaces(S)',
      trimLeadingSpaces: 'Trim Leading Spaces(T)',
      removeEmptyLines: 'Remove Empty Lines(R)',
      removeDuplicateEmptyLines: 'Remove Duplicate Empty Lines(M)',
      sortLines: 'Sort Lines(O)',
      uniqueLines: 'Remove Duplicates(D)',
      toSimplifiedChinese: 'To Simplified Chinese(J)',
      toTraditionalChinese: 'To Traditional Chinese(F)',
      toHalfWidth: 'To Half Width(H)',
      toFullWidth: 'To Full Width(W)',
      addLineNumbers: 'Add Line Numbers(N)',
      removeLineNumbers: 'Remove Line Numbers(I)',
      urlEncode: 'URL Encode(E)',
      urlDecode: 'URL Decode(C)',
      base64Encode: 'Base64 Encode(B)',
      base64Decode: 'Base64 Decode(A)',
      md5Hash: 'MD5 Hash',
      sha1Hash: 'SHA1 Hash',
      sha256Hash: 'SHA256 Hash',
      reminderList: 'Reminder List(R)...',
      financeCalculator: 'Financial Calculator(C)...',
      f5: 'F5',
      settingsWithKey: 'Settings(O)...',
      f8: 'F8',
      ctrlComma: 'Ctrl+,',
      search: 'Search',
      settings: 'Settings',
      f1: 'F1',
      softwareHelp: 'Software Help(R)...',
      aiGuide: 'AI Collaboration Guide(A)...',
      markdownGuide: 'Markdown Quick Guide(M)...',
      vimGuide: 'Vim Quick Guide(V)...',
      shortcutList: 'Shortcut List(S)...',
      expressionGuide: 'Expression Guide(E)...',
      about: 'About NeoPad',
    },
    settings: {
      title: 'Settings',
      close: 'Close',
      general: 'General',
      previewTab: 'Preview',
      shortcutsTab: 'Shortcuts',
      insertTextTab: 'Insert Text',
      advancedTab: 'Vim',
      aiTab: 'AI',
      notionTab: 'Notion',
      about: 'About',
      aboutDescription: 'A lightweight, local-first Markdown desktop note pad.',
      version: 'Version',
      author: 'Author',
      openSource: 'Open source',
      license: 'License',
      builtWith: 'Built with',
      generalOptions: 'General Options',
      vimMode: 'Enable Vim key bindings',
      vimUseCtrlShortcuts: 'Keep NeoPad Ctrl shortcuts enabled',
      vimModeDescription: 'Vim mode adds Normal, Insert, and Visual editing. NeoPad shortcuts can take priority over conflicting Vim Ctrl mappings.',
      vimSettings: 'Vim editing',
      vimInsertExitKey: 'Insert mode exit sequence',
      vimModeHint: 'The custom sequence exits Insert mode without replacing Esc. Leave it empty to disable the extra mapping.',
      runAtStartup: 'Run automatically at system startup',
      startHidden: 'Keep the window hidden after launch',
      closeToMinimize: 'Minimize when clicking the main window close button',
      snapToEdges: 'Snap main window to screen edges',
      windowOpacity: 'Window Opacity',
      enableTransparency: 'Enable window transparency',
      titleDoubleClick: 'When double-clicking a page title',
      noAction: 'No action',
      deletePage: 'Delete page',
      renameTitle: 'Rename title',
      baseKey: 'Base key',
      modifiers: 'Modifiers',
      separatorText: 'Separator',
      dateTimeText: 'Date time',
      dateTimeSeparatorText: 'Date time separator',
      custom: 'Custom',
      add: 'Add',
      edit: 'Edit',
      delete: 'Delete',
      ok: 'OK',
      cancel: 'Cancel',
      language: 'Language',
      english: 'English',
      chinese: 'Chinese',
      alwaysOnTop: 'Always on top',
      theme: 'Theme',
      system: 'System',
      light: 'Light',
      dark: 'Dark',
      shortcuts: 'Shortcuts',
      globalShortcuts: 'Global shortcuts',
      globalShortcutHint: 'Available even when NeoPad is not focused.',
      applicationShortcuts: 'Application shortcuts',
      applicationShortcutHint: 'Available while the NeoPad window is active.',
      toggleWindow: 'Toggle window',
      saveClipboard: 'Save clipboard',
      hideWindow: 'Hide window',
      editor: 'Editor',
      defaultMode: 'Default mode',
      previewAppearance: 'Preview Appearance',
      editorFont: 'Font Family',
      editorFontSize: 'Size',
      fontSample: 'NeoPad Markdown 123',
      previewTheme: 'Preview theme',
      previewThemeLight: 'Light (Default)',
      previewThemeOneDark: 'Dark (One Dark)',
      previewThemeNord: 'Nord',
      previewThemeSolarizedLight: 'Solarized Light',
      previewThemeSolarizedDark: 'Solarized Dark',
      previewThemeMonokai: 'Monokai',
      previewThemeGitHubLight: 'GitHub Light',
      previewThemeDracula: 'Dracula',
      previewFont: 'Preview font',
      previewFontEditor: 'Follow editor',
      previewFontSystem: 'System sans',
      previewFontSerif: 'Serif',
      previewFontMono: 'Monospace',
      previewFontSize: 'Font size',
      previewLineHeight: 'Line height',
      previewLineCompact: 'Compact',
      previewLineStandard: 'Standard',
      previewLineRelaxed: 'Relaxed',
      previewContentWidth: 'Content width',
      previewWidthCompact: 'Compact',
      previewWidthStandard: 'Standard',
      previewWidthWide: 'Wide',
      cycleEditorMode: 'Cycle editor mode',
      togglePreviewThemeShortcut: 'Toggle preview theme',
      toggleThemeShortcut: 'Toggle day/night mode',
      immersiveFullscreen: 'Immersive fullscreen',
      switchTabs: 'Switch tabs',
      shortcut: 'Shortcut',
      disabled: 'Disabled',
      agentTools: 'Agent tools',
      agentCliDescription: 'Local agents can use the bundled CLI to read and write notes, even when NeoPad is closed.',
      agentCliReady: 'Ready',
      agentCliUnavailable: 'Needs repair',
      repairAgentCli: 'Install / repair CLI',
      copyAgentCliPath: 'Copy CLI path',
      agentCliUsage: 'Start an agent in your NeoPad data folder, or ask it to read the Agent guide from another project.',
      agentGuideDescription: 'AGENTS.md explains note workflows and safe CLI use. You can edit it; existing guides are kept during updates.',
      openAgentGuide: 'Open Agent guide',
      workspace: 'Workspace',
      address: 'Address',
      status: 'Status',
      stopped: 'Stopped',
      aiInline: 'AI collaboration',
      aiDescription: 'Use Ctrl+K for note chat or // for independent quick editing actions.',
      enableAi: 'Enable AI features',
      serviceUrl: 'Service URL',
      serviceUrlHint: 'Remote services require HTTPS. Loopback HTTP is allowed for local models.',
      modelName: 'Model',
      apiKey: 'API key',
      apiKeyPlaceholder: 'Paste a new key',
      keyConfigured: 'Stored in the system credential manager',
      keyNotConfigured: 'No API key stored; local services may not require one',
      saveKey: 'Save key',
      clearKey: 'Clear key',
      testConnection: 'Test connection',
      testingConnection: 'Testing...',
      connectionOk: 'Connection succeeded',
      aiPrivacy: 'NeoPad sends note text only when you send an AI request. All-notes scope adds only locally matched excerpts. API keys are not stored in config.json.',
    },
    ai: {
      title: 'AI chat',
      close: 'Close',
      configure: 'Open AI settings',
      disabled: 'Configure and enable AI before sending a request.',
      context: 'Context',
      selection: 'Selection',
      paragraph: 'Paragraph',
      note: 'Current note',
      promptPlaceholder: 'Ask about the current note...',
      send: 'Send',
      thinking: 'Working...',
      replace: 'Replace context',
      insertAtCursor: 'Insert at cursor',
      insertBelow: 'Insert below',
      copy: 'Copy',
      copied: 'Copied',
      clearChat: 'Clear',
      replaceSelection: 'Replace selection',
      noteScope: 'Current note',
      libraryScope: 'Full access',
      noteScopeHint: 'Use the current note as context',
      libraryScopeHint: 'Search all notes locally and send only relevant excerpts',
      sources: 'Sources',
      staleContext: 'The note changed. Choose an insertion action or copy the result.',
      inserted: 'AI result inserted',
      replaced: 'AI context replaced',
      shortcutHint: 'Ctrl+K',
      selectionActions: 'AI actions for selection',
      selectionPolish: 'Polish',
      selectionSummarize: 'Summarize',
      selectionTranslate: 'Translate',
      polishCommand: 'Polish',
      summarizeCommand: 'Summarize the current context',
      translateCommand: 'Translate the current context',
      continueCommand: 'Continue writing',
      polishPrompt: 'Use <note_reference> only to understand tone and terminology. Polish only <operation_target> for clarity, fluency, and consistency while preserving its meaning and Markdown structure. Return only the polished target text.',
      summarizePrompt: 'Summarize only <operation_target> concisely in Markdown. Return only the summary.',
      translatePrompt: 'Use <note_reference> only to understand context and terminology. Translate only <operation_target>: Chinese into natural English, or English into natural Chinese. Return only the translated target text.',
      continuePrompt: 'Use <note_reference> to understand the whole note. Continue naturally at <insertion_point>, following the tone and format of <operation_target>. Return only the new text to insert.',
      inlineEmptyContext: 'There is no text here for this command.',
      inlineFailed: 'AI command failed',
      renamePrompt: 'Create a concise, specific title for this note based only on its content. Return exactly one plain-text title with no Markdown, quotes, label, or explanation. Keep it under 40 characters when possible.',
      renameEmptyTitle: 'AI did not return a usable title. The original title was kept; please try again.',
    },
    notion: {
      sectionTitle: 'Send to Notion',
      description: 'Send any open tab to a configured Notion parent page as a standalone editable child page.',
      setupTitle: 'Setup guide',
      setupStep1: '1. Have a workspace owner create an internal integration in Notion with permissions to read the target page and insert child pages.',
      setupStep2: '2. Open the target page in Notion, open the top-right "..." menu -> Add connections, and connect your integration.',
      setupStep3: '3. Copy the target page link (or page ID) and save it below along with the integration token.',
      localImageNotice: 'Sends Markdown text only; local images are not uploaded. Each send creates a new standalone page with no sync. Databases and data sources are not supported as targets.',
      parentPageLabel: 'Target parent page link or ID',
      parentPagePlaceholder: 'https://www.notion.so/... or 32-char page ID',
      parentPageHint: 'Accepts a 32-character hex ID, hyphenated UUID, or standard Notion page link. For custom-domain links, paste the page ID directly.',
      saveParentPage: 'Save target',
      clearParentPage: 'Clear',
      parentPageSaved: 'Target parent page saved.',
      parentPageCleared: 'Target parent page cleared.',
      parentPageNotConfigured: 'No target parent page saved',
      parentPageConfigured: 'Saved page ID: {id}',
      parentPageCachedTitle: 'Last verified title: {title}',
      tokenLabel: 'Integration token',
      tokenPlaceholder: 'Paste a new token (leave blank to keep saved token)',
      saveToken: 'Save token',
      clearToken: 'Clear token',
      tokenSaved: 'Integration token saved in secure storage.',
      tokenCleared: 'Integration token cleared.',
      tokenConfigured: 'Stored in the system credential manager',
      tokenNotConfigured: 'Not configured',
      tokenUnavailable: 'System credential store unavailable',
      testConnection: 'Test connection',
      testingConnection: 'Testing...',
      testReadableWithTitle: 'Target page is readable: "{title}" (write permission is verified when sending a note)',
      testReadableUntitled: 'Target page is readable (untitled; write permission is verified when sending a note)',
      unsavedChangesBeforeTest: 'Save your pending parent page or token changes before testing.',
      privacyNote: 'The integration token is stored only in the system credential manager and never written to config.json. Notes are sent only when you press Shift+F8 or choose Send to Notion.',
      sending: 'Sending "{title}" to Notion...',
      sent: 'Sent "{title}" to Notion',
      sentOpenFailed: 'Sent "{title}" to Notion (could not open browser)',
      configureFirst: 'Configure Notion parent page and token in Settings first.',
      desktopOnly: 'Send to Notion is only available in the desktop app.',
      noteLoading: 'Wait for the note to finish loading before sending to Notion.',
      documentChangedRetry: 'The active document changed while waiting to save; please try sending again.',
      localSaveFailed: 'Could not save local changes; sending to Notion was cancelled.',
      readFailed: 'Could not read the selected tab; sending to Notion was cancelled.',
      openUrlFailed: 'Could not open the Notion page in your browser.',
      errInvalidParentPage: 'Invalid Notion page URL or page ID.',
      errCustomDomainUrl: 'Unrecognized custom-domain link. Paste the Notion page ID directly.',
      errNotConfigured: 'Configure both the target parent page and integration token first.',
      errKeyringUnavailable: 'System credential store is unavailable. Check OS keychain or credential manager access.',
      errEmptyToken: 'Enter a Notion integration token before saving.',
      errEmptyNote: 'Cannot send a blank note to Notion.',
      errPayloadTooLarge: 'Note is too large or complex for Notion. Split it into smaller notes before sending.',
      errConnectionFailed: 'Could not connect to Notion. Check your network and try again.',
      errUnauthorized: 'Notion rejected the token (401). Check your integration token in Settings.',
      errTargetInaccessible: 'Cannot access the target page (403/404). Verify the page ID, integration permissions, and Add connections on that page.',
      errNotAPage: 'The target is not a regular Notion page. Databases and data sources are not supported.',
      errInvalidContent: 'Notion rejected the Markdown content. Check formatting or remove unsupported local image references.',
      errRateLimited: 'Notion rate limited this request (429). Wait a moment and retry manually.',
      errRateLimitedWithRetry: 'Notion rate limited this request (429). Wait {seconds}s and retry manually.',
      errServerError: 'Notion returned an unexpected server error. Try again later.',
      errOutcomeUnknown: 'Request timed out or response was unclear. The page may have been created; check the target page in Notion first.',
      errConfigIo: 'Could not read or save NeoPad configuration.',
    },
    search: {
      title: 'Search',
      placeholder: 'Search notes',
      close: 'Close',
      searching: 'Searching...',
      noResults: 'No results',
      line: 'line',
      summary: '{notes} notes, {matches} matching lines',
      matchCount: '{count} matches',
      showMoreInNote: 'Show {count} more matches',
      collapse: 'Show fewer matches',
      loadMore: 'Load more results',
    },
    reminders: {
      title: 'Reminder List',
      createTitle: 'Create Reminder',
      contentLabel: 'Reminder',
      dateLabel: 'Date',
      timeLabel: 'Time',
      insert: 'Insert',
      cancel: 'Cancel',
      close: 'Close',
      refresh: 'Refresh',
      empty: 'No reminders',
      status: 'Status',
      dueAt: 'Due at',
      content: 'Reminder',
      page: 'Page',
      pending: 'Pending',
      due: 'Due',
      completed: 'Completed',
      actions: 'Actions',
      complete: 'Mark Completed',
      reopen: 'Mark Open',
      completeAllDue: 'Clear Due',
      filterLabel: 'Show',
      filterAll: 'All',
      filterPending: 'Pending only',
      filterDue: 'Due only',
      filterCompleted: 'Completed only',
      notificationTitle: 'NeoPad Reminder',
    },
    archive: {
      title: 'Archive',
      close: 'Close',
      refresh: 'Refresh',
      empty: 'No archived pages',
      restore: 'Restore',
    },
    library: {
      title: 'FILES',
      resizePane: 'Resize file browser',
      resizePaneHint: 'Drag or use Left/Right to resize; double-click to reset',
      notes: 'Notes',
      projects: 'Projects',
      archive: 'Archive',
      trash: 'Trash',
      emptyNotes: 'No notes yet',
      emptyProjects: 'No project notes yet',
      emptyArchive: 'No archived notes',
      emptyTrash: 'Trash is empty',
      newNote: 'New note',
      newProject: 'New project note',
      newFolder: 'New folder',
      renameFolderTitle: 'Rename folder',
      deleteFolderTitle: 'Delete folder?',
      deleteFolderMessage: 'Delete "{name}"? Files inside it will be moved to NeoPad Trash.',
      deleteFolderConfirm: 'Delete folder',
      newProjectTitle: 'Create project note',
      copySuffix: 'copy',
      refresh: 'Refresh files',
      restore: 'Restore',
      rename: 'Rename',
      duplicate: 'Duplicate',
      archiveAction: 'Archive',
      delete: 'Delete',
      clearTrash: 'Empty Trash',
      clearTrashTitle: 'Empty Trash?',
      clearTrashMessage: 'Move everything in NeoPad Trash to the system Recycle Bin or Trash? You can restore it there.',
      clearTrashConfirm: 'Empty Trash',
      revealInFileManager: 'Show in Explorer',
      help: 'Browse notes, projects, archived notes, and Trash. Ctrl-click selects individual files; Shift-click selects a range. Right-click to manage the selection.',
    },
    recovery: {
      title: 'Recover unsaved note?',
      message: 'NeoPad found an unfinished save for {fileName}. Restore the preserved content?',
      restore: 'Restore',
      restored: 'Recovered unsaved content',
    },
    status: {
      editMode: 'Edit mode',
      hybridMode: 'Hybrid mode',
      previewMode: 'Preview mode',
      saved: 'Saved',
      saving: 'Saving',
      failed: 'Failed',
      markdown: 'Markdown',
      clipboard: 'Clipboard',
      clipboardSaved: 'Clipboard saved',
      captureSaved: 'Web capture saved',
      loadedFromFile: 'Loaded from file',
      savedAsFile: 'Saved as file',
      exported: 'Exported',
      exportingNote: 'Exporting note...',
      exportedPng: 'PNG exported',
      copiedPng: 'PNG copied to clipboard',
      exportedPdf: 'PDF exported',
      exportTooLong: 'This note is too long to export safely',
      exportFailed: 'Note export failed',
      workspaceOpened: 'NeoPad data folder opened',
      notePathCopied: 'Page file path copied',
      trashOpened: 'Trash opened',
      noteFileMissing: 'Note file does not exist',
      fontUpdated: 'Font updated',
      backgroundUpdated: 'Background color updated',
      wordWrapOn: 'Word wrap on',
      wordWrapOff: 'Word wrap off',
      inserted: 'Inserted',
      textProcessed: 'Text processed',
      opacityUpdated: 'Window opacity updated',
      unsupportedHash: 'Hash algorithm is not available',
      expressionCalculated: 'Expression calculated',
      expressionNotFound: 'No expression found',
      search: 'Search',
      settings: 'Settings',
      alwaysOnTop: 'Always on top',
      pinned: 'Pinned',
      unpinned: 'Unpinned',
      agentCliPathCopied: 'NeoPad CLI path copied',
      aiRenamed: 'Renamed to "{title}"',
      openNotionPage: 'Open Notion page',
      chars: 'chars',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
    },
  },
  zh: {
    tabs: {
      inbox: '\u9ed8\u8ba4',
      clipboard: '\u526a\u8d34\u677f',
      untitled: '\u672a\u547d\u540d',
      rename: '\u91cd\u547d\u540d',
      aiRename: 'AI\u4e00\u952e\u91cd\u547d\u540d',
      aiRenaming: 'AI \u6b63\u5728\u91cd\u547d\u540d...',
      delete: '\u5220\u9664',
      archive: '\u5f52\u6863',
      restore: '\u4ece\u5f52\u6863\u4e2d\u6062\u590d',
      moveToProject: '移动到项目',
      loadingProjects: '正在加载项目...',
      loadProjectsFailed: '项目加载失败',
      noProjects: '暂无项目，按 F4 新建',
      close: '\u5173\u95ed',
      color: '\u4fee\u6539\u6807\u7b7e\u9875\u989c\u8272',
      defaultColor: '\u9ed8\u8ba4\u989c\u8272',
      previous: '\u4e0a\u4e00\u4e2a\u6807\u7b7e\u9875',
      next: '\u4e0b\u4e00\u4e2a\u6807\u7b7e\u9875',
      library: '\u6253\u5f00\u7b14\u8bb0\u6d4f\u89c8\u5668',
      revealInFileManager: '\u5728\u8d44\u6e90\u7ba1\u7406\u5668\u4e2d\u663e\u793a',
      copyFilePath: '\u590d\u5236\u5f53\u524d\u9875\u9762\u6587\u4ef6\u5730\u5740',
      exportAsPng: '\u5bfc\u51fa\u4e3a PNG',
      exportPngToFile: '\u5bfc\u51fa PNG \u5230\u6587\u4ef6...',
      exportPngToClipboard: '\u5bfc\u51fa PNG \u5230\u526a\u8d34\u677f',
      exportPngToClipboardMobile: '\u5bfc\u51fa PNG \u5230\u526a\u8d34\u677f\uff08\u624b\u673a\uff09',
      exportAsPdf: '\u5bfc\u51fa\u4e3a PDF...',
      sendToNotion: '发送到 Notion',
      f8: 'F8',
      shiftF8: 'Shift+F8',
      altDel: 'Alt+Del',
      f12: 'F12',
      ctrlW: 'Ctrl+W',
      confirmDeleteTitle: '\u5220\u9664\u6807\u7b7e\u9875\uff1f',
      confirmDeleteMessage: '\u786e\u5b9a\u5220\u9664\u201c{title}\u201d\u5417\uff1f\u7b14\u8bb0\u5c06\u79fb\u81f3\u56de\u6536\u7ad9\u3002',
      confirmArchiveMessage: '\u786e\u5b9a\u5f52\u6863\u201c{title}\u201d\u5417\uff1f\u7b14\u8bb0\u5c06\u79fb\u81f3\u5b58\u6863\u3002',
    },
    editorFind: {
      findPlaceholder: '\u67e5\u627e\u5f53\u524d\u7b14\u8bb0',
      previous: '\u4e0a\u4e00\u4e2a',
      next: '\u4e0b\u4e00\u4e2a',
      selectAllMatches: '\u9009\u62e9\u5168\u90e8\u5339\u914d',
      selectAll: '\u5168\u90e8',
      caseSensitive: '\u533a\u5206\u5927\u5c0f\u5199',
      regexp: '\u4f7f\u7528\u6b63\u5219\u8868\u8fbe\u5f0f',
      wholeWord: '\u5168\u8bcd\u5339\u914d',
      showReplace: '\u663e\u793a\u66ff\u6362',
      hideReplace: '\u9690\u85cf\u66ff\u6362',
      replace: '\u66ff\u6362',
      close: '\u5173\u95ed\u67e5\u627e',
      replacePlaceholder: '\u66ff\u6362\u4e3a',
      replaceCurrent: '\u66ff\u6362\u5f53\u524d\u5339\u914d',
      replaceAllMatches: '\u66ff\u6362\u5168\u90e8\u5339\u914d',
      replaceAll: '\u5168\u90e8\u66ff\u6362',
      noResults: '\u65e0\u7ed3\u679c',
    },
    menu: {
      file: '\u6587\u4ef6(F)',
      edit: '\u7f16\u8f91(E)',
      view: '\u89c6\u56fe(V)',
      page: '\u9875\u9762(P)',
      format: '\u683c\u5f0f(O)',
      insert: '\u63d2\u5165(I)',
      tools: '\u5de5\u5177(T)',
      help: '\u5e2e\u52a9(H)',
      loadFromFile: '\u4ece\u6587\u4ef6\u8f7d\u5165(L)',
      recentDocuments: '\u6700\u8fd1\u6253\u5f00\u7684\u6587\u6863',
      saveAsFile: '\u53e6\u5b58\u5230\u6587\u4ef6(S)',
      exportCurrentNote: '\u5bfc\u51fa\u5f53\u524d\u7b14\u8bb0',
      exportAsPng: '\u5bfc\u51fa\u4e3a PNG \u56fe\u7247',
      exportPngToFile: '\u5bfc\u51fa PNG \u5230\u6587\u4ef6...',
      exportPngToClipboard: '\u5bfc\u51fa PNG \u5230\u526a\u8d34\u677f',
      exportPngToClipboardMobile: '\u5bfc\u51fa PNG \u5230\u526a\u8d34\u677f\uff08\u624b\u673a\uff09',
      exportAsPdf: '\u5bfc\u51fa\u4e3a PDF \u6587\u4ef6...',
      exportAll: '\u5168\u90e8\u5bfc\u51fa(E)...',
      openDataFolder: '\u6253\u5f00 NeoPad \u6570\u636e\u6587\u4ef6\u5939(D)',
      trash: '\u56de\u6536\u7ad9(R)...',
      hide: '\u9690\u85cf(H)',
      exit: '\u9000\u51fa(X)',
      esc: 'Esc',
      newPage: '\u65b0\u5efa\u9875\u9762',
      saveClipboard: '\u4fdd\u5b58\u526a\u8d34\u677f',
      undo: '\u64a4\u9500',
      redo: '\u91cd\u505a',
      cut: '\u526a\u5207(X)',
      copy: '\u590d\u5236(C)',
      openSelectionInNewTab: '\u9009\u4e2d\u5185\u5bb9\u5728\u65b0\u6807\u7b7e\u9875\u4e2d\u6253\u5f00',
      paste: '\u7c98\u8d34(P)',
      find: '\u67e5\u627e(F)...',
      findNext: '\u67e5\u627e\u4e0b\u4e00\u4e2a(N)',
      replace: '\u66ff\u6362(R)...',
      globalSearch: '\u5168\u5c40\u641c\u7d22(G)',
      selectAll: '\u5168\u9009(A)',
      ctrlZ: 'Ctrl+Z',
      ctrlY: 'Ctrl+Y',
      ctrlX: 'Ctrl+X',
      ctrlC: 'Ctrl+C',
      ctrlV: 'Ctrl+V',
      ctrlF: 'Ctrl+F',
      ctrlG: 'Ctrl+G',
      f3: 'F3',
      ctrlR: 'Ctrl+R',
      ctrlShiftF: 'Ctrl+Shift+F',
      ctrlA: 'Ctrl+A',
      ctrlN: 'Ctrl+N',
      f2: 'F2',
      altDel: 'Alt+Del',
      f12: 'F12',
      ctrlO: 'Ctrl+O',
      openNoteBrowser: '\u6253\u5f00\u7b14\u8bb0\u6d4f\u89c8\u5668',
      f4: 'F4',
      font: '\u5b57\u4f53(F)...',
      backgroundColor: '\u80cc\u666f\u8272(B)...',
      togglePreviewTheme: '\u5207\u6362\u9884\u89c8\u4e3b\u9898',
      toggleTheme: '\u5207\u6362\u65e5\u95f4/\u591c\u95f4\u6a21\u5f0f',
      wordWrap: '\u81ea\u52a8\u6362\u884c(W)',
      ctrlW: 'Ctrl+W',
      previousTab: '\u4e0a\u4e00\u4e2a\u6807\u7b7e\u9875',
      nextTab: '\u4e0b\u4e00\u4e2a\u6807\u7b7e\u9875',
      switchEditorMode: '\u5207\u6362\u7f16\u8f91\u5668\u6a21\u5f0f',
      fullscreen: '\u5168\u5c4f\u663e\u793a',
      cycleEditorMode: '\u5faa\u73af\u5207\u6362\u7f16\u8f91\u5668\u6a21\u5f0f(C)',
      editMode: '\u7f16\u8f91',
      splitMode: '\u6df7\u5408',
      previewMode: '\u9884\u89c8',
      alwaysOnTop: '\u7a97\u53e3\u7f6e\u9876',
      renamePage: '\u91cd\u547d\u540d\u9875\u9762',
      deletePage: '\u5220\u9664\u9875\u9762',
      archivePage: '\u5f52\u6863\u9875\u9762',
      unarchivePage: '\u4ece\u5f52\u6863\u4e2d\u6062\u590d',
      closePage: '\u5173\u95ed\u6807\u7b7e\u9875',
      plainText: '\u7eaf\u6587\u672c',
      markdown: 'Markdown',
      date: '\u65e5\u671f',
      separator: '\u5206\u9694\u7ebf',
      insertSeparator: '\u5206\u9694\u884c(L)',
      dateTime: '\u65e5\u671f\u65f6\u95f4(D)',
      dateTimeSeparator: '\u65e5\u671f\u65f6\u95f4\u5206\u9694\u884c(B)',
      reminder: '\u63d0\u9192(R)',
      insertTextSettings: '\u63d2\u5165\u6587\u672c\u8bbe\u7f6e(C)...',
      ctrlDash: 'Ctrl+-',
      ctrlD: 'Ctrl+D',
      ctrlShiftDash: 'Ctrl+Shift+-',
      ctrlE: 'Ctrl+E',
      keepOnTop: '\u7a97\u53e3\u7f6e\u9876(T)',
      f6: 'F6',
      f7: 'F7',
      f9: 'F9',
      f10: 'F10',
      f11: 'F11',
      windowOpacity: '\u7a97\u53e3\u900f\u660e\u5ea6(W)...',
      textProcessing: '\u6587\u672c\u5904\u7406(P)',
      uppercase: '\u8f6c\u5927\u5199(U)',
      lowercase: '\u8f6c\u5c0f\u5199(L)',
      removeExtraSpaces: '\u53bb\u9664\u591a\u4f59\u7a7a\u683c(S)',
      trimLeadingSpaces: '\u9996\u5c3e\u53bb\u7a7a\u683c(T)',
      removeEmptyLines: '\u53bb\u7a7a\u884c(R)',
      removeDuplicateEmptyLines: '\u53bb\u91cd\u590d\u7a7a\u884c(M)',
      sortLines: '\u6309\u884c\u6392\u5e8f(O)',
      uniqueLines: '\u53bb\u91cd(D)',
      toSimplifiedChinese: '\u8f6c\u7b80\u4f53\u4e2d\u6587(J)',
      toTraditionalChinese: '\u8f6c\u7e41\u4f53\u4e2d\u6587(F)',
      toHalfWidth: '\u8f6c\u534a\u89d2(H)',
      toFullWidth: '\u8f6c\u5168\u89d2(W)',
      addLineNumbers: '\u6dfb\u52a0\u884c\u53f7(N)',
      removeLineNumbers: '\u79fb\u9664\u884c\u53f7(I)',
      urlEncode: 'URL \u7f16\u7801(E)',
      urlDecode: 'URL \u89e3\u7801(C)',
      base64Encode: 'Base64 \u7f16\u7801(B)',
      base64Decode: 'Base64 \u89e3\u7801(A)',
      md5Hash: 'MD5 Hash',
      sha1Hash: 'SHA1 Hash',
      sha256Hash: 'SHA256 Hash',
      reminderList: '\u63d0\u9192\u5217\u8868(R)...',
      financeCalculator: '金融计算器(C)...',
      f5: 'F5',
      settingsWithKey: '\u8bbe\u7f6e(O)...',
      f8: 'F8',
      ctrlComma: 'Ctrl+,',
      search: '\u641c\u7d22',
      settings: '\u8bbe\u7f6e',
      f1: 'F1',
      softwareHelp: '\u8f6f\u4ef6\u8bf4\u660e(R)...',
      aiGuide: 'AI \u534f\u4f5c\u6307\u5357(A)...',
      markdownGuide: 'Markdown \u7b80\u660e\u6307\u5357(M)...',
      vimGuide: 'Vim \u7b80\u660e\u6307\u5357(V)...',
      shortcutList: '\u5feb\u6377\u952e\u5217\u8868(S)...',
      expressionGuide: '\u8868\u8fbe\u5f0f\u8ba1\u7b97\u6307\u5357(E)...',
      about: '\u5173\u4e8e NeoPad',
    },
    settings: {
      title: '\u8bbe\u7f6e',
      close: '\u5173\u95ed',
      general: '\u5e38\u89c4',
      previewTab: '\u9884\u89c8',
      shortcutsTab: '\u5feb\u6377\u952e',
      insertTextTab: '\u63d2\u5165\u6587\u672c',
      advancedTab: 'Vim \u6a21\u5f0f',
      aiTab: 'AI',
      notionTab: 'Notion',
      about: '\u5173\u4e8e',
      aboutDescription: '\u8f7b\u91cf\u3001\u672c\u5730\u4f18\u5148\u7684 Markdown \u684c\u9762\u4fbf\u7b7a\u3002',
      version: '\u7248\u672c',
      author: '\u4f5c\u8005',
      openSource: '\u5f00\u6e90\u9879\u76ee',
      license: '\u5f00\u6e90\u8bb8\u53ef',
      builtWith: '\u6280\u672f\u6808',
      generalOptions: '\u5e38\u89c4\u9009\u9879',
      vimMode: '\u542f\u7528 Vim \u952e\u4f4d',
      vimUseCtrlShortcuts: '\u4fdd\u7559 NeoPad \u7684 Ctrl \u5feb\u6377\u952e',
      vimModeDescription: 'Vim \u6a21\u5f0f\u63d0\u4f9b Normal\u3001Insert \u548c Visual \u7f16\u8f91\u3002\u5f00\u542f\u4e0b\u65b9\u9009\u9879\u540e\uff0cNeoPad \u5feb\u6377\u952e\u4f18\u5148\u4e8e\u51b2\u7a81\u7684 Vim Ctrl \u6620\u5c04\u3002',
      vimSettings: 'Vim \u7f16\u8f91',
      vimInsertExitKey: 'Insert \u6a21\u5f0f\u9000\u51fa\u5e8f\u5217',
      vimModeHint: '\u81ea\u5b9a\u4e49\u5e8f\u5217\u53ea\u4f5c\u4e3a\u9000\u51fa Insert \u6a21\u5f0f\u7684\u9644\u52a0\u6620\u5c04\uff0c\u4e0d\u4f1a\u66ff\u6362 Esc\uff1b\u7559\u7a7a\u53ef\u5173\u95ed\u3002',
      runAtStartup: '\u7cfb\u7edf\u542f\u52a8\u65f6\u81ea\u52a8\u8fd0\u884c',
      startHidden: '\u542f\u52a8\u540e\u4fdd\u6301\u9690\u85cf',
      closeToMinimize: '\u70b9\u51fb\u4e3b\u7a97\u53e3\u7684\u5173\u95ed\u6309\u94ae\u65f6\u6700\u5c0f\u5316',
      snapToEdges: '\u4e3b\u7a97\u53e3\u5438\u9644\u5c4f\u5e55\u8fb9\u7f18',
      windowOpacity: '\u7a97\u53e3\u900f\u660e\u5ea6',
      enableTransparency: '\u542f\u7528\u7a97\u53e3\u534a\u900f\u660e',
      titleDoubleClick: '\u53cc\u51fb\u9875\u9762\u6807\u9898\u65f6',
      noAction: '\u65e0\u52a8\u4f5c',
      deletePage: '\u5220\u9664\u9875\u9762',
      renameTitle: '\u4fee\u6539\u6807\u9898',
      baseKey: '\u57fa\u672c\u952e',
      modifiers: '\u7ec4\u5408\u952e',
      separatorText: '\u5206\u9694\u884c',
      dateTimeText: '\u65e5\u671f\u65f6\u95f4',
      dateTimeSeparatorText: '\u65e5\u671f\u65f6\u95f4\u5206\u9694\u884c',
      custom: '\u81ea\u5b9a\u4e49',
      add: '\u6dfb\u52a0',
      edit: '\u4fee\u6539',
      delete: '\u5220\u9664',
      ok: '\u786e\u5b9a',
      cancel: '\u53d6\u6d88',
      language: '\u754c\u9762\u8bed\u8a00',
      english: 'English',
      chinese: '\u4e2d\u6587',
      alwaysOnTop: '\u7a97\u53e3\u7f6e\u9876',
      theme: '\u4e3b\u9898',
      system: '\u8ddf\u968f\u7cfb\u7edf',
      light: '\u6d45\u8272',
      dark: '\u6df1\u8272',
      shortcuts: '\u5feb\u6377\u952e',
      globalShortcuts: '\u5168\u5c40\u5feb\u6377\u952e',
      globalShortcutHint: 'NeoPad \u4e0d\u5728\u524d\u53f0\u65f6\u4ecd\u53ef\u4f7f\u7528\u3002',
      applicationShortcuts: '\u5e94\u7528\u5185\u5feb\u6377\u952e',
      applicationShortcutHint: 'NeoPad \u7a97\u53e3\u5904\u4e8e\u6d3b\u52a8\u72b6\u6001\u65f6\u53ef\u4f7f\u7528\u3002',
      toggleWindow: '\u663e\u793a/\u9690\u85cf\u7a97\u53e3',
      saveClipboard: '\u4fdd\u5b58\u526a\u8d34\u677f',
      hideWindow: '\u9690\u85cf\u7a97\u53e3',
      editor: '\u7f16\u8f91\u5668',
      defaultMode: '\u9ed8\u8ba4\u6a21\u5f0f',
      previewAppearance: '\u9884\u89c8\u5916\u89c2',
      editorFont: '\u5b57\u4f53',
      editorFontSize: '\u5b57\u53f7',
      fontSample: 'NeoPad Markdown 123 \u4f60\u597d',
      previewTheme: '\u9884\u89c8\u4e3b\u9898',
      previewThemeLight: 'Light (\u9ed8\u8ba4)',
      previewThemeOneDark: 'Dark (One Dark)',
      previewThemeNord: 'Nord',
      previewThemeSolarizedLight: 'Solarized Light',
      previewThemeSolarizedDark: 'Solarized Dark',
      previewThemeMonokai: 'Monokai',
      previewThemeGitHubLight: 'GitHub Light',
      previewThemeDracula: 'Dracula',
      previewFont: '\u9884\u89c8\u5b57\u4f53',
      previewFontEditor: '\u8ddf\u968f\u7f16\u8f91\u5668',
      previewFontSystem: '\u7cfb\u7edf\u65e0\u886c\u7ebf',
      previewFontSerif: '\u886c\u7ebf',
      previewFontMono: '\u7b49\u5bbd',
      previewFontSize: '\u5b57\u53f7',
      previewLineHeight: '\u884c\u9ad8',
      previewLineCompact: '\u7d27\u51d1',
      previewLineStandard: '\u6807\u51c6',
      previewLineRelaxed: '\u5bbd\u677e',
      previewContentWidth: '\u5185\u5bb9\u5bbd\u5ea6',
      previewWidthCompact: '\u7d27\u51d1',
      previewWidthStandard: '\u6807\u51c6',
      previewWidthWide: '\u5bbd\u5c4f',
      cycleEditorMode: '\u5faa\u73af\u5207\u6362\u7f16\u8f91\u5668\u6a21\u5f0f',
      togglePreviewThemeShortcut: '\u5207\u6362\u9884\u89c8\u4e3b\u9898',
      toggleThemeShortcut: '\u5207\u6362\u65e5\u95f4/\u591c\u95f4\u6a21\u5f0f',
      immersiveFullscreen: '\u6c89\u6d78\u5f0f\u5168\u5c4f',
      switchTabs: '\u5207\u6362\u6807\u7b7e\u9875',
      shortcut: '\u5feb\u6377\u952e',
      disabled: '\u7981\u7528',
      agentTools: 'Agent 工具',
      agentCliDescription: '本地 Agent 可通过随附 CLI 读写笔记；NeoPad 退出后仍可使用。',
      agentCliReady: '已就绪',
      agentCliUnavailable: '需要修复',
      repairAgentCli: '安装 / 修复 CLI',
      copyAgentCliPath: '复制 CLI 路径',
      agentCliUsage: '在 NeoPad 数据目录中启动 Agent，或在其他项目中让它读取 Agent 指南。',
      agentGuideDescription: 'AGENTS.md 提供笔记协作与 CLI 操作指引，可自行编辑；更新时保留已有指南。',
      openAgentGuide: '打开 Agent 指南',
      workspace: '\u5de5\u4f5c\u533a',
      address: '\u5730\u5740',
      status: '\u72b6\u6001',
      stopped: '\u5df2\u505c\u6b62',
      aiInline: 'AI 协作',
      aiDescription: '使用 Ctrl+K 围绕笔记对话，或通过 // 执行独立的快速编辑。',
      enableAi: '启用 AI 功能',
      serviceUrl: '服务 URL',
      serviceUrlHint: '远程服务必须使用 HTTPS；本地模型可使用回环地址 HTTP。',
      modelName: '模型名称',
      apiKey: 'API Key',
      apiKeyPlaceholder: '粘贴新的 API Key',
      keyConfigured: '已保存在系统凭据管理器中',
      keyNotConfigured: '尚未保存 API Key；本地服务可能不需要',
      saveKey: '保存 Key',
      clearKey: '清除 Key',
      testConnection: '测试连接',
      testingConnection: '测试中...',
      connectionOk: '连接成功',
      aiPrivacy: '仅在主动发送 AI 请求时发送笔记内容；全部笔记范围只会附加本地匹配的片段。API Key 不会写入 config.json。',
    },
    ai: {
      title: 'AI 对话',
      close: '关闭',
      configure: '打开 AI 设置',
      disabled: '请先配置并启用 AI，再发送请求。',
      context: '上下文',
      selection: '选中内容',
      paragraph: '当前段落',
      note: '当前笔记',
      promptPlaceholder: '围绕当前笔记提问……',
      send: '发送',
      thinking: '处理中……',
      replace: '替换上下文',
      insertAtCursor: '插入光标处',
      insertBelow: '插入下方',
      copy: '复制',
      copied: '已复制',
      clearChat: '清空',
      replaceSelection: '替换选区',
      noteScope: '当前笔记',
      libraryScope: '完全访问',
      noteScopeHint: '使用当前笔记作为上下文',
      libraryScopeHint: '在本地搜索全部笔记，仅发送相关片段',
      sources: '参考',
      staleContext: '笔记内容已经变化，请选择插入或复制结果。',
      inserted: '已插入 AI 结果',
      replaced: '已替换 AI 上下文',
      shortcutHint: 'Ctrl+K',
      selectionActions: 'AI 处理选中文字',
      selectionPolish: '润色',
      selectionSummarize: '总结',
      selectionTranslate: '翻译',
      polishCommand: '润色',
      summarizeCommand: '总结当前上下文',
      translateCommand: '翻译当前上下文',
      continueCommand: '继续写作',
      polishPrompt: '仅将 <note_reference> 用于理解语气和术语。只润色 <operation_target>，在保留原意和 Markdown 结构的前提下使表达清晰、流畅且风格一致。只返回润色后的目标文本。',
      summarizePrompt: '只总结 <operation_target>，使用简洁的 Markdown。只返回总结结果。',
      translatePrompt: '仅将 <note_reference> 用于理解语境和术语。只翻译 <operation_target>：中文译为自然英文，英文译为自然中文。只返回目标文本的译文。',
      continuePrompt: '使用 <note_reference> 理解整篇笔记，在 <insertion_point> 处自然续写，并延续 <operation_target> 的语气和格式。只返回需要插入的新内容。',
      inlineEmptyContext: '当前位置没有可供处理的文本。',
      inlineFailed: 'AI 处理失败',
      renamePrompt: '仅根据这篇笔记的内容，生成一个简洁、具体的标题。只返回一行纯文本标题，不要 Markdown、引号、标签或解释；尽量不超过 20 个汉字。',
      renameEmptyTitle: 'AI 未返回可用标题，已保留原标题，请重试。',
    },
    notion: {
      sectionTitle: '发送到 Notion',
      description: '将任意标签页作为独立、可编辑的子页面发送到已配置的 Notion 父页面下。',
      setupTitle: '配置说明',
      setupStep1: '1. 由工作区所有者在 Notion 创建内部连接（Internal Integration），并授予读取目标页面和创建子页面所需权限。',
      setupStep2: '2. 打开目标 Notion 页面，在右上角「...」菜单的 Add connections 中添加该连接。',
      setupStep3: '3. 复制目标页面链接（或页面 ID），在下方与连接令牌分别保存。',
      localImageNotice: '发送 Markdown 正文；本地图片不会随笔记上传。每次发送都会新建独立页面，后续本地与远端编辑各自独立；暂不支持数据库/数据源作为目标。',
      parentPageLabel: '目标父页面链接或 ID',
      parentPagePlaceholder: '粘贴 Notion 页面链接或 32 位页面 ID',
      parentPageHint: '支持 32 位十六进制 ID、带连字符 UUID 及常见 Notion 复制链接；自定义域名链接请直接粘贴页面 ID。',
      saveParentPage: '保存目标页',
      clearParentPage: '清除',
      parentPageSaved: '目标父页面已保存。',
      parentPageCleared: '目标父页面已清除。',
      parentPageNotConfigured: '尚未设置目标父页面',
      parentPageConfigured: '已保存页面 ID：{id}',
      parentPageCachedTitle: '上次读取的标题：{title}',
      tokenLabel: '连接令牌',
      tokenPlaceholder: '粘贴新的连接令牌（留空则保留已保存令牌）',
      saveToken: '保存令牌',
      clearToken: '清除令牌',
      tokenSaved: '连接令牌已保存到系统凭据管理器。',
      tokenCleared: '连接令牌已清除。',
      tokenConfigured: '已保存在系统凭据管理器中',
      tokenNotConfigured: '尚未设置',
      tokenUnavailable: '系统凭据库不可用',
      testConnection: '测试连接',
      testingConnection: '测试中...',
      testReadableWithTitle: '目标页面可读取：「{title}」（真实写入权限将在实际发送时验证）',
      testReadableUntitled: '目标页面可读取（无标题；真实写入权限将在实际发送时验证）',
      unsavedChangesBeforeTest: '表单有未保存改动，请先保存父页面或连接令牌后再测试。',
      privacyNote: '连接令牌仅保存在系统凭据管理器中，不写入 config.json。仅在你主动按 Shift+F8 或右键选择「发送到 Notion」时发送笔记正文。',
      sending: '正在发送「{title}」到 Notion...',
      sent: '已发送到 Notion：「{title}」',
      sentOpenFailed: '已发送到 Notion：「{title}」（打开浏览器失败）',
      configureFirst: '请先在设置中配置 Notion 目标父页面和连接令牌。',
      desktopOnly: '「发送到 Notion」仅在桌面客户端中可用。',
      noteLoading: '笔记仍在加载中，请稍后再发送到 Notion。',
      documentChangedRetry: '等待保存期间当前文档已切换，已取消本次发送，请重试。',
      localSaveFailed: '本地保存失败，已取消发送到 Notion。',
      readFailed: '读取所选标签内容失败，已取消发送到 Notion。',
      openUrlFailed: '无法在浏览器中打开该 Notion 页面。',
      errInvalidParentPage: '无效的 Notion 页面链接或页面 ID。',
      errCustomDomainUrl: '无法识别自定义域名链接，请直接粘贴 Notion 页面 ID。',
      errNotConfigured: '请先保存目标父页面和连接令牌。',
      errKeyringUnavailable: '系统凭据库不可用，请检查系统凭据管理器权限。',
      errEmptyToken: '请输入连接令牌后再保存。',
      errEmptyNote: '空白笔记无法发送到 Notion。',
      errPayloadTooLarge: '笔记超出 Notion 请求大小限制或结构过于复杂，请拆分笔记后再发送。',
      errConnectionFailed: '无法连接 Notion，请检查网络后重试。',
      errUnauthorized: 'Notion 凭据未通过验证（401），请检查设置中的连接令牌。',
      errTargetInaccessible: '无法访问目标页面（403/404），请检查页面 ID、连接权限及页面右上角 Add connections 共享状态。',
      errNotAPage: '目标不是普通 Notion 页面；暂不支持数据库或数据源作为目标。',
      errInvalidContent: 'Notion 拒绝了该 Markdown 内容，请检查语法或移除不支持的本地图片引用。',
      errRateLimited: '触发 Notion 限流（429），请稍后手动重试。',
      errRateLimitedWithRetry: '触发 Notion 限流（429），请等待 {seconds} 秒后手动重试。',
      errServerError: 'Notion 服务返回异常状态，请稍后重试。',
      errOutcomeUnknown: '请求超时或结果不明，页面可能已创建，请先查看 Notion 目标页。',
      errConfigIo: '读写 NeoPad 配置失败。',
    },
    search: {
      title: '\u641c\u7d22',
      placeholder: '\u641c\u7d22\u7b14\u8bb0',
      close: '\u5173\u95ed',
      searching: '\u641c\u7d22\u4e2d...',
      noResults: '\u6ca1\u6709\u7ed3\u679c',
      line: '\u884c',
      summary: '\u5171 {notes} \u7bc7\u7b14\u8bb0\uff0c{matches} \u4e2a\u5339\u914d\u884c',
      matchCount: '{count} \u4e2a\u5339\u914d',
      showMoreInNote: '\u5c55\u5f00\u5176\u4f59 {count} \u4e2a\u5339\u914d',
      collapse: '\u6536\u8d77\u5339\u914d',
      loadMore: '\u52a0\u8f7d\u66f4\u591a\u7ed3\u679c',
    },
    reminders: {
      title: '\u63d0\u9192\u5217\u8868',
      createTitle: '\u521b\u5efa\u63d0\u9192',
      contentLabel: '\u63d0\u9192\u4e8b\u9879',
      dateLabel: '\u65e5\u671f',
      timeLabel: '\u65f6\u95f4',
      insert: '\u63d2\u5165',
      cancel: '\u53d6\u6d88',
      close: '\u5173\u95ed',
      refresh: '\u5237\u65b0',
      empty: '\u6682\u65e0\u63d0\u9192',
      status: '\u72b6\u6001',
      dueAt: '\u5230\u671f\u65f6\u95f4',
      content: '\u63d0\u9192\u5185\u5bb9',
      page: '\u6240\u5728\u9875\u9762',
      pending: '\u5f85\u63d0\u9192',
      due: '\u5df2\u5230\u671f',
      completed: '\u5df2\u5b8c\u6210',
      actions: '\u64cd\u4f5c',
      complete: '\u6807\u8bb0\u5df2\u5b8c\u6210',
      reopen: '\u6807\u8bb0\u672a\u5b8c\u6210',
      completeAllDue: '\u6e05\u7406\u5df2\u5230\u671f',
      filterLabel: '\u7b5b\u9009',
      filterAll: '\u5168\u90e8',
      filterPending: '\u53ea\u770b\u672a\u5230\u671f',
      filterDue: '\u53ea\u770b\u5df2\u5230\u671f',
      filterCompleted: '\u53ea\u770b\u5df2\u5b8c\u6210',
      notificationTitle: 'NeoPad \u63d0\u9192',
    },
    archive: {
      title: '\u5b58\u6863',
      close: '\u5173\u95ed',
      refresh: '\u5237\u65b0',
      empty: '\u6682\u65e0\u5b58\u6863\u9875\u9762',
      restore: '\u6062\u590d',
    },
    library: {
      title: '\u6587\u4ef6',
      resizePane: '调整文件区域宽度',
      resizePaneHint: '拖动或按左右方向键调整宽度；双击恢复默认',
      notes: '\u7b14\u8bb0',
      projects: '项目',
      archive: '\u5b58\u6863',
      trash: '\u56de\u6536\u7ad9',
      emptyNotes: '\u6682\u65e0\u7b14\u8bb0',
      emptyProjects: '暂无项目笔记',
      emptyArchive: '\u6682\u65e0\u5b58\u6863\u7b14\u8bb0',
      emptyTrash: '\u56de\u6536\u7ad9\u4e3a\u7a7a',
      newNote: '\u65b0\u5efa\u7b14\u8bb0',
      newProject: '新建项目笔记',
      newFolder: '\u65b0\u5efa\u76ee\u5f55',
      renameFolderTitle: '\u91cd\u547d\u540d\u76ee\u5f55',
      deleteFolderTitle: '\u5220\u9664\u76ee\u5f55\uff1f',
      deleteFolderMessage: '\u786e\u5b9a\u5220\u9664\u201c{name}\u201d\u5417\uff1f\u5176\u4e2d\u7684\u6587\u4ef6\u5c06\u79fb\u81f3 NeoPad \u56de\u6536\u7ad9\u3002',
      deleteFolderConfirm: '\u5220\u9664\u76ee\u5f55',
      newProjectTitle: '新建项目笔记',
      copySuffix: '\u526f\u672c',
      refresh: '\u5237\u65b0\u6587\u4ef6',
      restore: '\u6062\u590d',
      rename: '\u91cd\u547d\u540d',
      duplicate: '\u521b\u5efa\u526f\u672c',
      archiveAction: '\u5b58\u6863',
      delete: '\u5220\u9664',
      clearTrash: '\u6e05\u7a7a\u56de\u6536\u7ad9',
      clearTrashTitle: '\u6e05\u7a7a\u56de\u6536\u7ad9\uff1f',
      clearTrashMessage: '\u8981\u5c06 NeoPad \u56de\u6536\u7ad9\u4e2d\u7684\u5168\u90e8\u5185\u5bb9\u79fb\u81f3\u7cfb\u7edf\u56de\u6536\u7ad9\u5417\uff1f\u4ecd\u53ef\u4ece\u7cfb\u7edf\u56de\u6536\u7ad9\u6062\u590d\u3002',
      clearTrashConfirm: '\u6e05\u7a7a\u56de\u6536\u7ad9',
      revealInFileManager: '\u5728\u8d44\u6e90\u7ba1\u7406\u5668\u4e2d\u663e\u793a',
      help: '\u6d4f\u89c8\u7b14\u8bb0\u3001项目\u3001\u5b58\u6863\u548c\u56de\u6536\u7ad9\u3002Ctrl+\u70b9\u51fb\u53ef\u591a\u9009\uff0cShift+\u70b9\u51fb\u53ef\u8fde\u7eed\u9009\u4e2d\uff1b\u53f3\u952e\u7ba1\u7406\u5f53\u524d\u9009\u533a\u3002',
    },
    recovery: {
      title: '\u6062\u590d\u672a\u4fdd\u5b58\u7684\u7b14\u8bb0\uff1f',
      message: 'NeoPad \u53d1\u73b0 {fileName} \u6709\u4e00\u6b21\u672a\u5b8c\u6210\u7684\u4fdd\u5b58\u3002\u8981\u6062\u590d\u5df2\u4fdd\u7559\u7684\u5185\u5bb9\u5417\uff1f',
      restore: '\u6062\u590d',
      restored: '\u5df2\u6062\u590d\u672a\u4fdd\u5b58\u5185\u5bb9',
    },
    status: {
      editMode: '\u7f16\u8f91\u6a21\u5f0f',
      hybridMode: '\u6df7\u5408\u6a21\u5f0f',
      previewMode: '\u9884\u89c8\u6a21\u5f0f',
      saved: '\u5df2\u4fdd\u5b58',
      saving: '\u4fdd\u5b58\u4e2d',
      failed: '\u5931\u8d25',
      markdown: 'Markdown',
      clipboard: '\u526a\u8d34\u677f',
      clipboardSaved: '\u526a\u8d34\u677f\u5df2\u4fdd\u5b58',
      captureSaved: '\u7f51\u9875\u6458\u5f55\u5df2\u4fdd\u5b58',
      loadedFromFile: '\u5df2\u4ece\u6587\u4ef6\u8f7d\u5165',
      savedAsFile: '\u5df2\u53e6\u5b58\u5230\u6587\u4ef6',
      exported: '\u5df2\u5168\u90e8\u5bfc\u51fa',
      exportingNote: '\u6b63\u5728\u5bfc\u51fa\u7b14\u8bb0...',
      exportedPng: '\u5df2\u5bfc\u51fa PNG',
      copiedPng: '\u5df2\u5c06 PNG \u590d\u5236\u5230\u526a\u8d34\u677f',
      exportedPdf: '\u5df2\u5bfc\u51fa PDF',
      exportTooLong: '\u7b14\u8bb0\u8fc7\u957f\uff0c\u65e0\u6cd5\u5b89\u5168\u5bfc\u51fa',
      exportFailed: '\u7b14\u8bb0\u5bfc\u51fa\u5931\u8d25',
      workspaceOpened: '\u5df2\u6253\u5f00 NeoPad \u6570\u636e\u6587\u4ef6\u5939',
      notePathCopied: '\u5df2\u590d\u5236\u5f53\u524d\u9875\u9762\u6587\u4ef6\u5730\u5740',
      trashOpened: '\u5df2\u6253\u5f00\u56de\u6536\u7ad9',
      noteFileMissing: '\u7b14\u8bb0\u6587\u4ef6\u4e0d\u5b58\u5728',
      fontUpdated: '\u5df2\u66f4\u65b0\u5b57\u4f53',
      backgroundUpdated: '\u5df2\u66f4\u65b0\u80cc\u666f\u8272',
      wordWrapOn: '\u5df2\u5f00\u542f\u81ea\u52a8\u6362\u884c',
      wordWrapOff: '\u5df2\u5173\u95ed\u81ea\u52a8\u6362\u884c',
      inserted: '\u5df2\u63d2\u5165',
      textProcessed: '\u5df2\u5904\u7406\u6587\u672c',
      opacityUpdated: '\u5df2\u66f4\u65b0\u7a97\u53e3\u900f\u660e\u5ea6',
      unsupportedHash: '\u5f53\u524d\u73af\u5883\u4e0d\u652f\u6301\u8be5 Hash \u7b97\u6cd5',
      expressionCalculated: '\u5df2\u8ba1\u7b97\u8868\u8fbe\u5f0f',
      expressionNotFound: '\u672a\u627e\u5230\u53ef\u8ba1\u7b97\u8868\u8fbe\u5f0f',
      search: '\u641c\u7d22',
      settings: '\u8bbe\u7f6e',
      alwaysOnTop: '\u7a97\u53e3\u7f6e\u9876',
      pinned: '\u5df2\u7f6e\u9876',
      unpinned: '\u5df2\u53d6\u6d88\u7f6e\u9876',
      agentCliPathCopied: '\u5df2\u590d\u5236 CLI \u8def\u5f84',
      aiRenamed: '\u5df2\u91cd\u547d\u540d\u4e3a\u201c{title}\u201d',
      openNotionPage: '打开 Notion 页面',
      chars: '\u5b57\u7b26',
      switchToLight: '\u5207\u6362\u81f3\u65e5\u95f4\u6a21\u5f0f',
      switchToDark: '\u5207\u6362\u81f3\u591c\u95f4\u6a21\u5f0f',
    },
  },
}
