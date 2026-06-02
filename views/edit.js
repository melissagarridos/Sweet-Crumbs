// ─── Vista: Edit Product ──────────────────────────────────────────────────────
import { navigate } from "../router.js"

const API = "http://localhost:3000"
const CATEGORIES = ["cupcakes","cakes","donuts","cookies","pancakes","icecream","drinks","chocolate"]

export function renderEdit() {
    const session = JSON.parse(sessionStorage.getItem("user") || "{}")
    if (!session || session.role !== "admin") { navigate("/"); return }

    const params = new URLSearchParams(window.location.search)
    const productId = params.get("id")

    const app = document.getElementById("app")

    // ── skeleton while loading ───────────────────────────────────────────────
    app.innerHTML = `
        <div class="min-h-screen bg-pink-50/40 flex items-center justify-center">
            <div class="text-pink-300 flex flex-col items-center gap-3">
                <i class="fa-solid fa-spinner fa-spin text-3xl"></i>
                <span class="text-sm font-medium">Loading product…</span>
            </div>
        </div>
    `

    if (!productId) {
        renderForm(null)
        return
    }

    fetch(`${API}/products/${productId}`)
        .then(r => { if (!r.ok) throw new Error(); return r.json() })
        .then(product => renderForm(product))
        .catch(() => renderForm(null, true))

    // ── render the actual edit form ──────────────────────────────────────────
    function renderForm(product, fetchError = false) {
        app.innerHTML = `
            <div class="min-h-screen bg-pink-50/40">

                <!-- Decorative blobs -->
                <div class="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                    <div class="absolute -top-24 -left-24 w-96 h-96 bg-pink-200/25 rounded-full blur-3xl"></div>
                    <div class="absolute bottom-0 right-0 w-80 h-80 bg-pink-300/15 rounded-full blur-3xl"></div>
                </div>

                <!-- TOPBAR -->
                <header class="bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center gap-4 sticky top-0 z-30 shadow-sm">
                    <button id="back-btn" class="w-9 h-9 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-400 flex items-center justify-center duration-200">
                        <i class="fa-solid fa-arrow-left"></i>
                    </button>
                    <div>
                        <h1 class="font-bold text-gray-800 leading-none">Edit Product</h1>
                        <span class="text-xs text-pink-400">${product ? product.name : "Product not found"}</span>
                    </div>
                </header>

                <div class="max-w-lg mx-auto px-4 py-8">
                    ${fetchError || !product ? `
                        <div class="bg-white rounded-3xl shadow-sm border border-red-100 p-10 flex flex-col items-center gap-4 text-center">
                            <div class="text-5xl">😕</div>
                            <h2 class="font-bold text-gray-700 text-lg">Product not found</h2>
                            <p class="text-gray-400 text-sm">
                                ${fetchError ? "Could not connect to the server. Is json-server running?" : "No product ID was specified."}
                            </p>
                            <button id="go-back-btn" class="mt-2 px-6 py-2.5 bg-pink-400 hover:bg-pink-500 text-white rounded-2xl font-semibold duration-300">
                                ← Back to Dashboard
                            </button>
                        </div>
                    ` : `
                    <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 flex flex-col gap-5">

                        <!-- Image preview -->
                        <div class="flex flex-col items-center gap-3">
                            <div id="img-preview" class="w-full h-48 rounded-2xl bg-pink-50 border-2 border-dashed border-pink-200 flex items-center justify-center overflow-hidden
                                ${product.image ? "bg-cover bg-center" : ""}"
                                ${product.image ? `style="background-image:url('${product.image}');background-size:cover;background-position:center"` : ""}>
                                <div id="img-placeholder" class="flex flex-col items-center gap-2 text-pink-300 ${product.image ? "hidden" : ""}">
                                    <i class="fa-regular fa-image text-4xl"></i>
                                    <span class="text-xs font-medium">Image preview</span>
                                </div>
                            </div>
                            <div class="w-full">
                                <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Image URL</label>
                                <input id="f-image" type="text" value="${product.image || ""}"
                                    class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 transition" />
                            </div>
                        </div>

                        <!-- Name -->
                        <div>
                            <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Product Name *</label>
                            <input id="f-name" type="text" value="${product.name || ""}"
                                class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 transition" />
                        </div>

                        <!-- Description -->
                        <div>
                            <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Description</label>
                            <textarea id="f-description" rows="3"
                                class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 transition resize-none"
                            >${product.description || ""}</textarea>
                        </div>

                        <!-- Category + Price -->
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Category *</label>
                                <select id="f-category" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 bg-white cursor-pointer">
                                    ${CATEGORIES.map(c => `
                                        <option value="${c}" ${product.category === c ? "selected" : ""}>
                                            ${c.charAt(0).toUpperCase()+c.slice(1)}
                                        </option>
                                    `).join("")}
                                </select>
                            </div>
                            <div>
                                <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Price ($) *</label>
                                <input id="f-price" type="number" min="0" step="0.01" value="${product.price || ""}"
                                    class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 transition" />
                            </div>
                        </div>

                        <!-- Rating + Popular -->
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Rating (0–5)</label>
                                <input id="f-rating" type="number" min="0" max="5" step="0.1" value="${product.rating || ""}"
                                    class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 transition" />
                            </div>
                            <div>
                                <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Popular</label>
                                <div class="flex items-center gap-3 h-[46px]">
                                    <label class="relative inline-flex items-center cursor-pointer">
                                        <input id="f-popular" type="checkbox" class="sr-only peer" ${product.popular ? "checked" : ""}>
                                        <div class="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-pink-400 transition duration-300
                                            after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all
                                            peer-checked:after:translate-x-full"></div>
                                    </label>
                                    <span id="popular-label" class="text-sm text-gray-500">${product.popular ? "Yes" : "No"}</span>
                                </div>
                            </div>
                        </div>

                        <!-- Error -->
                        <div id="form-error" class="hidden text-red-400 text-sm bg-red-50 px-4 py-2 rounded-xl"></div>

                        <!-- Actions -->
                        <div class="flex gap-3 pt-2">
                            <button id="cancel-btn" class="flex-1 py-3 border border-gray-200 hover:border-pink-300 text-gray-500 hover:text-pink-400 font-semibold rounded-2xl duration-300">
                                Cancel
                            </button>
                            <button id="save-btn" class="flex-1 py-3 bg-pink-400 hover:bg-pink-500 text-white font-semibold rounded-2xl duration-300 flex items-center justify-center gap-2">
                                <i class="fa-solid fa-floppy-disk"></i>
                                Save Changes
                            </button>
                        </div>

                    </div>
                    `}
                </div>
            </div>
        `

        // ── wire up events ───────────────────────────────────────────────────
        document.getElementById("back-btn").addEventListener("click", () => navigate("/dashboard"))

        if (fetchError || !product) {
            document.getElementById("go-back-btn")?.addEventListener("click", () => navigate("/dashboard"))
            return
        }

        // image preview
        const imgInput       = document.getElementById("f-image")
        const imgPreviewEl   = document.getElementById("img-preview")
        const imgPlaceholder = document.getElementById("img-placeholder")

        imgInput.addEventListener("input", () => {
            const src = imgInput.value.trim()
            if (!src) {
                imgPreviewEl.style.backgroundImage = ""
                imgPlaceholder.classList.remove("hidden")
                return
            }
            imgPlaceholder.classList.add("hidden")
            imgPreviewEl.style.cssText = `background-image:url('${src}');background-size:cover;background-position:center`
        })

        // popular toggle
        const popularCb    = document.getElementById("f-popular")
        const popularLabel = document.getElementById("popular-label")
        popularCb.addEventListener("change", () => {
            popularLabel.textContent = popularCb.checked ? "Yes" : "No"
        })

        // cancel
        document.getElementById("cancel-btn").addEventListener("click", () => navigate("/dashboard"))

        // save
        const errorDiv = document.getElementById("form-error")

        document.getElementById("save-btn").addEventListener("click", async () => {
            const name        = document.getElementById("f-name").value.trim()
            const category    = document.getElementById("f-category").value
            const price       = parseFloat(document.getElementById("f-price").value)
            const rating      = Math.min(5, Math.max(0, parseFloat(document.getElementById("f-rating").value) || 5.0))
            const image       = document.getElementById("f-image").value.trim() || "Assets/cookie.jpg"
            const description = document.getElementById("f-description").value.trim()
            const popular     = popularCb.checked

            if (!name || !category || isNaN(price) || price < 0) {
                errorDiv.textContent = "Please fill in Name, Category and a valid Price."
                errorDiv.classList.remove("hidden")
                return
            }
            errorDiv.classList.add("hidden")

            const saveBtn = document.getElementById("save-btn")
            saveBtn.disabled = true
            saveBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Saving…`

            try {
                const res = await fetch(`${API}/products/${product.id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, category, price, rating, image, description, popular })
                })
                if (!res.ok) throw new Error()
                navigate("/dashboard")
            } catch {
                errorDiv.textContent = "Could not save. Is json-server running?"
                errorDiv.classList.remove("hidden")
                saveBtn.disabled = false
                saveBtn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Save Changes`
            }
        })
    }
}