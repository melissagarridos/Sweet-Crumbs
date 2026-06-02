import { navigate } from "../router.js"
import { clearSession, getSession } from "../src/auth.js"

export function renderUser() {
    const session = getSession()
    if (!session || !session.username) {
        navigate("/login")
        return
    }

    const app = document.getElementById("app")
    app.innerHTML = `
        <main class="max-w-4xl mx-auto min-h-screen px-4 py-10">
            <div class="flex items-center justify-between mb-8">
                <div>
                    <h1 class="text-2xl font-bold text-gray-900">User Profile</h1>
                    <p class="text-sm text-gray-500">Manage your account information and preferences.</p>
                </div>
                <button id="back-home" class="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-pink-400 text-white hover:bg-pink-500 transition">
                    <i class="fa-solid fa-arrow-left"></i>
                    Back to Home
                </button>
            </div>

            <div class="grid gap-4 md:grid-cols-3">
                <section class="rounded-3xl bg-white border border-gray-200 p-6 shadow-sm">
                    <h2 class="text-lg font-semibold text-gray-900 mb-4">Account Details</h2>
                    <div class="space-y-3 text-sm text-gray-600">
                        <div>
                            <p class="text-xs uppercase tracking-[0.2em] text-gray-400">Username</p>
                            <p class="font-medium text-gray-900">${session.username}</p>
                        </div>
                        <div>
                            <p class="text-xs uppercase tracking-[0.2em] text-gray-400">Email</p>
                            <p class="font-medium text-gray-900">${session.email || "—"}</p>
                        </div>
                        <div>
                            <p class="text-xs uppercase tracking-[0.2em] text-gray-400">Role</p>
                            <p class="font-medium text-gray-900">${session.role || "visitor"}</p>
                        </div>
                    </div>
                </section>

                <section class="md:col-span-2 rounded-3xl bg-white border border-gray-200 p-6 shadow-sm">
                    <h2 class="text-lg font-semibold text-gray-900 mb-4">Actions</h2>
                    <div class="grid gap-4">
                        <button id="logout-btn" class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-red-100 text-red-600 hover:bg-red-200 transition">
                            <i class="fa-solid fa-right-from-bracket"></i>
                            Logout
                        </button>
                        <button id="dashboard-btn" class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-pink-400 text-white hover:bg-pink-500 transition">
                            <i class="fa-solid fa-house"></i>
                            Back to Dashboard
                        </button>
                    </div>
                </section>
            </div>
        </main>
    `

    document.getElementById("back-home").addEventListener("click", () => navigate("/dashboard"))
    document.getElementById("dashboard-btn").addEventListener("click", () => navigate("/dashboard"))
    document.getElementById("logout-btn").addEventListener("click", () => {
        clearSession()
        navigate("/login")
    })
}
