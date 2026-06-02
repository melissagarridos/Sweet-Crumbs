// ─── Cart ─────────────────────────────────────────────────────────────────────
// Carrito en memoria para visitors.
// Ya NO importa products.js — lee la info del producto desde el DOM (data-*).
// ──────────────────────────────────────────────────────────────────────────────

import { createOrder } from "../src/api.js"
import { getSession } from "../src/auth.js"

const cart = []   // [{ id, name, price, image, quantity }]

export function initCart() {
    const cartCount    = document.getElementById("cart-count")
    const toast        = document.getElementById("toast")
    const cartSidebar  = document.getElementById("cart-sidebar")
    const cartOverlay  = document.getElementById("cart-overlay")
    const cartButton   = document.getElementById("cart")
    const closeCartBtn = document.getElementById("close-cart")
    const cartItems    = document.getElementById("cart-items")
    const cartTotal    = document.getElementById("cart-total")
    const checkoutBtn  = document.getElementById("checkout-btn")

    // Protección: si algún elemento no existe salir silenciosamente
    if (!cartButton || !cartSidebar) return

    // ── Helpers ──────────────────────────────────────────────────────────────
    function updateCartCount() {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0)
        cartCount.textContent = total
    }

    function renderCart() {
        if (cart.length === 0) {
            cartItems.innerHTML = `<p class="text-center text-gray-400 mt-10">Your cart is empty 🛒</p>`
            cartTotal.textContent = "0.00"
            return
        }
        cartItems.innerHTML = cart.map(item => `
            <div class="flex items-center gap-3 py-3 border-b border-gray-100">
                <img src="${item.image}" alt="${item.name}" class="w-14 h-14 rounded-2xl object-cover flex-shrink-0">
                <div class="flex-1">
                    <p class="font-semibold text-sm">${item.name}</p>
                    <p class="text-pink-400 text-sm font-bold">$${item.price}</p>
                </div>
                <div class="flex items-center gap-2">
                    <button class="decrease text-lg w-7 h-7 rounded-full bg-pink-100 text-pink-500 font-bold flex items-center justify-center hover:bg-pink-200 transition"
                        data-id="${item.id}">−</button>
                    <span class="text-sm font-semibold w-4 text-center">${item.quantity}</span>
                    <button class="increase text-lg w-7 h-7 rounded-full bg-pink-400 text-white font-bold flex items-center justify-center hover:bg-pink-500 transition"
                        data-id="${item.id}">+</button>
                </div>
            </div>
        `).join("")
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
        cartTotal.textContent = total.toFixed(2)
    }

    function showToast(message) {
        if (!toast) return
        toast.textContent = message
        toast.classList.remove("opacity-0")
        toast.classList.add("opacity-100")
        setTimeout(() => {
            toast.classList.remove("opacity-100")
            toast.classList.add("opacity-0")
        }, 1500)
    }

    // ── ADD TO CART ───────────────────────────────────────────────────────────
    // Las tarjetas de visitor usan class="add-to-cart" con data-id, data-name,
    // data-price, data-image en el botón.
    document.addEventListener("click", (e) => {
        const btn = e.target.closest(".add-to-cart")
        if (!btn) return

        const id    = Number(btn.dataset.id)
        const name  = btn.dataset.name  || "Product"
        const price = Number(btn.dataset.price) || 0
        const image = btn.dataset.image || ""

        const existing = cart.find(item => item.id === id)
        if (existing) {
            existing.quantity += 1
        } else {
            cart.push({ id, name, price, image, quantity: 1 })
        }
        showToast(`${name} added to cart`)
        updateCartCount()
        renderCart()
    })

    // ── INCREASE / DECREASE ───────────────────────────────────────────────────
    cartItems.addEventListener("click", (e) => {
        const id   = Number(e.target.dataset.id)
        const item = cart.find(i => i.id === id)
        if (!item) return
        if (e.target.classList.contains("increase")) item.quantity += 1
        if (e.target.classList.contains("decrease")) {
            item.quantity -= 1
            if (item.quantity === 0) cart.splice(cart.indexOf(item), 1)
        }
        updateCartCount()
        renderCart()
    })

    // ── OPEN / CLOSE ──────────────────────────────────────────────────────────
    function closeCart() {
        cartSidebar.classList.add("translate-x-full")
        cartOverlay.classList.add("opacity-0", "pointer-events-none")
    }

    // Iniciar con el carrito renderizado para que el panel muestre el estado vacío al abrirse.
    updateCartCount()
    renderCart()

    cartButton.addEventListener("click", () => {
        renderCart()
        cartSidebar.classList.remove("translate-x-full")
        cartOverlay.classList.remove("opacity-0", "pointer-events-none")
    })
    closeCartBtn.addEventListener("click", closeCart)
    cartOverlay.addEventListener("click", closeCart)

    checkoutBtn.addEventListener("click", async () => {
        if (cart.length === 0) { showToast("Your cart is empty!"); return }
        
        const session = getSession()
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
        
        try {
            const order = {
                userId: session.id,
                username: session.username,
                items: cart.map(item => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    image: item.image.startsWith('/') ? item.image : `/${item.image}`
                })),
                total: parseFloat(total.toFixed(2)),
                date: new Date().toISOString(),
                status: "completed"
            }
            
            await createOrder(order)
            showToast("Order placed successfully! 🎉")
            cart.length = 0
            updateCartCount()
            renderCart()
            setTimeout(() => closeCart(), 1500)
        } catch (err) {
            console.error("Error creating order:", err)
            showToast("Failed to place order. Try again.")
        }
    })
}
