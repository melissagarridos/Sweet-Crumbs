// ─── Auth / Session ───────────────────────────────────────────────────────────


const SESSION_KEY = "sweetcrumbs_session"

/** Guarda el usuario en localStorage al hacer login */
export function saveSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
}

/** Recupera el usuario de localStorage (null si no hay sesión) */
export function getSession() {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
}

/** Elimina la sesión (logout) */
export function clearSession() {
    localStorage.removeItem(SESSION_KEY)
}

/** Retorna true si hay sesión activa */
export function isAuthenticated() {
    return getSession() !== null
}

/** Retorna true si el usuario autenticado es admin */
export function isAdmin() {
    const session = getSession()
    return session?.role === "admin"
}