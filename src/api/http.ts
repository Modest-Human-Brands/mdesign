import { ofetch } from 'ofetch'

/**
 * The app's one HTTP client. Requests go to absolute URLs (font CSS, font files, assets), so there
 * is no base URL. ofetch parses JSON, throws FetchError on a non-2xx status and retries a failed
 * GET once by default.
 */
export const http = ofetch.create({
  timeout: 30_000,
  onRequestError({ error }) {
    // Callers tell a cancelled request apart by its DOMException, so let it through unwrapped.
    if (error.name === 'AbortError' || error.name === 'TimeoutError') throw error
  },
})