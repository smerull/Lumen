const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID
const STORAGE_KEY = 'althiera.user'

export const isGoogleConfigured = Boolean(CLIENT_ID)

let initialized = false
let pendingCallback = null
let scriptReady = null

function waitForScript() {
  if (scriptReady) return scriptReady
  scriptReady = new Promise((resolve, reject) => {
    if (window.google?.accounts?.id) return resolve()
    let tries = 0
    const id = setInterval(() => {
      tries += 1
      if (window.google?.accounts?.id) {
        clearInterval(id)
        resolve()
      } else if (tries > 100) {
        clearInterval(id)
        reject(new Error('Google Identity Services script failed to load'))
      }
    }, 100)
  })
  return scriptReady
}

function decodeJwt(token) {
  const payload = token.split('.')[1]
  const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
  const data = JSON.parse(decodeURIComponent(escape(json)))
  return {
    sub: data.sub,
    email: data.email,
    name: data.name,
    given_name: data.given_name,
    picture: data.picture,
  }
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveUser(user) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  } catch {
    /* localStorage unavailable — ignore */
  }
}

export function signOut() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* ignore */
  }
  try {
    window.google?.accounts?.id?.disableAutoSelect?.()
  } catch {
    /* ignore */
  }
}

/**
 * Initialise the GIS client and set the callback to fire whenever the user
 * completes the One Tap or popup flow. Safe to call multiple times.
 */
export async function setupGoogleAuth(onUser) {
  pendingCallback = onUser
  if (!CLIENT_ID) throw new Error('VITE_GOOGLE_CLIENT_ID is not set')
  await waitForScript()
  if (initialized) return
  window.google.accounts.id.initialize({
    client_id: CLIENT_ID,
    callback: (response) => {
      if (!response?.credential) return
      const user = decodeJwt(response.credential)
      saveUser(user)
      pendingCallback?.(user)
    },
    auto_select: false,
    cancel_on_tap_outside: true,
  })
  initialized = true
}

/** Trigger the One Tap / popup sign-in UI. */
export function promptSignIn() {
  try {
    window.google?.accounts?.id?.prompt()
  } catch {
    /* ignore */
  }
}

/**
 * Render the official Google button into the given DOM element. Used as a
 * reliable fallback when One Tap is suppressed (Chrome blocks it after a few
 * dismissals).
 */
export function renderGoogleButton(el, options = {}) {
  if (!el || !window.google?.accounts?.id) return
  el.innerHTML = ''
  window.google.accounts.id.renderButton(el, {
    type: 'standard',
    theme: 'outline',
    size: 'large',
    text: 'continue_with',
    shape: 'rectangular',
    logo_alignment: 'left',
    width: el.clientWidth || 320,
    ...options,
  })
}
