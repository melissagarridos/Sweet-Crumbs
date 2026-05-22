import { products } from "./products.js";

const cart = [];

const cartCount = document.getElementById("cart-count");

document.addEventListener("click", (e) => {

    if (e.target.classList.contains("add-to-cart")) {

        const productId = Number(e.target.dataset.id);

        const product = products.find(
            item => item.id === productId
        );

        cart.push(product);

        showToast(`${product.name} added to cart`);

        // UPDATE COUNTER
        cartCount.textContent = cart.length;

        console.log(cart);


    }

});

const toast = document.getElementById("toast");

function showToast(message) {

    toast.textContent = message;

    toast.classList.remove("opacity-0");

    toast.classList.add("opacity-100");

    setTimeout(() => {

        toast.classList.remove("opacity-100");

        toast.classList.add("opacity-0");

    }, 1000);
}


const cartSidebar = document.getElementById("cart-sidebar");

const cartOverlay = document.getElementById("cart-overlay");

const cartButton = document.getElementById("cart");

const closeCart = document.getElementById("close-cart");

const cartItems = document.getElementById("cart-items");

const cartTotal = document.getElementById("cart-total");


function showCart(){
    cartButton.addEventListener("click", ()=>{
        console.log(cart)
    })
}

showCart()
// OPEN CART
function openCart() {
    
    cartSidebar.classList.remove("translate-x-full");
  
    cartOverlay.classList.remove(
        "opacity-0",
        "pointer-events-none"
    );
}

// CLOSE CART
function closeCartSidebar() {

    cartSidebar.classList.add("translate-x-full");

    cartOverlay.classList.add(
        "opacity-0",
        "pointer-events-none"
    );

}

// EVENTS
cartButton.addEventListener("click", openCart);

closeCart.addEventListener("click", closeCartSidebar);

cartOverlay.addEventListener("click", closeCartSidebar);