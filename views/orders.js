import { navigate } from "../router.js"
import { getSession } from "../src/auth.js"
import { getOrders } from "../src/api.js"

export async function renderOrders() {
    const session = getSession()
    if (!session || !session.id) {
        navigate("/login")
        return
    }

    const app = document.getElementById("app")
    app.innerHTML = `
        <main class="max-w-4xl mx-auto min-h-screen px-4 py-10">
            <div class="flex items-center justify-between mb-8">
                <div>
                    <h1 class="text-2xl font-bold text-gray-900">My Orders</h1>
                    <p class="text-sm text-gray-500">Review your recent purchases and order status.</p>
                </div>
                <div class="flex gap-2">
                    ${session.role === 'admin' ? `<button id="all-orders-btn" class="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gray-200 text-gray-900 hover:bg-gray-300 transition">
                        <i class="fa-solid fa-list"></i>
                        All Orders
                    </button>` : ''}
                    <button id="back-home" class="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-pink-400 text-white hover:bg-pink-500 transition">
                        <i class="fa-solid fa-arrow-left"></i>
                        Back to Home
                    </button>
                </div>
            </div>
            <div id="order-list" class="space-y-4"></div>
        </main>
    `

    document.getElementById("back-home").addEventListener("click", () => navigate("/dashboard"))
    
    if (session.role === 'admin') {
        const allOrdersBtn = document.getElementById("all-orders-btn")
        if (allOrdersBtn) {
            allOrdersBtn.addEventListener("click", async () => {
                orderList.innerHTML = `<div class="p-8 rounded-3xl bg-white shadow-sm text-gray-500 flex items-center justify-center">Loading all orders…</div>`
                try {
                    const allOrders = await getOrders()
                    console.log("All orders:", allOrders)
                    if (!allOrders?.length) {
                        orderList.innerHTML = `<div class="p-8 rounded-3xl bg-white shadow-sm text-center text-gray-500">No orders in system</div>`
                        return
                    }
                    renderOrderList(allOrders, orderList)
                } catch (err) {
                    orderList.innerHTML = `<div class="p-8 rounded-3xl bg-white shadow-sm text-center text-red-500">Error loading all orders</div>`
                    console.error(err)
                }
            })
        }
    }

    const orderList = document.getElementById("order-list")
    orderList.innerHTML = `<div class="p-8 rounded-3xl bg-white shadow-sm text-gray-500 flex items-center justify-center">Loading orders…</div>`

    function renderOrderList(orders, container) {
        if (!orders?.length) {
            container.innerHTML = `
                <div class="p-8 rounded-3xl bg-white shadow-sm text-center">
                    <div class="text-4xl mb-4">🛒</div>
                    <p class="text-lg font-semibold text-gray-900">No orders</p>
                </div>
            `
            return
        }
        
        container.innerHTML = orders.map(order => {
            const date = new Date(order.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })
            
            return `
                <article class="rounded-3xl bg-white shadow-sm border border-gray-200 p-6 space-y-4">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="text-lg font-semibold text-gray-900">Order #${order.id}</h2>
                            <p class="text-sm text-gray-500">${date} • ${order.username}</p>
                        </div>
                        <span class="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">${order.status}</span>
                    </div>
                    
                    <div class="border-t border-gray-200 pt-4 space-y-2">
                        ${order.items.map(item => {
                            const imgPath = item.image.startsWith('/') ? item.image : `/${item.image}`
                            return `
                                <div class="flex items-center justify-between gap-4">
                                    <div class="flex items-center gap-3 flex-1">
                                        <img src="${imgPath}" alt="${item.name}" class="w-12 h-12 rounded-lg object-cover" onerror="this.src='/Assets/placeholder.jpg'">
                                        <div>
                                            <p class="font-semibold text-sm text-gray-900">${item.name}</p>
                                            <p class="text-xs text-gray-500">Qty: ${item.quantity}</p>
                                        </div>
                                    </div>
                                    <span class="font-bold text-gray-900">$${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            `
                        }).join("")}
                    </div>
                    
                    <div class="border-t border-gray-200 pt-4 flex items-center justify-between">
                        <span class="font-bold text-gray-900">Total:</span>
                        <span class="text-lg font-bold text-pink-500">$${order.total.toFixed(2)}</span>
                    </div>
                </article>
            `
        }).join("")
    }

    try {
        // Obtener todas las órdenes y filtrar del lado del cliente
        const allOrders = await getOrders()
        console.log("Session ID:", session.id)
        console.log("All orders from server:", allOrders)
        
        if (!allOrders || !Array.isArray(allOrders)) {
            throw new Error("Invalid orders response")
        }
        
        // Filtrar órdenes del usuario actual
        const userOrders = allOrders.filter(order => order.userId === session.id)
        console.log("Filtered user orders:", userOrders)
        
        if (!userOrders.length) {
            orderList.innerHTML = `
                <div class="p-8 rounded-3xl bg-white shadow-sm text-center">
                    <div class="text-4xl mb-4">🛒</div>
                    <p class="text-lg font-semibold text-gray-900">No orders yet</p>
                    <p class="text-sm text-gray-500 mt-2">Browse the menu and place your first order.</p>
                    <p class="text-xs text-gray-400 mt-4">Debug: Your ID = ${session.id}, Total orders in system = ${allOrders.length}</p>
                </div>
            `
            return
        }

        renderOrderList(userOrders, orderList)
    } catch (err) {
        orderList.innerHTML = `
            <div class="p-8 rounded-3xl bg-white shadow-sm text-center text-red-500">
                <p class="font-semibold">Could not load orders.</p>
                <p class="text-sm mt-2">${err.message}</p>
            </div>
        `
        console.error(err)
    }
}

