// ─── API Service ──────────────────────────────────────────────────────────────


const BASE_URL = "http://localhost:3000"

// Helper genérico: fetch + JSON
async function request(path, options = {}) {
    const res = await fetch(`${BASE_URL}${path}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    })
    if (!res.ok) throw new Error(`API error ${res.status}: ${path}`)
    return res.json()
}

// ── USERS ──────────────────────────────────────────────────────────────────────

/** Devuelve todos los usuarios */
export const getUsers = () => request("/users")

/** Busca usuario por username */
export const getUserByUsername = (username) =>
    request(`/users?username=${encodeURIComponent(username)}`)

/** Crea un usuario nuevo (registro) */
export const createUser = (data) =>
    request("/users", { method: "POST", body: JSON.stringify(data) })

// ── PRODUCTS ───────────────────────────────────────────────────────────────────

/** Devuelve todos los productos */
export const getProducts = () => request("/products")

/** Devuelve un producto por id */
export const getProduct = (id) => request(`/products/${id}`)

/** Crea un producto (admin) */
export const createProduct = (data) =>
    request("/products", { method: "POST", body: JSON.stringify(data) })

/** Edita un producto (admin) */
export const updateProduct = (id, data) =>
    request(`/products/${id}`, { method: "PATCH", body: JSON.stringify(data) })

/** Elimina un producto (admin) */
export const deleteProduct = (id) =>
    request(`/products/${id}`, { method: "DELETE" })

// ── REGISTRATIONS ──────────────────────────────────────────────────────────────

/** Todas las registrations */
export const getRegistrations = () => request("/registrations")

/** Registrations de un usuario */
export const getRegistrationsByUser = (userId) =>
    request(`/registrations?userId=${userId}`)

/** Registrations de un producto */
export const getRegistrationsByProduct = (productId) =>
    request(`/registrations?productId=${productId}`)

/** Crea una registration (visitante se registra en un producto) */
export const createRegistration = (data) =>
    request("/registrations", { method: "POST", body: JSON.stringify(data) })

/** Elimina una registration */
export const deleteRegistration = (id) =>
    request(`/registrations/${id}`, { method: "DELETE" })

// ── ORDERS ─────────────────────────────────────────────────────────────────────

/** Obtiene todas las órdenes */
export const getOrders = () => request("/orders")

/** Obtiene órdenes de un usuario */
export const getOrdersByUser = (userId) =>
    request(`/orders?userId=${userId}`)

/** Crea una nueva orden */
export const createOrder = (data) =>
    request("/orders", { method: "POST", body: JSON.stringify(data) })