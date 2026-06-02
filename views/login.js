// ─── Vista: Login ─────────────────────────────────────────────────────────────
import { navigate }          from "../router.js"
import { getUserByUsername } from "../src/api.js"
import { saveSession }       from "../src/auth.js"

export function renderLogin() {
    const app = document.getElementById("app")
    app.innerHTML = `
        <main class="w-full h-screen flex flex-col md:flex-row justify-start md:justify-center items-start md:items-center gap-0 md:gap-10 pt-10 md:pt-0 px-4">
            <section class="hidden md:flex justify-center items-center w-96 h-96">
                <img src="Assets/cookie.jpg" alt="loginphoto" class="w-full h-full rounded-full object-cover shadow-xl">
            </section>
            <section class="flex justify-center items-start md:items-center w-full md:w-auto pt-6 md:pt-0">
                <div class="flex justify-center items-center w-full">
                    <form id="form" class="flex flex-col w-full max-w-md justify-center items-center gap-5 px-6">
                        <h1 class="font-extrabold text-center">Welcome back to Sweet Crumbs 🍪</h1>
                        <span class="opacity-50 text-center italic text-sm">Craving something tasty?<br>Login to see delicious treats</span>
                        <div class="relative w-full">
                            <input type="text" id="username" class="border border-gray-300 px-2.5 pb-2.5 pt-5 rounded-lg w-full text-sm appearance-none focus:outline-none focus:border-pink-400 peer" placeholder=" "/>
                            <label for="username" class="text-gray-500 absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] start-2.5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">Username</label>
                        </div>
                        <div class="relative w-full">
                            <input type="password" id="password" class="border border-gray-300 px-2.5 pb-2.5 pt-5 rounded-lg w-full text-sm appearance-none focus:outline-none focus:border-pink-400 peer" placeholder=" "/>
                            <label for="password" class="text-gray-500 absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] start-2.5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">Password</label>
                        </div>
                        <div id="login-error" class="hidden text-red-400 text-sm text-center bg-red-50 px-4 py-2 rounded-lg w-full"></div>
                        <button type="submit" class="py-2 bg-pink-400 px-9 rounded-full text-white hover:bg-pink-300 duration-300 w-full font-semibold">Log in</button>
                        <p class="text-sm text-gray-500">Don't have an account?
                            <button type="button" id="go-register" class="text-pink-400 font-semibold hover:underline">Register</button>
                        </p>
                    </form>
                </div>
            </section>
        </main>
    `

    const errorDiv = document.getElementById("login-error")

    document.getElementById("form").addEventListener("submit", async (e) => {
        e.preventDefault()
        const username = document.getElementById("username").value.trim().toLowerCase()
        const password = document.getElementById("password").value
        if (!username || !password) { showError("Please complete all fields"); return }
        try {
            const users = await getUserByUsername(username)
            const user  = users.find(u => u.password === password)
            if (!user) { showError("Invalid username or password"); return }
            saveSession({ id: user.id, username: user.username, role: user.role, email: user.email })
            navigate("/dashboard")
        } catch {
            showError("Could not connect to the server. Is json-server running?")
        }
    })

    document.getElementById("username").addEventListener("input", (e) => {
        e.target.value = e.target.value.toLowerCase()
    })

    document.getElementById("go-register").addEventListener("click", () => navigate("/register"))
    function showError(msg) { errorDiv.textContent = msg; errorDiv.classList.remove("hidden") }
}