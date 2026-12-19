/**
 * API service for OSARAGI PREM.
 * Talks to the Satria Developer API. All network calls are isolated here.
 *
 * Documented endpoints (from https://satriam.satriadeveloperz.workers.dev/docs):
 *  - POST /api/satriam/send-link    { email }
 *  - POST /api/satriam/verify-link  { email, magicLink }
 */

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://satriam.satriadeveloperz.workers.dev'
).replace(/\/+$/, '')

const DEFAULT_TIMEOUT_MS = 30000

export class ApiError extends Error {
  constructor(message, { status = null, code = null, details = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

async function requestJson(path, { method = 'GET', body, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    })
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new ApiError('The request took too long. Please check your connection and try again.', {
        code: 'TIMEOUT',
      })
    }
    // Network / CORS / DNS errors surface as TypeError in browsers
    throw new ApiError('Unable to reach the activation service. Please check your connection and try again.', {
      code: 'NETWORK_ERROR',
    })
  } finally {
    clearTimeout(timeoutId)
  }

  const contentType = response.headers.get('content-type') || ''
  let data = null

  if (contentType.includes('application/json')) {
    try {
      data = await response.json()
    } catch {
      throw new ApiError('The service returned an unreadable response. Please try again.', {
        status: response.status,
        code: 'INVALID_JSON',
      })
    }
  } else {
    // Try to parse as JSON anyway (some workers omit content-type), otherwise capture text
    const text = await response.text().catch(() => '')
    if (text) {
      try {
        data = JSON.parse(text)
      } catch {
        // Non-JSON response (e.g. HTML error page)
        data = { message: text.slice(0, 200) }
      }
    }
  }

  if (!response.ok) {
    const serverMessage =
      (isPlainObject(data) && (data.message || data.error || data.msg)) || null
    throw new ApiError(
      normalizeServerMessage(serverMessage, response.status),
      { status: response.status, code: 'HTTP_ERROR', details: isPlainObject(data) ? data : null }
    )
  }

  if (!isPlainObject(data)) {
    throw new ApiError('The service returned an unexpected response. Please try again.', {
      status: response.status,
      code: 'INVALID_RESPONSE',
    })
  }

  return data
}

function normalizeServerMessage(message, status) {
  if (typeof message === 'string' && message.trim()) {
    // Return server message but cap length to keep UI tidy
    const trimmed = message.trim()
    return trimmed.length > 220 ? trimmed.slice(0, 217) + '...' : trimmed
  }
  if (status === 400) return 'The request was invalid. Please check your details and try again.'
  if (status === 404) return 'The activation service could not be found. Please try again later.'
  if (status === 429) return 'Too many requests. Please wait a moment and try again.'
  if (status >= 500) return 'The activation service is having trouble right now. Please try again shortly.'
  return 'Something went wrong. Please try again.'
}

function isValidEmail(email) {
  // Pragmatic email check (not over-strict)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validateEmail(email) {
  const value = String(email || '').trim().toLowerCase()
  if (!value) return { ok: false, value, error: 'Email address is required.' }
  if (!isValidEmail(value)) return { ok: false, value, error: 'Please enter a valid email address.' }
  return { ok: true, value, error: null }
}

export function validateMagicLink(link) {
  const value = String(link || '').trim()
  if (!value) return { ok: false, value, error: 'Magic link is required.' }
  // The docs show a Firebase action URL; accept http(s) URLs to be safe but strict enough.
  let url
  try {
    url = new URL(value)
  } catch {
    return { ok: false, value, error: 'The magic link format looks invalid. Please paste the full link from your email.' }
  }
  if (!['http:', 'https:'].includes(url.protocol)) {
    return { ok: false, value, error: 'The magic link must be a valid URL.' }
  }
  return { ok: true, value, error: null }
}

/**
 * Stage 1: Send magic link to the user's email.
 * @param {string} email
 * @returns {Promise<{success: boolean, email: string, message: string, raw: object}>}
 */
export async function sendMagicLink(email) {
  const { ok, value, error } = validateEmail(email)
  if (!ok) throw new ApiError(error, { code: 'VALIDATION' })

  const data = await requestJson('/api/satriam/send-link', {
    method: 'POST',
    body: { email: value },
  })

  if (data.success !== true) {
    throw new ApiError(
      normalizeServerMessage(data.message || data.error, 200),
      { code: 'API_ERROR', details: data }
    )
  }

  return {
    success: true,
    email: typeof data.email === 'string' ? data.email : value,
    message:
      typeof data.message === 'string' && data.message.trim()
        ? data.message
        : 'Magic link sent. Please check your inbox and spam folder.',
    raw: data,
  }
}

/**
 * Stage 2: Verify magic link and activate premium.
 * @param {{email: string, magicLink: string}} params
 * @returns {Promise<object>} normalized activation result
 */
export async function verifyMagicLink({ email, magicLink }) {
  const emailCheck = validateEmail(email)
  if (!emailCheck.ok) throw new ApiError(emailCheck.error, { code: 'VALIDATION' })

  const linkCheck = validateMagicLink(magicLink)
  if (!linkCheck.ok) throw new ApiError(linkCheck.error, { code: 'VALIDATION' })

  const data = await requestJson('/api/satriam/verify-link', {
    method: 'POST',
    body: { email: emailCheck.value, magicLink: linkCheck.value },
  })

  // The docs show success + premium flags. We must check both.
  const success = data.success === true
  const premium = data.premium === true

  return {
    success,
    premium,
    message:
      typeof data.message === 'string' && data.message.trim()
        ? data.message
        : success
          ? 'Verification completed.'
          : 'Verification could not be completed.',
    email: typeof data.email === 'string' ? data.email : emailCheck.value,
    uid: typeof data.uid === 'string' ? data.uid : null,
    membershipStatus: typeof data.membershipStatus === 'string' ? data.membershipStatus : null,
    planName: typeof data.planName === 'string' ? data.planName : null,
    orderId: typeof data.orderId === 'string' ? data.orderId : null,
    validUntil: typeof data.validUntil === 'string' ? data.validUntil : null,
    features: Array.isArray(data.features) ? data.features : [],
    // NOTE: idToken is intentionally NOT exposed to the UI layer to avoid leaking it.
    hasIdToken: typeof data.idToken === 'string' && data.idToken.length > 0,
    raw: data,
  }
}

/**
 * Small helper for UI to display friendly error messages.
 */
export function getErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  if (err instanceof ApiError) return err.message
  if (err && typeof err.message === 'string' && err.message.trim()) return err.message
  return fallback
}
