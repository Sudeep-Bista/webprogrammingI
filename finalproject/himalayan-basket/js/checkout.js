
document.addEventListener("DOMContentLoaded", function () {

    const cart = getCart();

    const checkoutEmpty = document.getElementById("checkout-empty");
    const checkoutContent = document.getElementById("checkout-content");

    if (cart.length === 0) {
        checkoutEmpty.classList.remove("d-none");
        checkoutContent.classList.add("d-none");
        return;
    }

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    const delivery = subtotal >= 2000 ? 0 : 100;
    const grandTotal = subtotal + delivery;

    const itemsContainer = document.getElementById("checkout-items");

    cart.forEach(item => {

        const row = document.createElement("div");

        row.className = "checkout-item";

        row.innerHTML = `
            <span>${item.name} × ${item.quantity}</span>
            <strong>Rs. ${item.price * item.quantity}</strong>
        `;

        itemsContainer.appendChild(row);

    });

    document.getElementById("checkout-subtotal").textContent =
        "Rs. " + subtotal;

    document.getElementById("checkout-delivery").textContent =
        delivery === 0 ? "FREE" : "Rs. " + delivery;

    document.getElementById("checkout-total").textContent =
        "Rs. " + grandTotal;


    

    const form = document.getElementById("checkout-form");

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const customerName =
            document.getElementById("customer-name").value.trim();

        const customerEmail =
            document.getElementById("customer-email").value.trim();

        const payment =
            document.querySelector('input[name="payment"]:checked').value;

        
        const orderNumber =
            "HB" + Date.now().toString().slice(-8);

        const order = {
            orderNumber: orderNumber,
            customer: customerName,
            email: customerEmail,
            payment: payment,
            items: cart,
            subtotal: subtotal,
            delivery: delivery,
            total: grandTotal,
            date: new Date().toISOString()
        };

        
        localStorage.setItem(
            "himalayanLastOrder",
            JSON.stringify(order)
        );

        
        clearCart();

        
        checkoutContent.classList.add("d-none");

        document.getElementById("order-success")
            .classList.remove("d-none");

        document.getElementById("order-message").textContent =
            `Thank you, ${customerName}! Your order has been recorded successfully.`;

        document.getElementById("order-number").textContent =
            "Order Reference: " + orderNumber;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});
