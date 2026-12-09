import type { AppMessages } from './i18n'
import type { NotionCommandError, NotionErrorCode } from '../types/notion'

const KNOWN_CODES: ReadonlySet<string> = new Set<NotionErrorCode>([
  'invalidParentPage',
  'customDomainUrl',
  'notConfigured',
  'keyringUnavailable',
  'emptyToken',
  'emptyNote',
  'payloadTooLarge',
  'connectionFailed',
  'unauthorized',
  'targetInaccessible',
  'notAPage',
  'invalidContent',
  'rateLimited',
  'serverError',
  'outcomeUnknown',
  'configIo',
])

export function parseNotionError(error: unknown): NotionCommandError | null {
  if (!error || typeof error !== 'object') return null
  const candidate = error as Partial<NotionCommandError>
  if (typeof candidate.code !== 'string' || !KNOWN_CODES.has(candidate.code)) return null
  return {
    code: candidate.code as NotionErrorCode,
    message: typeof candidate.message === 'string' ? candidate.message : '',
    status: typeof candidate.status === 'number' ? candidate.status : undefined,
    notionCode: typeof candidate.notionCode === 'string' ? candidate.notionCode : undefined,
    requestId: typeof candidate.requestId === 'string' ? candidate.requestId : undefined,
    retryAfterSeconds: typeof candidate.retryAfterSeconds === 'number'
      ? candidate.retryAfterSeconds
      : undefined,
  }
}

export function formatNotionError(error: unknown, text: AppMessages['notion']): string {
  const parsed = parseNotionError(error)
  if (!parsed) {
    if (typeof error === 'string' && error.trim()) return error
    if (error instanceof Error && error.message.trim()) return error.message
    return text.errServerError
  }

  switch (parsed.code) {
    case 'invalidParentPage':
      return text.errInvalidParentPage
    case 'customDomainUrl':
      return text.errCustomDomainUrl
    case 'notConfigured':
      return text.errNotConfigured
    case 'keyringUnavailable':
      return text.errKeyringUnavailable
    case 'emptyToken':
      return text.errEmptyToken
    case 'emptyNote':
      return text.errEmptyNote
    case 'payloadTooLarge':
      return text.errPayloadTooLarge
    case 'connectionFailed':
      return text.errConnectionFailed
    case 'unauthorized':
      return text.errUnauthorized
    case 'targetInaccessible':
      return text.errTargetInaccessible
    case 'notAPage':
      return text.errNotAPage
    case 'invalidContent':
      return parsed.message && !parsed.message.startsWith('Notion rejected')
        ? `${text.errInvalidContent} (${parsed.message})`
        : text.errInvalidContent
    case 'rateLimited':
      return typeof parsed.retryAfterSeconds === 'number'
        ? text.errRateLimitedWithRetry.replace('{seconds}', String(parsed.retryAfterSeconds))
        : text.errRateLimited
    case 'serverError':
      return text.errServerError
    case 'outcomeUnknown':
      return text.errOutcomeUnknown
    case 'configIo':
      return text.errConfigIo
  }
}
