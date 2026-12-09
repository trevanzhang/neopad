<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import type { AppMessages } from '../lib/i18n'
import type { NotionConfigInfo, NotionTestResult } from '../types/notion'

const props = defineProps<{
  config: NotionConfigInfo
  parentError: string | null
  parentFeedback: string | null
  tokenError: string | null
  tokenFeedback: string | null
  testError: string | null
  testing: boolean
  testResult: NotionTestResult | null
  saveParentPage: (target: string) => Promise<boolean>
  clearParentPage: () => Promise<boolean>
  saveToken: (token: string) => Promise<boolean>
  clearToken: () => Promise<boolean>
  testConnection: (hasUnsavedChanges: boolean) => Promise<boolean>
  messages: AppMessages['notion']
}>()

const emit = defineEmits<{
  invalidateTest: []
}>()

const parentDraft = ref(props.config.parentPageId)
const tokenDraft = ref('')
const savingParent = ref(false)
const savingToken = ref(false)

watch(
  () => props.config.parentPageId,
  (nextId, prevId) => {
    if (parentDraft.value === prevId || !parentDraft.value.trim()) {
      parentDraft.value = nextId
    }
  },
)

onBeforeUnmount(() => {
  tokenDraft.value = ''
})

const parentDirty = computed(() => parentDraft.value.trim() !== props.config.parentPageId.trim())
const tokenDirty = computed(() => tokenDraft.value.trim().length > 0)
const hasUnsavedChanges = computed(() => parentDirty.value || tokenDirty.value)

const tokenStatusText = computed(() => {
  if (props.config.tokenStatus === 'configured') return props.messages.tokenConfigured
  if (props.config.tokenStatus === 'unavailable') {
    return props.config.tokenStorageError
      ? `${props.messages.tokenUnavailable}: ${props.config.tokenStorageError}`
      : props.messages.tokenUnavailable
  }
  return props.messages.tokenNotConfigured
})

const testSuccessText = computed(() => {
  if (!props.testResult) return ''
  return props.testResult.parentPageTitle.trim()
    ? props.messages.testReadableWithTitle.replace('{title}', props.testResult.parentPageTitle.trim())
    : props.messages.testReadableUntitled
})

function onParentInput(event: Event) {
  parentDraft.value = (event.target as HTMLInputElement).value
  emit('invalidateTest')
}

function onTokenInput(event: Event) {
  tokenDraft.value = (event.target as HTMLInputElement).value
  emit('invalidateTest')
}

async function handleSaveParent() {
  if (savingParent.value) return
  savingParent.value = true
  try {
    const ok = await props.saveParentPage(parentDraft.value)
    if (ok) {
      parentDraft.value = props.config.parentPageId
    }
  } finally {
    savingParent.value = false
  }
}

async function handleClearParent() {
  if (savingParent.value) return
  savingParent.value = true
  try {
    const ok = await props.clearParentPage()
    if (ok) {
      parentDraft.value = ''
    }
  } finally {
    savingParent.value = false
  }
}

async function handleSaveToken() {
  const token = tokenDraft.value.trim()
  if (!token || savingToken.value) return
  savingToken.value = true
  try {
    const ok = await props.saveToken(token)
    if (ok) {
      tokenDraft.value = ''
    }
  } finally {
    savingToken.value = false
  }
}

async function handleClearToken() {
  if (savingToken.value) return
  savingToken.value = true
  try {
    await props.clearToken()
  } finally {
    savingToken.value = false
  }
}

async function handleTestConnection() {
  await props.testConnection(hasUnsavedChanges.value)
}
</script>

<template>
  <fieldset class="settings-fieldset ai-settings-section">
    <legend>{{ messages.sectionTitle }}</legend>
    <p class="settings-description">{{ messages.description }}</p>
    <div class="notion-guide">
      <strong>{{ messages.setupTitle }}</strong>
      <p>{{ messages.setupStep1 }}</p>
      <p>{{ messages.setupStep2 }}</p>
      <p>{{ messages.setupStep3 }}</p>
    </div>
    <p class="settings-description notion-limit-note">{{ messages.localImageNotice }}</p>
  </fieldset>

  <fieldset class="settings-fieldset ai-settings-section">
    <div class="ai-settings-field">
      <span>{{ messages.parentPageLabel }}</span>
      <div class="ai-secret-row">
        <input
          type="text"
          spellcheck="false"
          autocomplete="off"
          :value="parentDraft"
          :placeholder="messages.parentPagePlaceholder"
          @input="onParentInput"
          @keydown.enter.prevent="handleSaveParent"
        />
        <button
          type="button"
          :disabled="savingParent || !parentDraft.trim()"
          @click="handleSaveParent"
        >
          {{ messages.saveParentPage }}
        </button>
        <button
          type="button"
          :disabled="savingParent || !config.parentPageId"
          @click="handleClearParent"
        >
          {{ messages.clearParentPage }}
        </button>
      </div>
      <small>{{ messages.parentPageHint }}</small>
      <small :data-configured="config.parentPageId ? 'true' : 'false'">
        {{ config.parentPageId
          ? messages.parentPageConfigured.replace('{id}', config.parentPageId)
          : messages.parentPageNotConfigured }}
      </small>
      <small v-if="config.parentPageId && config.parentPageTitle">
        {{ messages.parentPageCachedTitle.replace('{title}', config.parentPageTitle) }}
      </small>
      <p v-if="parentFeedback" class="notion-feedback-success">{{ parentFeedback }}</p>
      <p v-if="parentError" class="settings-error">{{ parentError }}</p>
    </div>

    <div class="ai-settings-field">
      <span>{{ messages.tokenLabel }}</span>
      <div class="ai-secret-row">
        <input
          type="password"
          autocomplete="off"
          spellcheck="false"
          :value="tokenDraft"
          :placeholder="messages.tokenPlaceholder"
          @input="onTokenInput"
          @keydown.enter.prevent="handleSaveToken"
        />
        <button
          type="button"
          :disabled="savingToken || !tokenDraft.trim()"
          @click="handleSaveToken"
        >
          {{ messages.saveToken }}
        </button>
        <button
          type="button"
          :disabled="savingToken || !config.tokenConfigured"
          @click="handleClearToken"
        >
          {{ messages.clearToken }}
        </button>
      </div>
      <small
        :data-configured="config.tokenStatus === 'configured' ? 'true' : 'false'"
        :class="{ 'notion-status-unavailable': config.tokenStatus === 'unavailable' }"
      >
        {{ tokenStatusText }}
      </small>
      <p v-if="tokenFeedback" class="notion-feedback-success">{{ tokenFeedback }}</p>
      <p v-if="tokenError" class="settings-error">{{ tokenError }}</p>
    </div>
  </fieldset>

  <fieldset class="settings-fieldset ai-settings-section">
    <div class="ai-test-row">
      <button type="button" :disabled="testing" @click="handleTestConnection">
        {{ testing ? messages.testingConnection : messages.testConnection }}
      </button>
      <strong v-if="testResult" class="ai-test-success">{{ testSuccessText }}</strong>
    </div>
    <p v-if="testError" class="settings-error">{{ testError }}</p>
    <p class="settings-description ai-privacy-note">{{ messages.privacyNote }}</p>
  </fieldset>
</template>
