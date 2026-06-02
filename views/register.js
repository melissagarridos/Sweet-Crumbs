// ─── Vista: Register ──────────────────────────────────────────────────────────

import { navigate }          from "../router.js"
import { getUserByUsername, createUser } from "../src/api.js"
import { saveSession }       from "../src/auth.js"

export function renderRegister() {
    const app = document.getElementById("app")
    app.innerHTML = `
        <main class="w-full h-screen flex flex-row justify-around gap-5">
            <section class="hidden md:flex justify-start items-center">
                <img src="Assets/cookie.jpg" alt="register" class="h-screen object-cover">
            </section>
            <section class="flex justify-center items-center w-full md:w-auto">
                <div class="flex justify-center items-center h-full">
                    <form id="register-form" class="flex flex-col w-90 justify-center items-center gap-5 px-6">
                        <h1 class="font-extrabold text-center">Join Sweet Crumbs 🍰</h1>
                        <span class="opacity-50 text-center italic text-sm">Create your account to start ordering</span>

                        <!-- Email -->
                        <div class="relative w-full">
                            <input type="email" id="email" class="border border-gray-300 px-2.5 pb-2.5 pt-5 rounded-lg w-full text-sm appearance-none focus:outline-none focus:border-pink-400 peer" placeholder=" "/>
                            <label for="email" class="text-gray-500 absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] start-2.5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">Email</label>
                        </div>

                        <!-- Username -->
                        <div class="relative w-full">
                            <input type="text" id="username" class="border border-gray-300 px-2.5 pb-2.5 pt-5 rounded-lg w-full text-sm appearance-none focus:outline-none focus:border-pink-400 peer" placeholder=" "/>
                            <label for="username" class="text-gray-500 absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] start-2.5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">Username</label>
                        </div>

                        <!-- Password -->
                        <div class="relative w-full">
                            <input type="password" id="password" class="border border-gray-300 px-2.5 pb-2.5 pt-5 rounded-lg w-full text-sm appearance-none focus:outline-none focus:border-pink-400 peer" placeholder=" "/>
                            <label for="password" class="text-gray-500 absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] start-2.5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">Password</label>
                        </div>

                        <!-- Role selector -->
                        <div class="w-full">
                            <label class="text-xs font-semibold text-gray-500 mb-2 block">I want to register as:</label>
                            <div class="grid grid-cols-2 gap-3">
                                <label class="role-option cursor-pointer">
                                    <input type="radio" name="role" value="visitor" class="sr-only peer" checked>
                                    <div class="border-2 border-gray-200 peer-checked:border-pink-400 peer-checked:bg-pink-50 rounded-xl p-3 text-center transition-all duration-200">
                                        <div class="text-2xl mb-1">🧁</div>
                                        <div class="text-xs font-semibold text-gray-600 peer-checked:text-pink-500">Visitor</div>
                                        <div class="text-xs text-gray-400">Browse & order</div>
                                    </div>
                                </label>
                                <label class="role-option cursor-pointer">
                                    <input type="radio" name="role" value="admin" class="sr-only peer">
                                    <div class="border-2 border-gray-200 peer-checked:border-pink-400 peer-checked:bg-pink-50 rounded-xl p-3 text-center transition-all duration-200">
                                        <div class="text-2xl mb-1">👑</div>
                                        <div class="text-xs font-semibold text-gray-600">Admin</div>
                                        <div class="text-xs text-gray-400">Manage products</div>
                                    </div>
                                </label>
                            </div>
                        </div>

                        <div id="reg-error" class="hidden text-red-400 text-sm text-center bg-red-50 px-4 py-2 rounded-lg w-full"></div>

                        <button type="submit" class="py-2 bg-pink-400 px-9 rounded-full text-white hover:bg-pink-300 duration-300 w-full font-semibold">Create account</button>

                        <p class="text-sm text-gray-500">Already have an account?
                            <button type="button" id="go-login" class="text-pink-400 font-semibold hover:underline">Login</button>
                        </p>
                    </form>
                </div>
            </section>
        </main>
    `

    const errorDiv = document.getElementById("reg-error")

    document.getElementById("register-form").addEventListener("submit", async (e) => {
        e.preventDefault()
        const email    = document.getElementById("email").value.trim()
        const username = document.getElementById("username").value.trim()
        const password = document.getElementById("password").value
        const role     = document.querySelector("input[name='role']:checked").value

        if (!email || !username || !password) {
            showError("Please complete all fields")
            return
        }
        if (password.length < 4) {
            showError("Password must be at least 4 characters")
            return
        }

        try {
            // Verificar username disponible
            const existing = await getUserByUsername(username)
            if (existing.length > 0) {
                showError("Username already taken. Choose another one.")
                return
            }

            // Crear usuario en json-server
            const newUser = await createUser({ username, password, email, role })

            // Auto-login después del registro
            saveSession({ id: newUser.id, username: newUser.username, role: newUser.role, email: newUser.email })
            navigate("/dashboard")

        } catch {
            showError("Could not connect to the server. Is json-server running?")
        }
    })

    document.getElementById("go-login").addEventListener("click", () => navigate("/login"))
    function showError(msg) { errorDiv.textContent = msg; errorDiv.classList.remove("hidden") }
}