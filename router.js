// ─── Router ───────────────────────────────────────────────────────────────────


import { renderLogin }    from "./views/login.js"
import { renderRegister } from "./views/register.js"
import { renderHome }     from "./views/home.js"
import { renderCreate }   from "./views/create.js"
import { renderEdit }     from "./views/edit.js"
import { renderAdmin }    from "./views/admin.js"
import { renderOrders }   from "./views/orders.js"
import { renderUser }     from "./views/user.js"
import { renderNotFound } from "./views/not-found.js"
import { getSession, isAuthenticated } from "./src/auth.js"

// Mapa de rutas
const routes = {
    "/":                          renderLogin,
    "/login":                     renderLogin,
    "/register":                  renderRegister,
    "/dashboard":                 renderHome,
    "/dashboard/admin":           renderAdmin,
    "/dashboard/orders":          renderOrders,
    "/dashboard/user":            renderUser,
    "/dashboard/events/create":   renderCreate,
    "/dashboard/events/edit":     renderEdit,
}

const PROTECTED = ["/dashboard", "/dashboard/admin", "/dashboard/orders", "/dashboard/user", "/dashboard/events/create", "/dashboard/events/edit"]
const AUTH_ONLY = ["/", "/login", "/register"]

export function navigate(path) {
    window.history.pushState({}, "", path)
    renderPage(path)
}

function shouldShowShell(path) {
    return ["/dashboard", "/dashboard/orders", "/dashboard/user"].includes(path)
}

function renderShell(path) {
    const topbar = document.getElementById("topbar")
    const bottommenu = document.getElementById("bottommenu")
    if (!shouldShowShell(path)) {
        topbar.classList.add("hidden")
        bottommenu.classList.add("hidden")
        topbar.innerHTML = ""
        bottommenu.innerHTML = ""
        return
    }

    const session = getSession()
    const activeHome = path === "/dashboard" ? "text-pink-400" : "text-gray-400"
    const activeOrders = path === "/dashboard/orders" ? "text-pink-400" : "text-gray-400"
    const activeUser = path === "/dashboard/user" ? "text-pink-400" : "text-gray-400"
    const title = path === "/dashboard/orders" ? "Orders" : path === "/dashboard/user" ? "User" : "Home"

    topbar.innerHTML = `
        <div class="bg-white/90 backdrop-blur-xl border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
            <div class="flex items-center gap-3">
                <i class="fa-solid fa-location-dot text-pink-400"></i>
                <div>
                    <p class="text-xs text-gray-400">Barranquilla</p>
                    <p class="font-semibold text-gray-900">${title}</p>
                </div>
            </div>
            <button id="shell-logout" class="text-xs text-gray-500 hover:text-red-400 duration-300 flex items-center gap-1">
                <i class="fa-solid fa-right-from-bracket"></i>
                Logout
            </button>
        </div>
    `

    bottommenu.innerHTML = `
        <div class="bg-white/90 backdrop-blur-xl border-t border-gray-200 px-4 py-4 shadow-sm">
            <div class="max-w-md mx-auto flex items-center justify-around">
                <button id="nav-home" class="flex flex-col items-center gap-1 ${activeHome}">
                    <i class="fa-solid fa-house text-xl"></i>
                    <span class="text-xs font-medium">Home</span>
                </button>
                <button id="nav-orders" class="flex flex-col items-center gap-1 ${activeOrders}">
                    <i class="fa-solid fa-receipt text-xl"></i>
                    <span class="text-xs font-medium">Orders</span>
                </button>
                <button id="nav-user" class="flex flex-col items-center gap-1 ${activeUser}">
                    <i class="fa-solid fa-user text-xl"></i>
                    <span class="text-xs font-medium">User</span>
                </button>
            </div>
        </div>
    `

    topbar.classList.remove("hidden")
    bottommenu.classList.remove("hidden")

    document.getElementById("shell-logout").addEventListener("click", () => {
        localStorage.removeItem("sweetcrumbs_session")
        navigate("/login")
    })
    document.getElementById("nav-home").addEventListener("click", () => navigate("/dashboard"))
    document.getElementById("nav-orders").addEventListener("click", () => navigate("/dashboard/orders"))
    document.getElementById("nav-user").addEventListener("click", () => navigate("/dashboard/user"))
}

function renderPage(path) {
    const authenticated = isAuthenticated()

    // Sin sesión en ruta protegida → login
    if (PROTECTED.includes(path) && !authenticated) {
        navigate("/login")
        return
    }

    // Ya autenticado en login/register → dashboard
    if (AUTH_ONLY.includes(path) && authenticated) {
        if (path !== "/dashboard") {
            navigate("/dashboard")
        }
        return
    }

    const render = routes[path]
    renderShell(path)
    if (render) {
        render()
    } else {
        renderNotFound()
    }
}

window.addEventListener("popstate", () => {
    renderPage(window.location.pathname)
})

renderPage(window.location.pathname)