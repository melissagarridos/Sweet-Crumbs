
import { getProducts } from "../src/api.js"

export async function initMenu() {
    const cardContainer = document.getElementById("cardcontainer")

    function renderProducts(items) {
        if (!items.length) {
            cardContainer.innerHTML = `<p class="text-center text-gray-500 py-8">No products available.</p>`
            return
        }
        cardContainer.innerHTML = `
            <section class="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 overflow-x-auto md:overflow-visible scroll-smooth snap-x snap-mandatory pb-4 scrollbar-none">
                ${items.map(product => `
                    <div data-id="${product.id}" class="card ${product.category} min-w-[280px] max-w-[280px] bg-white rounded-3xl shadow-md overflow-hidden hover:scale-[1.02] duration-300 cursor-pointer snap-start flex-shrink-0">
                        <img src="${product.image}" alt="${product.name}" class="w-full h-44 md:h-56 lg:h-64 object-cover">
                        <div class="bg-white rounded-t-[35px] -mt-8 relative z-10 p-5 flex flex-col gap-2">
                            <div class="flex items-center justify-between">
                                <h3 class="font-bold text-lg">${product.name}</h3>
                                ${product.popular ? `<span class="bg-pink-200 text-pink-400 text-xs font-bold px-3 py-1 rounded-full">Popular</span>` : ""}
                            </div>
                            <p class="text-sm text-gray-500">${product.description}</p>
                            <div class="flex items-center justify-between mt-2">
                                <div class="flex items-center gap-3 text-sm text-gray-600">
                                    <span>⭐ ${product.rating}</span>
                                    <span class="font-bold">·</span>
                                    <span>$ ${product.price}</span>
                                </div>
                                <button class="add-to-cart text-2xl bg-pink-400 hover:bg-pink-500 duration-300 ease-in rounded-full w-10 h-10 flex items-center justify-center text-white"
                                    data-id="${product.id}"
                                    data-name="${product.name}"
                                    data-price="${product.price}"
                                    data-image="${product.image}">+</button>
                            </div>
                        </div>
                    </div>
                `).join("")}
            </section>
        `
    }

    let products = []
    try {
        products = await getProducts()
    } catch (err) {
        console.error('Error loading products from json-server', err)
    }

    renderProducts(products)

    // SEARCH
    const searchInput = document.getElementById("search-input")
    searchInput.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase().trim()
        const cards = document.querySelectorAll(".card")
        cards.forEach((card) => {
            const name = card.querySelector("h3").textContent.toLowerCase()
            const category = card.classList[1].toLowerCase()
            if (name.includes(query) || category.includes(query)) {
                card.classList.remove("hidden")
            } else {
                card.classList.add("hidden")
            }
        })
    })
}
