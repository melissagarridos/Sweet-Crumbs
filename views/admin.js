import { navigate } from '../router.js'
import { getSession, clearSession } from '../src/auth.js'
import { getProducts, createProduct, updateProduct, deleteProduct } from '../src/api.js'

const CATEGORIES = ["cupcakes","cakes","donuts","cookies","pancakes","icecream","drinks","chocolate"]

export async function renderAdmin() {
    const session = getSession()
    if (!session || session.role !== "admin") {
        navigate("/login")
        return
    }

    const app = document.getElementById("app")
    app.innerHTML = `
        <div class="min-h-screen bg-gray-50">

            <!-- TOPBAR -->
            <header class="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 bg-pink-400 rounded-xl flex items-center justify-center text-white text-lg">🍪</div>
                    <div>
                        <h1 class="font-bold text-gray-800 leading-none">Sweet Crumbs</h1>
                        <span class="text-xs text-pink-400 font-medium">Admin Panel</span>
                    </div>
                </div>
                <div class="flex items-center gap-3">
                    <div class="hidden sm:flex items-center gap-2 bg-pink-50 px-3 py-1.5 rounded-full">
                        <div class="w-6 h-6 bg-pink-400 rounded-full flex items-center justify-center text-white text-xs font-bold">A</div>
                        <span class="text-sm font-medium text-gray-700">admin</span>
                        <span class="text-xs bg-pink-400 text-white px-2 py-0.5 rounded-full">Admin</span>
                    </div>
                    <button id="logout-btn" class="text-sm text-gray-500 hover:text-red-400 duration-300 flex items-center gap-1">
                        <i class="fa-solid fa-right-from-bracket"></i>
                        <span class="hidden sm:inline">Logout</span>
                    </button>
                </div>
            </header>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8">

                <!-- STATS -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                    <div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                        <div class="text-2xl font-bold text-gray-800" id="stat-total">0</div>
                        <div class="text-xs text-gray-500 mt-1">Total Products</div>
                    </div>
                    <div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                        <div class="text-2xl font-bold text-pink-400" id="stat-popular">0</div>
                        <div class="text-xs text-gray-500 mt-1">Popular Items</div>
                    </div>
                    <div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                        <div class="text-2xl font-bold text-gray-800" id="stat-categories">0</div>
                        <div class="text-xs text-gray-500 mt-1">Categories</div>
                    </div>
                    <div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                        <div class="text-2xl font-bold text-gray-800" id="stat-avg">$0.00</div>
                        <div class="text-xs text-gray-500 mt-1">Avg. Price</div>
                    </div>
                </div>

                <!-- TOOLBAR -->
                <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h2 class="text-xl font-bold text-gray-800">Product Catalog</h2>
                        <p class="text-sm text-gray-500">Manage your menu items</p>
                    </div>
                    <div class="flex items-center gap-3 w-full sm:w-auto">
                        <div class="relative flex-1 sm:flex-none">
                            <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                            <input id="admin-search" type="text" placeholder="Search products..." class="pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-pink-400 w-full sm:w-56 bg-white">
                        </div>
                        <select id="admin-filter" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-pink-400 bg-white cursor-pointer">
                            <option value="all">All categories</option>
                            ${CATEGORIES.map(c => `<option value="${c}">${c.charAt(0).toUpperCase()+c.slice(1)}</option>`).join("")}
                        </select>
                        <button id="add-product-btn" class="bg-pink-400 hover:bg-pink-500 text-white px-4 py-2.5 rounded-xl font-semibold text-sm duration-300 flex items-center gap-2 whitespace-nowrap">
                            <i class="fa-solid fa-plus"></i>
                            <span class="hidden sm:inline">Add Product</span>
                        </button>
                    </div>
                </div>

                <!-- TABLE -->
                <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead>
                                <tr class="border-b border-gray-100 bg-gray-50/60">
                                    <th class="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                                    <th class="text-left px-4 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Category</th>
                                    <th class="text-left px-4 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                                    <th class="text-left px-4 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Rating</th>
                                    <th class="text-left px-4 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Status</th>
                                    <th class="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody id="products-tbody"></tbody>
                        </table>
                    </div>
                    <div id="empty-state" class="hidden flex-col items-center justify-center py-16 text-center">
                        <div class="text-5xl mb-3">🔍</div>
                        <p class="text-gray-500 font-medium">No products found</p>
                        <p class="text-gray-400 text-sm mt-1">Try a different search or filter</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL BACKDROP -->
        <div id="modal-backdrop" class="fixed inset-0 bg-black/40 opacity-0 pointer-events-none transition-all duration-300 z-40 flex items-center justify-center p-4">
            <!-- MODAL -->
            <div id="modal" class="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto scale-95 opacity-0 transition-all duration-300">
                <div class="flex items-center justify-between p-6 border-b border-gray-100">
                    <h3 id="modal-title" class="text-xl font-bold text-gray-800">Add Product</h3>
                    <button id="modal-close" class="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-800 duration-200 text-lg">✕</button>
                </div>
                <div class="p-6 flex flex-col gap-4">

                    <div class="grid grid-cols-2 gap-4">
                        <div class="col-span-2">
                            <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Product Name *</label>
                            <input id="f-name" type="text" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 transition" placeholder="e.g. Vanilla Cupcake">
                        </div>
                        <div>
                            <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Category *</label>
                            <select id="f-category" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 bg-white cursor-pointer">
                                ${CATEGORIES.map(c => `<option value="${c}">${c.charAt(0).toUpperCase()+c.slice(1)}</option>`).join("")}
                            </select>
                        </div>
                        <div>
                            <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Price ($) *</label>
                            <input id="f-price" type="number" min="0" step="0.01" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 transition" placeholder="0.00">
                        </div>
                        <div>
                            <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Rating (0–5)</label>
                            <input id="f-rating" type="number" min="0" max="5" step="0.1" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 transition" placeholder="4.5">
                        </div>
                        <div>
                            <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Popular</label>
                            <div class="flex items-center gap-3 h-[46px]">
                                <label class="relative inline-flex items-center cursor-pointer">
                                    <input id="f-popular" type="checkbox" class="sr-only peer">
                                    <div class="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-pink-400 transition duration-300 after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                                </label>
                                <span id="popular-label" class="text-sm text-gray-500">No</span>
                            </div>
                        </div>
                        <div class="col-span-2">
                            <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Image URL</label>
                            <input id="f-image" type="text" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 transition" placeholder="Assets/image.jpg">
                        </div>
                        <div class="col-span-2">
                            <label class="text-xs font-semibold text-gray-600 mb-1.5 block">Description</label>
                            <textarea id="f-description" rows="3" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-400 transition resize-none" placeholder="Describe this product..."></textarea>
                        </div>
                    </div>

                    <div id="form-error" class="hidden text-red-400 text-sm text-center bg-red-50 px-4 py-2 rounded-xl"></div>

                    <div class="flex gap-3 pt-2">
                        <button id="modal-cancel" class="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl font-semibold text-sm hover:bg-gray-50 duration-200">Cancel</button>
                        <button id="modal-save" class="flex-1 bg-pink-400 hover:bg-pink-500 text-white py-3 rounded-xl font-semibold text-sm duration-200">Save Product</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- DELETE CONFIRM MODAL -->
        <div id="delete-backdrop" class="fixed inset-0 bg-black/40 opacity-0 pointer-events-none transition-all duration-300 z-50 flex items-center justify-center p-4">
            <div id="delete-modal" class="bg-white rounded-3xl shadow-2xl w-full max-w-sm scale-95 opacity-0 transition-all duration-300 p-8 text-center">
                <div class="text-5xl mb-4">🗑️</div>
                <h3 class="text-xl font-bold text-gray-800 mb-2">Delete Product?</h3>
                <p id="delete-name" class="text-gray-500 text-sm mb-6"></p>
                <div class="flex gap-3">
                    <button id="delete-cancel" class="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl font-semibold text-sm hover:bg-gray-50 duration-200">Cancel</button>
                    <button id="delete-confirm" class="flex-1 bg-red-400 hover:bg-red-500 text-white py-3 rounded-xl font-semibold text-sm duration-200">Delete</button>
                </div>
            </div>
        </div>
    `

    await initAdminLogic()
}

async function initAdminLogic() {
    let editingId = null
    let deleteTargetId = null
    let products = []

    const tbody = document.getElementById("products-tbody")
    const emptyState = document.getElementById("empty-state")
    const searchInput = document.getElementById("admin-search")
    const filterSelect = document.getElementById("admin-filter")

    // Modal elements
    const backdrop = document.getElementById("modal-backdrop")
    const modal = document.getElementById("modal")
    const modalTitle = document.getElementById("modal-title")
    const formError = document.getElementById("form-error")
    const popularCb = document.getElementById("f-popular")
    const popularLabel = document.getElementById("popular-label")

    // Delete modal elements
    const deleteBackdrop = document.getElementById("delete-backdrop")
    const deleteModal = document.getElementById("delete-modal")
    const deleteNameEl = document.getElementById("delete-name")

    // Stats update
    function updateStats() {
        document.getElementById("stat-total").textContent = products.length
        document.getElementById("stat-popular").textContent = products.filter(p=>p.popular).length
        document.getElementById("stat-categories").textContent = new Set(products.map(p=>p.category)).size
        const avg = products.length ? (products.reduce((s,p)=>s+p.price,0)/products.length).toFixed(2) : "0.00"
        document.getElementById("stat-avg").textContent = `$${avg}`
    }

    // Render table
    async function loadProducts() {
        try {
            products = await getProducts()
        } catch (err) {
            console.error('Failed to load admin products', err)
            products = []
        }
        renderTable()
        updateStats()
    }

    function renderTable() {
        const query = searchInput.value.toLowerCase()
        const cat = filterSelect.value
        const filtered = products.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(query) || p.category.includes(query)
            const matchesCat = cat === "all" || p.category === cat
            return matchesSearch && matchesCat
        })

        if (filtered.length === 0) {
            tbody.innerHTML = ""
            emptyState.classList.remove("hidden")
            emptyState.classList.add("flex")
        } else {
            emptyState.classList.add("hidden")
            emptyState.classList.remove("flex")
            tbody.innerHTML = filtered.map(p => `
                <tr class="border-b border-gray-50 hover:bg-pink-50/30 transition-colors duration-150">
                    <td class="px-6 py-4">
                        <div class="flex items-center gap-3">
                            <img src="${p.image}" alt="${p.name}" class="w-12 h-12 rounded-2xl object-cover flex-shrink-0 bg-pink-50">
                            <div>
                                <p class="font-semibold text-gray-800 text-sm">${p.name}</p>
                                <p class="text-xs text-gray-400 line-clamp-1 max-w-[180px]">${p.description}</p>
                            </div>
                        </div>
                    </td>
                    <td class="px-4 py-4 hidden sm:table-cell">
                        <span class="bg-pink-100 text-pink-500 text-xs font-semibold px-3 py-1 rounded-full capitalize">${p.category}</span>
                    </td>
                    <td class="px-4 py-4">
                        <span class="font-bold text-gray-800 text-sm">$${p.price.toFixed(2)}</span>
                    </td>
                    <td class="px-4 py-4 hidden md:table-cell">
                        <span class="text-sm text-gray-600">⭐ ${p.rating}</span>
                    </td>
                    <td class="px-4 py-4 hidden lg:table-cell">
                        ${p.popular
                            ? `<span class="bg-green-100 text-green-600 text-xs font-semibold px-3 py-1 rounded-full">Popular</span>`
                            : `<span class="bg-gray-100 text-gray-400 text-xs font-semibold px-3 py-1 rounded-full">Regular</span>`
                        }
                    </td>
                    <td class="px-6 py-4">
                        <div class="flex items-center justify-end gap-2">
                            <button class="edit-btn w-8 h-8 rounded-xl bg-blue-50 text-blue-400 hover:bg-blue-400 hover:text-white flex items-center justify-center duration-200 text-sm" data-id="${p.id}" title="Edit">
                                <i class="fa-solid fa-pen-to-square pointer-events-none"></i>
                            </button>
                            <button class="delete-btn w-8 h-8 rounded-xl bg-red-50 text-red-400 hover:bg-red-400 hover:text-white flex items-center justify-center duration-200 text-sm" data-id="${p.id}" title="Delete">
                                <i class="fa-solid fa-trash pointer-events-none"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join("")
        }
    }

    // Open / close modal
    function openModal() {
        backdrop.classList.remove("opacity-0", "pointer-events-none")
        setTimeout(() => {
            modal.classList.remove("scale-95", "opacity-0")
        }, 10)
    }
    function closeModal() {
        modal.classList.add("scale-95", "opacity-0")
        setTimeout(() => {
            backdrop.classList.add("opacity-0", "pointer-events-none")
        }, 300)
        formError.classList.add("hidden")
        editingId = null
    }
    function openDeleteModal() {
        deleteBackdrop.classList.remove("opacity-0", "pointer-events-none")
        setTimeout(() => deleteModal.classList.remove("scale-95", "opacity-0"), 10)
    }
    function closeDeleteModal() {
        deleteModal.classList.add("scale-95", "opacity-0")
        setTimeout(() => deleteBackdrop.classList.add("opacity-0", "pointer-events-none"), 300)
        deleteTargetId = null
    }

    // Populate form
    function fillForm(p = null) {
        document.getElementById("f-name").value = p?.name || ""
        document.getElementById("f-category").value = p?.category || CATEGORIES[0]
        document.getElementById("f-price").value = p?.price || ""
        document.getElementById("f-rating").value = p?.rating || ""
        document.getElementById("f-image").value = p?.image || ""
        document.getElementById("f-description").value = p?.description || ""
        popularCb.checked = p?.popular || false
        popularLabel.textContent = popularCb.checked ? "Yes" : "No"
    }

    // popular toggle label
    popularCb.addEventListener("change", () => {
        popularLabel.textContent = popularCb.checked ? "Yes" : "No"
    })

    // ADD button
    document.getElementById("add-product-btn").addEventListener("click", () => {
        editingId = null
        modalTitle.textContent = "Add Product"
        fillForm()
        openModal()
    })

    // Delegate edit / delete clicks
    tbody.addEventListener("click", (e) => {
        const editBtn = e.target.closest(".edit-btn")
        const deleteBtn = e.target.closest(".delete-btn")

        if (editBtn) {
            const id = Number(editBtn.dataset.id)
            const product = products.find(p => p.id === id)
            if (!product) return
            editingId = id
            modalTitle.textContent = "Edit Product"
            fillForm(product)
            openModal()
        }

        if (deleteBtn) {
            const id = Number(deleteBtn.dataset.id)
            const product = products.find(p => p.id === id)
            if (!product) return
            deleteTargetId = id
            deleteNameEl.textContent = `"${product.name}" will be permanently removed.`
            openDeleteModal()
        }
    })

    // Save
    document.getElementById("modal-save").addEventListener("click", async () => {
        const name = document.getElementById("f-name").value.trim()
        const category = document.getElementById("f-category").value
        const price = parseFloat(document.getElementById("f-price").value)
        const rating = parseFloat(document.getElementById("f-rating").value) || 5.0
        const image = document.getElementById("f-image").value.trim() || "Assets/cookie.jpg"
        const description = document.getElementById("f-description").value.trim()
        const popular = popularCb.checked

        if (!name || !category || isNaN(price) || price < 0) {
            formError.textContent = "Please fill in Name, Category and a valid Price."
            formError.classList.remove("hidden")
            return
        }

        const data = { name, category, price, rating: Math.min(5, Math.max(0, rating)), image, description, popular }
        const saveBtn = document.getElementById("modal-save")
        saveBtn.disabled = true
        saveBtn.innerHTML = "Saving..."

        try {
            if (editingId) {
                await updateProduct(editingId, data)
            } else {
                await createProduct(data)
            }
            await loadProducts()
            closeModal()
        } catch (err) {
            console.error('Admin save failed', err)
            formError.textContent = "Could not save. Is json-server running?"
            formError.classList.remove("hidden")
        } finally {
            saveBtn.disabled = false
            saveBtn.innerHTML = "Save Product"
        }
    })

    // Delete confirm
    document.getElementById("delete-confirm").addEventListener("click", async () => {
        if (deleteTargetId !== null) {
            try {
                await deleteProduct(deleteTargetId)
                closeDeleteModal()
                await loadProducts()
            } catch (err) {
                console.error('Admin delete failed', err)
            }
        }
    })

    // Close buttons
    document.getElementById("modal-close").addEventListener("click", closeModal)
    document.getElementById("modal-cancel").addEventListener("click", closeModal)
    document.getElementById("delete-cancel").addEventListener("click", closeDeleteModal)
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal() })
    deleteBackdrop.addEventListener("click", (e) => { if (e.target === deleteBackdrop) closeDeleteModal() })

    // Search & filter
    searchInput.addEventListener("input", renderTable)
    filterSelect.addEventListener("change", renderTable)

    // Logout
    document.getElementById("logout-btn").addEventListener("click", () => {
        clearSession()
        navigate("/login")
    })

    renderTable()
}