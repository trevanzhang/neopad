import { nextTick, ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { messages } from '../lib/i18n'
import {
  clearNotionParentPage,
  clearNotionToken,
  getNotionConfig,
  openExternalUrl,
  readExternalMarkdown,
  readNote,
  saveNotionParentPage,
  saveNotionToken,
  sendNoteToNotion,
  testNotionConnection,
} from '../lib/invoke'
import { isTauriRuntime } from '../lib/runtime'
import type { NoteTab } from '../types/note'
import { useNotionExport } from './useNotionExport'

vi.mock('../lib/invoke', () => ({
  clearNotionParentPage: vi.fn(),
  clearNotionToken: vi.fn(),
  getNotionConfig: vi.fn(),
  openExternalUrl: vi.fn(),
  readExternalMarkdown: vi.fn(),
  readNote: vi.fn(),
  saveNotionParentPage: vi.fn(),
  saveNotionToken: vi.fn(),
  sendNoteToNotion: vi.fn(),
  testNotionConnection: vi.fn(),
}))
vi.mock('../lib/runtime', () => ({ isTauriRuntime: vi.fn(() => true) }))

const tabA: NoteTab = {
  id: 'note-a',
  title: '债市晨会',
  fileName: 'note-a.md',
  createdAt: 1,
  updatedAt: 1,
  pinned: false,
  deleted: false,
  archived: false,
  open: true,
  systemTitle: false,
}

const projectTabB: NoteTab = {
  id: 'project-b',
  title: '项目复盘',
  fileName: 'review.md',
  projectRelativePath: 'Work/review.md',
  createdAt: 2,
  updatedAt: 2,
  pinned: false,
  deleted: false,
  archived: false,
  open: true,
  systemTitle: false,
}

const externalTabC: NoteTab = {
  id: 'external:C:/docs/spec.md',
  title: 'spec',
  fileName: 'spec.md',
  createdAt: 3,
  updatedAt: 3,
  pinned: false,
  deleted: false,
  archived: false,
  open: true,
  systemTitle: false,
  kind: 'external',
  external: true,
  externalPath: 'C:/docs/spec.md',
  externalRevision: 'rev-1',
}

function createDeferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

function createHarness(options: { configured?: boolean; language?: 'en' | 'zh' } = {}) {
  const tabs = ref<NoteTab[]>([tabA, projectTabB, externalTabC])
  const activeTabId = ref(tabA.id)
  const content = ref('# 正文标题\n\n原始正文内容')
  const isLoadingNote = ref(false)
  const statusMessage = ref('Markdown')
  const forceSave = vi.fn(async () => true)
  const openNotionSettings = vi.fn()
  const lang = options.language ?? 'en'

  const notion = useNotionExport({
    tabs,
    activeTabId,
    content,
    isLoadingNote,
    statusMessage,
    forceSave,
    resolveTabTitle: (tab) => tab.title,
    openNotionSettings,
    text: () => messages[lang].notion,
  })

  if (options.configured !== false) {
    notion.notionConfig.value = {
      parentPageId: '12345678-1234-4234-8234-123456789abc',
      parentPageTitle: 'Test Parent',
      tokenConfigured: true,
      tokenStatus: 'configured',
      tokenStorageError: null,
    }
  }

  return {
    notion,
    tabs,
    activeTabId,
    content,
    isLoadingNote,
    statusMessage,
    forceSave,
    openNotionSettings,
  }
}

describe('useNotionExport', () => {
  beforeEach(() => {
    vi.mocked(isTauriRuntime).mockReturnValue(true)
    vi.mocked(getNotionConfig).mockReset()
    vi.mocked(saveNotionParentPage).mockReset()
    vi.mocked(clearNotionParentPage).mockReset()
    vi.mocked(saveNotionToken).mockReset()
    vi.mocked(clearNotionToken).mockReset()
    vi.mocked(testNotionConnection).mockReset()
    vi.mocked(sendNoteToNotion).mockReset()
    vi.mocked(openExternalUrl).mockReset()
    vi.mocked(readNote).mockReset()
    vi.mocked(readExternalMarkdown).mockReset()
  })

  it('captures A content before awaiting save and never sends B body with A title when switching tabs during save', async () => {
    const { notion, activeTabId, content, forceSave } = createHarness()
    const saveDeferred = createDeferred<boolean>()
    forceSave.mockReturnValueOnce(saveDeferred.promise)
    vi.mocked(sendNoteToNotion).mockResolvedValueOnce({
      pageId: 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      url: 'https://www.notion.so/aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee',
    })

    content.value = '# 刚刚编辑的 A 正文'
    const pending = notion.sendTabToNotion(tabA.id)

    await nextTick()
    expect(forceSave).toHaveBeenCalledOnce()

    // User switches to tab B while forceSave is still in flight.
    activeTabId.value = projectTabB.id
    content.value = '# B 的正文，绝不能被发送'
    saveDeferred.resolve(true)

    expect(await pending).toBe(true)
    expect(sendNoteToNotion).toHaveBeenCalledTimes(1)
    expect(sendNoteToNotion).toHaveBeenCalledWith('债市晨会', '# 刚刚编辑的 A 正文')
    expect(notion.notionSendFeedback.value).toMatchObject({
      kind: 'succeeded',
      tabId: tabA.id,
      tabTitle: '债市晨会',
    })
  })

  it('cancels cleanly when active tab switches before save begins', async () => {
    const { notion, activeTabId, content, forceSave } = createHarness()

    const pending = notion.sendTabToNotion(tabA.id)
    activeTabId.value = projectTabB.id
    content.value = '# B body'

    expect(await pending).toBe(false)
    expect(forceSave).not.toHaveBeenCalled()
    expect(sendNoteToNotion).not.toHaveBeenCalled()
    expect(notion.notionSendFeedback.value.kind).toBe('failed')
  })

  it('preserves the concrete local save error and sends zero POSTs when forceSave fails', async () => {
    const { notion, statusMessage, forceSave } = createHarness()
    forceSave.mockImplementationOnce(async () => {
      statusMessage.value = 'Note was modified externally; save conflict'
      return false
    })

    expect(await notion.sendTabToNotion(tabA.id)).toBe(false)
    expect(sendNoteToNotion).not.toHaveBeenCalled()
    expect(statusMessage.value).toBe('Note was modified externally; save conflict')
    expect(notion.notionSendFeedback.value).toEqual({
      kind: 'failed',
      tabId: tabA.id,
      tabTitle: '债市晨会',
      message: 'Note was modified externally; save conflict',
    })
  })

  it('reads inactive project notes and approved external files directly without falling back to active editor content', async () => {
    const { notion, forceSave } = createHarness()
    vi.mocked(readNote).mockResolvedValueOnce({
      id: projectTabB.id,
      title: projectTabB.title,
      fileName: projectTabB.fileName,
      content: '## 项目 B 正文',
      updatedAt: 10,
    })
    vi.mocked(sendNoteToNotion).mockResolvedValueOnce({
      pageId: '11111111-2222-4333-8444-555555555555',
      url: 'https://www.notion.so/11111111222243338444555555555555',
    })

    expect(await notion.sendTabToNotion(projectTabB.id)).toBe(true)
    expect(forceSave).not.toHaveBeenCalled()
    expect(readNote).toHaveBeenCalledWith(projectTabB.id)
    expect(sendNoteToNotion).toHaveBeenCalledWith('项目复盘', '## 项目 B 正文')

    // Approved external Markdown file
    vi.mocked(readExternalMarkdown).mockResolvedValueOnce({
      path: externalTabC.externalPath!,
      title: externalTabC.title,
      fileName: externalTabC.fileName,
      content: '## External C body',
      updatedAt: 11,
      revision: 'rev-2',
    })
    vi.mocked(sendNoteToNotion).mockResolvedValueOnce({
      pageId: '22222222-3333-4444-8555-666666666666',
      url: 'https://www.notion.so/22222222333344448555666666666666',
    })

    expect(await notion.sendTabToNotion(externalTabC.id)).toBe(true)
    expect(readExternalMarkdown).toHaveBeenCalledWith('C:/docs/spec.md')
    expect(sendNoteToNotion).toHaveBeenCalledWith('spec', '## External C body')

    // Inactive read failure must stop without sending active editor content
    vi.mocked(readNote).mockRejectedValueOnce(new Error('disk read error'))
    expect(await notion.sendTabToNotion(projectTabB.id)).toBe(false)
    expect(sendNoteToNotion).toHaveBeenCalledTimes(2)
  })

  it('enforces single-flight across concurrent triggers and allows a second page after completion', async () => {
    const { notion } = createHarness()
    const firstPost = createDeferred<{ pageId: string; url: string }>()
    vi.mocked(sendNoteToNotion)
      .mockReturnValueOnce(firstPost.promise)
      .mockResolvedValueOnce({
        pageId: '33333333-4444-4555-8666-777777777777',
        url: 'https://www.notion.so/33333333444445558666777777777777',
      })

    const run1 = notion.sendTabToNotion(tabA.id)
    const run2 = notion.sendTabToNotion(tabA.id)
    const run3 = notion.sendTabToNotion(projectTabB.id)

    expect(await run2).toBe(false)
    expect(await run3).toBe(false)

    await nextTick()
    await nextTick()
    expect(sendNoteToNotion).toHaveBeenCalledTimes(1)

    firstPost.resolve({
      pageId: '11111111-2222-4333-8444-555555555555',
      url: 'https://www.notion.so/11111111222243338444555555555555',
    })
    expect(await run1).toBe(true)

    // After release, intentional second trigger creates a second page.
    expect(await notion.sendTabToNotion(tabA.id)).toBe(true)
    expect(sendNoteToNotion).toHaveBeenCalledTimes(2)
  })

  it('blocks sending when unconfigured, loading, blank, or in browser preview', async () => {
    const { notion, isLoadingNote, content, openNotionSettings } = createHarness({ configured: false })

    // Unconfigured -> opens Notion settings
    expect(await notion.sendTabToNotion(tabA.id)).toBe(false)
    expect(openNotionSettings).toHaveBeenCalledOnce()
    expect(sendNoteToNotion).not.toHaveBeenCalled()

    // Keyring unavailable -> distinct error & opens settings
    notion.notionConfig.value = {
      parentPageId: '12345678-1234-4234-8234-123456789abc',
      parentPageTitle: '',
      tokenConfigured: false,
      tokenStatus: 'unavailable',
      tokenStorageError: 'keyring locked',
    }
    expect(await notion.sendTabToNotion(tabA.id)).toBe(false)
    expect(openNotionSettings).toHaveBeenCalledTimes(2)
    expect(notion.notionSendFeedback.value.kind).toBe('failed')
    if (notion.notionSendFeedback.value.kind === 'failed') {
      expect(notion.notionSendFeedback.value.message).toContain('credential store')
    }

    // Configure cleanly
    notion.notionConfig.value = {
      parentPageId: '12345678-1234-4234-8234-123456789abc',
      parentPageTitle: 'Parent',
      tokenConfigured: true,
      tokenStatus: 'configured',
      tokenStorageError: null,
    }

    // Note loading
    isLoadingNote.value = true
    expect(await notion.sendTabToNotion(tabA.id)).toBe(false)
    expect(sendNoteToNotion).not.toHaveBeenCalled()
    isLoadingNote.value = false

    // Blank content
    content.value = '   \n\t '
    expect(await notion.sendTabToNotion(tabA.id)).toBe(false)
    expect(sendNoteToNotion).not.toHaveBeenCalled()
    if (notion.notionSendFeedback.value.kind === 'failed') {
      expect(notion.notionSendFeedback.value.message).toContain('blank')
    }

    // Browser preview never shows fake success
    content.value = '# Valid'
    vi.mocked(isTauriRuntime).mockReturnValue(false)
    expect(await notion.sendTabToNotion(tabA.id)).toBe(false)
    expect(notion.notionSendFeedback.value.kind).toBe('failed')
    expect(sendNoteToNotion).not.toHaveBeenCalled()
  })

  it('distinguishes 429 rate limit, outcomeUnknown, and preserves created result if opening browser fails', async () => {
    const { notion } = createHarness()

    vi.mocked(sendNoteToNotion).mockRejectedValueOnce({
      code: 'rateLimited',
      message: 'Rate limited',
      status: 429,
      retryAfterSeconds: 12,
    })
    expect(await notion.sendTabToNotion(tabA.id)).toBe(false)
    expect(notion.notionSendFeedback.value).toMatchObject({
      kind: 'failed',
      outcomeUnknown: false,
    })
    if (notion.notionSendFeedback.value.kind === 'failed') {
      expect(notion.notionSendFeedback.value.message).toContain('12s')
    }

    vi.mocked(sendNoteToNotion).mockRejectedValueOnce({
      code: 'outcomeUnknown',
      message: 'Timeout',
    })
    expect(await notion.sendTabToNotion(tabA.id)).toBe(false)
    expect(notion.notionSendFeedback.value).toMatchObject({
      kind: 'failed',
      outcomeUnknown: true,
    })
    if (notion.notionSendFeedback.value.kind === 'failed') {
      expect(notion.notionSendFeedback.value.message).toContain('may have been created')
    }

    // Success followed by openExternalUrl failure must keep created page & URL
    vi.mocked(sendNoteToNotion).mockResolvedValueOnce({
      pageId: '44444444-5555-4666-8777-888888888888',
      url: 'https://www.notion.so/44444444555546668777888888888888',
    })
    expect(await notion.sendTabToNotion(tabA.id)).toBe(true)
    vi.mocked(openExternalUrl).mockRejectedValueOnce(new Error('no browser'))

    expect(await notion.openLastNotionPage()).toBe(false)
    expect(notion.notionSendFeedback.value).toEqual({
      kind: 'succeeded',
      tabId: tabA.id,
      tabTitle: '债市晨会',
      pageId: '44444444-5555-4666-8777-888888888888',
      url: 'https://www.notion.so/44444444555546668777888888888888',
      openError: messages.en.notion.openUrlFailed,
    })
  })

  it('requires saving pending form edits before testing and invalidates test result when target or token changes', async () => {
    const { notion } = createHarness()

    expect(await notion.checkNotionConnection(true)).toBe(false)
    expect(testNotionConnection).not.toHaveBeenCalled()
    expect(notion.notionTestError.value).toContain('Save your pending')

    vi.mocked(testNotionConnection).mockResolvedValueOnce({
      parentPageId: '12345678-1234-4234-8234-123456789abc',
      parentPageTitle: 'Inbox Parent',
    })
    expect(await notion.checkNotionConnection(false)).toBe(true)
    expect(notion.notionTestResult.value?.parentPageTitle).toBe('Inbox Parent')

    // Saving a new parent page invalidates prior test result
    vi.mocked(saveNotionParentPage).mockResolvedValueOnce({
      parentPageId: 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      parentPageTitle: '',
      tokenConfigured: true,
      tokenStatus: 'configured',
      tokenStorageError: null,
    })
    expect(await notion.saveParentPage('aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee')).toBe(true)
    expect(notion.notionTestResult.value).toBeNull()

    // Token save failure keeps keyring error without erasing parent feedback
    vi.mocked(saveNotionToken).mockRejectedValueOnce({
      code: 'keyringUnavailable',
      message: 'locked',
    })
    expect(await notion.storeNotionToken('ntn_fake_secret')).toBe(false)
    expect(notion.notionTokenError.value).toContain('credential store')
    expect(notion.notionParentFeedback.value).toBe(messages.en.notion.parentPageSaved)
  })
})
