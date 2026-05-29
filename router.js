import { renderLogin } from './views/login.js'
import { renderHome }  from './views/home.js'

const routes = {
    "/":           renderLogin,
    "/index.html": renderLogin,
    "/main":       renderHome,
}

export function navigate(path) {
    window.history.pushState({}, "", path)
    renderPage(path)
}

function renderPage(path) {
    const render = routes[path] || renderLogin
    render()
}

window.addEventListener("popstate", () => {
    renderPage(window.location.pathname)
})

// Kick off the app
renderPage(window.location.pathname)