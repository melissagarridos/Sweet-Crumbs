import { products } from '../products.js'

const cart = []

export function initCart() {
    const cartCount   = document.getElementById("cart-count")
    const toast       = document.getElementById("toast")
    const cartSidebar = document.getElementById("cart-sidebar")
    const cartOverlay = document.getElementById("cart-overlay")
    const cartButton  = document.getElementById("cart")
    const closeCartBtn = document.getElementById("close-cart")
    const cartItems   = document.getElementById("cart-items")
    const cartTotal   = document.getElementById("cart-total")
    const checkoutBtn = document.getElementById("checkout-btn")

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
                    <button class="decrease text-lg w-7 h-7 rounded-full bg-pink-100 text-pink-500 font-bold flex items-center justify-center hover:bg-pink-200 transition" data-id="${item.id}">−</button>
                    <span class="text-sm font-semibold w-4 text-center">${item.quantity}</span>
                    <button class="increase text-lg w-7 h-7 rounded-full bg-pink-400 text-white font-bold flex items-center justify-center hover:bg-pink-500 transition" data-id="${item.id}">+</button>
                </div>
            </div>
        `).join("")
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
        cartTotal.textContent = total.toFixed(2)
    }

    // ADD TO CART
    document.addEventListener("click", (e) => {
        if (e.target.classList.contains("add-to-cart")) {
            const productId = Number(e.target.dataset.id)
            const product = products.find(item => item.id === productId)
            const existing = cart.find(item => item.id === productId)
            if (existing) {
                existing.quantity += 1
            } else {
                cart.push({ ...product, quantity: 1 })
            }
            showToast(`${product.name} added to cart`)
            updateCartCount()
            renderCart()
        }
    })

    // INCREASE / DECREASE
    cartItems.addEventListener("click", (e) => {
        const id = Number(e.target.dataset.id)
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

    function showToast(message) {
        toast.textContent = message
        toast.classList.remove("opacity-0")
        toast.classList.add("opacity-100")
        setTimeout(() => {
            toast.classList.remove("opacity-100")
            toast.classList.add("opacity-0")
        }, 1000)
    }

    // OPEN / CLOSE CART
    cartButton.addEventListener("click", () => {
        cartSidebar.classList.remove("translate-x-full")
        cartOverlay.classList.remove("opacity-0", "pointer-events-none")
    })
    closeCartBtn.addEventListener("click", () => {
        cartSidebar.classList.add("translate-x-full")
        cartOverlay.classList.add("opacity-0", "pointer-events-none")
    })
    cartOverlay.addEventListener("click", () => {
        cartSidebar.classList.add("translate-x-full")
        cartOverlay.classList.add("opacity-0", "pointer-events-none")
    })

    checkoutBtn.addEventListener("click", () => {
        alert("Checkout total: $" + cartTotal.textContent)
    })
}
