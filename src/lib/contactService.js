import { site } from '../config'

/**
 * Sends a contact message through whichever service is configured in src/config.js.
 *
 * Priority:
 *   1. Formspree            -> site.form.formspreeEndpoint
 *   2. Google Apps Script   -> site.form.appsScriptEndpoint (emails your Gmail directly)
 *
 * Returns:
 *   { ok: true }                 on successful send
 *   { ok: false, notConfigured } when no service has been configured
 * Throws:
 *   an Error with a readable message when the service rejects the request
 */
export async function sendMessage({ name, email, subject, message }) {
  const { formspreeEndpoint, appsScriptEndpoint } = site.form

  if (formspreeEndpoint) {
    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message }),
    })
    if (!response.ok) {
      const data = await response.json().catch(() => null)
      throw new Error(data?.errors?.[0]?.message || 'The message could not be sent. Please try again.')
    }
    return { ok: true }
  }

  if (appsScriptEndpoint) {
    const response = await fetch(appsScriptEndpoint, {
      method: 'POST',
      // Apps Script cannot answer a CORS preflight, so send the JSON as text/plain
      // (a "simple request") to avoid the preflight entirely.
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ name, email, subject, message }),
    })
    const data = await response.json().catch(() => null)
    if (!data?.ok) {
      throw new Error(data?.error || 'The message could not be sent. Please try again.')
    }
    return { ok: true }
  }

  return { ok: false, notConfigured: true }
}

export function isContactFormConfigured() {
  const { formspreeEndpoint, appsScriptEndpoint } = site.form
  return Boolean(formspreeEndpoint || appsScriptEndpoint)
}
