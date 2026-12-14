
const CART_STORAGE_KEY = "himalayanCart";
const DELIVERY_CHARGE = 100;
const FREE_DELIVERY_LIMIT = 2000;

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function addToCart(productId, quantity = 1) {
    const product = (window.HB_PRODUCTS || []).find(
        item => item.id === Number(productId)
    );

    if (!product) {
        alert("Product not found!");
        return;
    }

    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    const cart = getCart();

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            unit: product.unit,
            quantity: qty
        });
    }

    saveCart(cart);
    alert(product.name + " added to your cart!");
}

function updateCartCount() {
    const count = getCart().reduce(
        (total, item) => total + item.quantity, 0
    );

    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = count;
    });
}

function changeQuantity(productId, amount) {
    const cart = getCart();

    const item = cart.find(
        product => product.id === Number(productId)
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        return removeFromCart(productId);
    }

    saveCart(cart);
}

function removeFromCart(productId) {
    const cart = getCart().filter(
        item => item.id !== Number(productId)
    );

    saveCart(cart);
}

function clearCart() {
    saveCart([]);
}

function renderCart() {
    const container = document.getElementById("cart-items");

    if (!container) return;

    const cart = getCart();

    const emptyMessage = document.getElementById("empty-cart");
    const cartContent = document.getElementById("cart-content");

    if (cart.length === 0) {
        emptyMessage.classList.remove("d-none");
        cartContent.classList.add("d-none");
        updateCartTotals(0);
        return;
    }

    emptyMessage.classList.add("d-none");
    cartContent.classList.remove("d-none");

    container.innerHTML = "";

    cart.forEach(item => {

        const row = document.createElement("div");

        row.className = "cart-item";

        row.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-details">
                <h6>${item.name}</h6>
                <p>Rs. ${item.price} / ${item.unit}</p>

                <div class="quantity-control">
                    <button data-action="minus" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button data-action="plus" data-id="${item.id}">+</button>
                </div>
            </div>

            <div class="cart-item-price">
                <strong>Rs. ${item.price * item.quantity}</strong>

                <button class="remove-item"
                        data-action="remove"
                        data-id="${item.id}">
                    <i class="bi bi-trash"></i> Remove
                </button>
            </div>
        `;

        container.appendChild(row);
    });

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    updateCartTotals(subtotal);
}

function updateCartTotals(subtotal) {
    const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_LIMIT
        ? 0 : DELIVERY_CHARGE;

    document.getElementById("cart-subtotal").textContent =
        "Rs. " + subtotal;

    document.getElementById("delivery-charge").textContent =
        delivery === 0 && subtotal > 0 ? "FREE" : "Rs. " + delivery;

    document.getElementById("cart-total").textContent =
        "Rs. " + (subtotal + delivery);
}

document.addEventListener("DOMContentLoaded", function() {

    updateCartCount();
    renderCart();

    const container = document.getElementById("cart-items");

    if (container) {

        container.addEventListener("click", function(event) {

            const button = event.target.closest("[data-action]");

            if (!button) return;

            const id = Number(button.dataset.id);
            const action = button.dataset.action;

            if (action === "plus") changeQuantity(id, 1);
            if (action === "minus") changeQuantity(id, -1);
            if (action === "remove") removeFromCart(id);

        });
    }

});
