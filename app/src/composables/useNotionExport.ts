import { computed, nextTick, ref, type Ref } from 'vue'
import type { AppMessages } from '../lib/i18n'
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
import { isExternalTab } from '../lib/document-tab'
import { formatNotionError, parseNotionError } from '../lib/notion-error'
import { isTauriRuntime } from '../lib/runtime'
import type { NoteTab } from '../types/note'
import type {
  NotionConfigInfo,
  NotionSendFeedback,
  NotionTestResult,
} from '../types/notion'

interface NotionExportOptions {
  tabs: Ref<NoteTab[]>
  activeTabId: Ref<string>
  content: Ref<string>
  isLoadingNote: Ref<boolean>
  statusMessage: Ref<string>
  forceSave: () => Promise<boolean>
  resolveTabTitle: (tab: NoteTab) => string
  openNotionSettings: () => void
  text: () => AppMessages['notion']
}

const emptyConfig = (): NotionConfigInfo => ({
  parentPageId: '',
  parentPageTitle: '',
  tokenConfigured: false,
  tokenStatus: 'notConfigured',
  tokenStorageError: null,
})

export function useNotionExport(options: NotionExportOptions) {
  const notionConfig = ref<NotionConfigInfo>(emptyConfig())
  const notionParentError = ref<string | null>(null)
  const notionParentFeedback = ref<string | null>(null)
  const notionTokenError = ref<string | null>(null)
  const notionTokenFeedback = ref<string | null>(null)
  const notionTestError = ref<string | null>(null)
  const notionTesting = ref(false)
  const notionTestResult = ref<NotionTestResult | null>(null)
  const sendingToNotion = ref(false)
  const notionSendFeedback = ref<NotionSendFeedback>({ kind: 'idle' })

  const notionConfigured = computed(() => Boolean(
    notionConfig.value.parentPageId.trim()
      && notionConfig.value.tokenConfigured
      && notionConfig.value.tokenStatus === 'configured',
  ))

  function invalidateTestResult() {
    notionTestResult.value = null
    notionTestError.value = null
  }

  async function loadNotionConfig() {
    if (!isTauriRuntime()) return
    try {
      notionConfig.value = await getNotionConfig()
    } catch (error) {
      notionParentError.value = formatNotionError(error, options.text())
    }
  }

  async function saveParentPage(target: string): Promise<boolean> {
    if (!isTauriRuntime()) {
      notionParentError.value = options.text().desktopOnly
      return false
    }
    notionParentFeedback.value = null
    try {
      notionConfig.value = await saveNotionParentPage(target)
      notionParentError.value = null
      notionParentFeedback.value = options.text().parentPageSaved
      invalidateTestResult()
      return true
    } catch (error) {
      notionParentError.value = formatNotionError(error, options.text())
      return false
    }
  }

  async function clearParentPage(): Promise<boolean> {
    if (!isTauriRuntime()) {
      notionParentError.value = options.text().desktopOnly
      return false
    }
    notionParentFeedback.value = null
    try {
      notionConfig.value = await clearNotionParentPage()
      notionParentError.value = null
      notionParentFeedback.value = options.text().parentPageCleared
      invalidateTestResult()
      return true
    } catch (error) {
      notionParentError.value = formatNotionError(error, options.text())
      return false
    }
  }

  async function storeNotionToken(token: string): Promise<boolean> {
    if (!isTauriRuntime()) {
      notionTokenError.value = options.text().desktopOnly
      return false
    }
    notionTokenFeedback.value = null
    try {
      notionConfig.value = await saveNotionToken(token)
      notionTokenError.value = null
      notionTokenFeedback.value = options.text().tokenSaved
      invalidateTestResult()
      return true
    } catch (error) {
      notionTokenError.value = formatNotionError(error, options.text())
      return false
    }
  }

  async function removeNotionToken(): Promise<boolean> {
    if (!isTauriRuntime()) {
      notionTokenError.value = options.text().desktopOnly
      return false
    }
    notionTokenFeedback.value = null
    try {
      notionConfig.value = await clearNotionToken()
      notionTokenError.value = null
      notionTokenFeedback.value = options.text().tokenCleared
      invalidateTestResult()
      return true
    } catch (error) {
      notionTokenError.value = formatNotionError(error, options.text())
      return false
    }
  }

  async function checkNotionConnection(hasUnsavedChanges = false): Promise<boolean> {
    if (!isTauriRuntime()) {
      notionTestError.value = options.text().desktopOnly
      return false
    }
    if (hasUnsavedChanges) {
      notionTestResult.value = null
      notionTestError.value = options.text().unsavedChangesBeforeTest
      return false
    }
    notionTesting.value = true
    notionTestResult.value = null
    notionTestError.value = null
    try {
      const result = await testNotionConnection()
      notionTestResult.value = result
      notionConfig.value = {
        ...notionConfig.value,
        parentPageId: result.parentPageId,
        parentPageTitle: result.parentPageTitle,
      }
      return true
    } catch (error) {
      notionTestError.value = formatNotionError(error, options.text())
      return false
    } finally {
      notionTesting.value = false
    }
  }

  async function sendTabToNotion(tabId: string): Promise<boolean> {
    if (sendingToNotion.value) return false

    const tab = options.tabs.value.find((item) => item.id === tabId)
    if (!tab) return false
    const capturedTabId = tab.id
    const capturedTitle = options.resolveTabTitle(tab).trim() || tab.title.trim() || 'Untitled'

    if (!isTauriRuntime()) {
      notionSendFeedback.value = {
        kind: 'failed',
        tabId: capturedTabId,
        tabTitle: capturedTitle,
        message: options.text().desktopOnly,
      }
      return false
    }

    if (notionConfig.value.tokenStatus === 'unavailable') {
      notionSendFeedback.value = {
        kind: 'failed',
        tabId: capturedTabId,
        tabTitle: capturedTitle,
        message: options.text().errKeyringUnavailable,
      }
      options.openNotionSettings()
      return false
    }

    if (!notionConfigured.value) {
      notionSendFeedback.value = {
        kind: 'failed',
        tabId: capturedTabId,
        tabTitle: capturedTitle,
        message: options.text().configureFirst,
      }
      options.openNotionSettings()
      return false
    }

    const isActiveAtTrigger = capturedTabId === options.activeTabId.value
    if (isActiveAtTrigger && options.isLoadingNote.value) {
      notionSendFeedback.value = {
        kind: 'failed',
        tabId: capturedTabId,
        tabTitle: capturedTitle,
        message: options.text().noteLoading,
      }
      return false
    }

    // Acquire single-flight lock synchronously and snapshot target identity and content.
    sendingToNotion.value = true
    const capturedExternalPath = isExternalTab(tab) ? tab.externalPath ?? null : null
    const capturedActiveContent = isActiveAtTrigger ? options.content.value : null
    notionSendFeedback.value = {
      kind: 'sending',
      tabId: capturedTabId,
      tabTitle: capturedTitle,
    }

    try {
      let markdown: string
      if (isActiveAtTrigger) {
        await nextTick()
        if (options.activeTabId.value !== capturedTabId || options.isLoadingNote.value) {
          notionSendFeedback.value = {
            kind: 'failed',
            tabId: capturedTabId,
            tabTitle: capturedTitle,
            message: options.text().documentChangedRetry,
          }
          return false
        }
        const statusBeforeSave = options.statusMessage.value
        const saved = await options.forceSave()
        if (!saved) {
          const localError = options.statusMessage.value !== statusBeforeSave
            && options.statusMessage.value.trim().length > 0
            ? options.statusMessage.value
            : options.text().localSaveFailed
          notionSendFeedback.value = {
            kind: 'failed',
            tabId: capturedTabId,
            tabTitle: capturedTitle,
            message: localError,
          }
          return false
        }
        markdown = capturedActiveContent ?? ''
      } else {
        try {
          if (capturedExternalPath) {
            markdown = (await readExternalMarkdown(capturedExternalPath)).content
          } else {
            markdown = (await readNote(capturedTabId)).content
          }
        } catch {
          notionSendFeedback.value = {
            kind: 'failed',
            tabId: capturedTabId,
            tabTitle: capturedTitle,
            message: options.text().readFailed,
          }
          return false
        }
      }

      if (!markdown.trim()) {
        notionSendFeedback.value = {
          kind: 'failed',
          tabId: capturedTabId,
          tabTitle: capturedTitle,
          message: options.text().errEmptyNote,
        }
        return false
      }

      const created = await sendNoteToNotion(capturedTitle, markdown)
      notionSendFeedback.value = {
        kind: 'succeeded',
        tabId: capturedTabId,
        tabTitle: capturedTitle,
        pageId: created.pageId,
        url: created.url,
        openError: null,
      }
      return true
    } catch (error) {
      const parsed = parseNotionError(error)
      notionSendFeedback.value = {
        kind: 'failed',
        tabId: capturedTabId,
        tabTitle: capturedTitle,
        message: formatNotionError(error, options.text()),
        outcomeUnknown: parsed?.code === 'outcomeUnknown',
      }
      return false
    } finally {
      sendingToNotion.value = false
    }
  }

  async function openLastNotionPage(): Promise<boolean> {
    const feedback = notionSendFeedback.value
    if (feedback.kind !== 'succeeded') return false
    try {
      await openExternalUrl(feedback.url)
      if (notionSendFeedback.value.kind === 'succeeded' && notionSendFeedback.value.pageId === feedback.pageId) {
        notionSendFeedback.value = { ...notionSendFeedback.value, openError: null }
      }
      return true
    } catch {
      if (notionSendFeedback.value.kind === 'succeeded' && notionSendFeedback.value.pageId === feedback.pageId) {
        notionSendFeedback.value = {
          ...notionSendFeedback.value,
          openError: options.text().openUrlFailed,
        }
      }
      return false
    }
  }

  return {
    notionConfig,
    notionConfigured,
    notionParentError,
    notionParentFeedback,
    notionTokenError,
    notionTokenFeedback,
    notionTestError,
    notionTesting,
    notionTestResult,
    sendingToNotion,
    notionSendFeedback,
    loadNotionConfig,
    saveParentPage,
    clearParentPage,
    storeNotionToken,
    removeNotionToken,
    invalidateTestResult,
    checkNotionConnection,
    sendTabToNotion,
    openLastNotionPage,
  }
}
