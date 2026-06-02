// ─── Vista: 404 Not Found ─────────────────────────────────────────────────────
import { navigate } from "../router.js"

export function renderNotFound() {
    const app = document.getElementById("app")
    app.innerHTML = `
        <main class="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-pink-50/40">

            <!-- Decorative blobs -->
            <div class="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div class="absolute -top-24 -left-24 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl"></div>
                <div class="absolute -bottom-24 -right-24 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl"></div>
            </div>

            <div class="flex flex-col items-center gap-6 max-w-sm">

                <!-- Giant emoji -->
                <div class="text-8xl animate-bounce">🍪</div>

                <!-- Error code -->
                <div class="flex items-center gap-3">
                    <span class="text-7xl font-extrabold text-pink-300 leading-none">4</span>
                    <span class="text-7xl font-extrabold text-pink-400 leading-none">0</span>
                    <span class="text-7xl font-extrabold text-pink-300 leading-none">4</span>
                </div>

                <h1 class="text-2xl font-bold text-gray-800">Oops! Page not found</h1>
                <p class="text-gray-400 text-sm leading-relaxed">
                    Looks like this page crumbled away.<br>
                    Let's get you back to something delicious.
                </p>

                <div class="flex flex-col sm:flex-row gap-3 w-full mt-2">
                    <button
                        id="go-home-btn"
                        class="flex-1 py-3 bg-pink-400 hover:bg-pink-500 text-white font-semibold rounded-2xl duration-300 flex items-center justify-center gap-2"
                    >
                        <i class="fa-solid fa-house"></i>
                        Go Home
                    </button>
                    <button
                        id="go-back-btn"
                        class="flex-1 py-3 bg-white border border-pink-200 hover:border-pink-400 text-pink-400 font-semibold rounded-2xl duration-300 flex items-center justify-center gap-2"
                    >
                        <i class="fa-solid fa-arrow-left"></i>
                        Go Back
                    </button>
                </div>
            </div>
        </main>
    `

    document.getElementById("go-home-btn").addEventListener("click", () => navigate("/"))
    document.getElementById("go-back-btn").addEventListener("click", () => window.history.back())
}