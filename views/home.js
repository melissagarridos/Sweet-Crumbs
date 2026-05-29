import { initMenu } from './menu.js'
import { initCart } from './cart.js'
import { initCategories } from './categories.js'

export function renderHome() {
    const app = document.getElementById("app")
    app.innerHTML = `
        <main class="max-w-md md:max-w-4xl lg:max-w-6xl mx-auto min-h-screen md:px-8">

            <!-- CITY -->
            <div class="py-2 px-4">
                <i class="fa-solid fa-location-dot"></i>
                <span class="text-sm">Barranquilla</span>
            </div>

            <!-- WELCOME -->
            <section class="flex justify-between items-center px-4">
                <div class="font-bold">
                    <span>Welcome Back!</span>
                </div>
                <div id="cart" class="relative text-2xl text-pink-400 hover:bg-pink-400 hover:text-white duration-300 ease-in rounded-full p-5 w-14 h-14 flex items-center justify-center cursor-pointer">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <span id="cart-count" class="absolute -top-1 -right-1 bg-pink-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">0</span>
                </div>
            </section>

            <!-- SEARCH BAR -->
            <div class="px-2">
                <section class="border border-gray-300 rounded-full py-3 px-2 w-full">
                    <i class="fa-solid fa-magnifying-glass" style="padding: 10px; color: rgb(230, 149, 191);"></i>
                    <input id="search-input" type="text" class="outline-none" placeholder="Search food...">
                </section>
            </div>

            <!-- CATEGORIES -->
            <section id="categories" class="flex md:grid md:grid-cols-6 lg:grid-cols-9 gap-5 overflow-x-auto w-full mt-5 md:overflow-visible scroll-smooth snap-x snap-mandatory p-4 scrollbar-thumb-pink-100/50">
                ${[
                    { id: "cupcakes",  emoji: "🧁",  label: "Cupcakes"   },
                    { id: "cakes",     emoji: "🎂",  label: "Cakes"      },
                    { id: "donuts",    emoji: "🍩",  label: "Donuts"     },
                    { id: "cookies",   emoji: "🍪",  label: "Cookies"    },
                    { id: "pancakes",  emoji: "🥞",  label: "Pancakes"   },
                    { id: "icecream",  emoji: "🍦",  label: "Ice Cream"  },
                    { id: "drinks",    emoji: "☕️", label: "Drinks"     },
                    { id: "chocolate", emoji: "🍫",  label: "Chocolate"  },
                    { id: "everything",emoji: "🎀",  label: "All Products"},
                ].map(cat => `
                    <button class="category flex flex-col items-center gap-1.5 cursor-pointer flex-shrink-0" id="${cat.id}">
                        <div class="category-box w-[72px] h-[72px] bg-pink-50 rounded-[18px] flex items-center justify-center hover:bg-pink-200 transition-all duration-300 ease-in-out shadow-sm">
                            <span class="text-[32px] leading-none">${cat.emoji}</span>
                        </div>
                        <span class="font-semibold text-xs">${cat.label}</span>
                    </button>
                `).join("")}
            </section>

            <!-- RECOMMENDED -->
            <section id="featured" class="mt-5 pl-2 w-full">
                <div id="menu" class="flex items-center justify-between mb-5">
                    <h2 class="font-bold text-xl text-[#222] px-2">Recommended for you</h2>
                </div>
                <div id="cardcontainer"></div>
            </section>

            <!-- TOAST -->
            <div id="toast" class="fixed bottom-24 left-1/2 -translate-x-1/2 bg-pink-300 text-xs text-white px-6 py-3 rounded-full shadow-lg opacity-0 transition-all duration-300 pointer-events-none z-50">
                Added to cart 🛍️
            </div>

            <!-- BOTTOM NAVIGATION -->
            <nav id="bottommenu" class="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-xl border-t border-gray-200 px-4 py-4 z-50">
                <div class="max-w-md mx-auto flex items-center justify-around">
                    <button class="flex flex-col items-center gap-1 text-pink-400">
                        <i class="fa-solid fa-house text-xl"></i>
                        <span class="text-xs font-medium">Home</span>
                    </button>
                    <button class="flex flex-col items-center gap-1 text-gray-400 hover:text-pink-400 duration-300">
                        <i class="fa-solid fa-receipt text-xl"></i>
                        <span class="text-xs font-medium">Orders</span>
                    </button>
                    <button class="flex flex-col items-center gap-1 text-gray-400 hover:text-pink-400 duration-300">
                        <i class="fa-solid fa-user text-xl"></i>
                        <span class="text-xs font-medium">User</span>
                    </button>
                </div>
            </nav>

            <!-- CART OVERLAY -->
            <div id="cart-overlay" class="fixed inset-0 bg-black/40 opacity-0 pointer-events-none transition-all duration-300 z-40"></div>

            <!-- CART SIDEBAR -->
            <div id="cart-sidebar" class="fixed top-0 right-0 h-full w-full md:w-[420px] bg-white translate-x-full transition-all duration-300 z-50 flex flex-col">
                <div class="flex items-center justify-between p-6 border-b">
                    <h2 class="text-2xl font-bold">Your Cart 🛍️</h2>
                    <button id="close-cart" class="text-2xl hover:text-pink-400 duration-300">✕</button>
                </div>
                <div id="cart-items" class="flex-1 overflow-y-auto p-4 flex flex-col gap-4"></div>
                <div class="border-t p-6">
                    <div class="flex justify-between mb-4">
                        <span class="font-bold text-lg">Total</span>
                        <span id="cart-total" class="font-bold text-lg text-pink-400">$0</span>
                    </div>
                    <button id="checkout-btn" class="w-full bg-pink-400 hover:bg-pink-500 text-white py-4 rounded-2xl font-bold duration-300">Checkout</button>
                </div>
            </div>

        </main>
    `

    initMenu()
    initCart()
    initCategories()
}
