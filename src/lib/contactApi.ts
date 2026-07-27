/**
 * Contact form → SPFL backend → Brevo API
 *
 * Set VITE_API_BASE_URL in frontend/.env (see .env.example).
 * In local dev you can leave it empty and use the Vite proxy (/api → backend).
 */

export interface ContactPayload {
  name: string
  email: string
  phone?: string
  message: string
}

export interface ContactSuccessResponse {
  success: true
  message: string
  warnings?: string[]
}

export interface ContactErrorResponse {
  success: false
  error: string
  details?: string[]
}

export type ContactResponse = ContactSuccessResponse | ContactErrorResponse

function getApiBase(): string {
  const base = import.meta.env.VITE_API_BASE_URL as string | undefined
  if (!base || base.trim() === '') {
    // In production, we MUST have an API base URL
    if (import.meta.env.PROD) {
      console.error('VITE_API_BASE_URL is not set in production!')
      throw new Error('Contact service configuration error. Please try again later.')
    }
    // In development, use relative path (Vite proxy handles it)
    return ''
  }
  return base.replace(/\/$/, '')
}

export async function submitContactForm(
  payload: ContactPayload
): Promise<ContactSuccessResponse> {
  const url = `${getApiBase()}/api/contact`

  let res: Response
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        phone: payload.phone?.trim() || undefined,
        message: payload.message.trim(),
      }),
    })
  } catch {
    throw new Error(
      'Could not reach the contact service. Please check your connection or email us directly.'
    )
  }

  let data: ContactResponse | null = null
  try {
    data = (await res.json()) as ContactResponse
  } catch {
    throw new Error('Unexpected response from the contact service.')
  }

  if (!res.ok || !data.success) {
    const err = data && !data.success ? data as ContactErrorResponse : null

    // CORS / origin blocks often surface as opaque failures or 403 without JSON
    if (res.status === 403) {
      throw new Error(
        err?.error === 'Origin not allowed' || !err
          ? 'Request blocked by CORS (origin not allowed). Check backend CORS_ORIGIN uses commas, not ||, and restart the API.'
          : err.error
      )
    }

    const detail =
      err?.details?.length ? err.details.join(' ') : err?.error || 'Failed to send message.'
    throw new Error(detail)
  }

  return data
}
