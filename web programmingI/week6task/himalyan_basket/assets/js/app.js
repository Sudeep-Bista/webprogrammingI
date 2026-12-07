


const products = [

    {
        id: 1,
        name: "Masoor Dal",
        category: "Lentils",
        price: 180,
        unit: "1 kg",
        image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=700&q=80",
        description: "High-quality red lentils, perfect for traditional Nepali dal, soups and everyday meals."
    },

    {
        id: 2,
        name: "Black Timur",
        category: "Spices",
        price: 250,
        unit: "100 g",
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80",
        description: "A distinctive Himalayan spice with a citrus-like aroma, commonly used in Nepali cooking."
    },

    {
        id: 3,
        name: "Basmati Rice",
        category: "Grains",
        price: 220,
        unit: "1 kg",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80",
        description: "Fragrant long-grain rice suitable for everyday meals and special occasions."
    },

    {
        id: 4,
        name: "Mixed Beans",
        category: "Lentils",
        price: 200,
        unit: "1 kg",
        image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=700&q=80",
        description: "A nutritious mixture of beans for curries, soups and traditional meals."
    },

    {
        id: 5,
        name: "Turmeric Powder",
        category: "Spices",
        price: 120,
        unit: "200 g",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5c6_fIq0BoTjJjYQ86SotyEo0E5RQzermsczxsdkRpChTx6DN6x99HvY&s=10",
        description: "Aromatic turmeric powder that adds colour and flavour to everyday dishes."
    },

    {
        id: 6,
        name: "Mustard Oil",
        category: "Essentials",
        price: 320,
        unit: "1 L",
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=700&q=80",
        description: "A traditional kitchen staple used in a variety of South Asian recipes."
    },

    {
        id: 7,
        name: "Chana Dal",
        category: "Lentils",
        price: 190,
        unit: "1 kg",
        image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=700&q=80",
        description: "Split chickpeas with a delicious nutty flavour, perfect for dal and snacks."
    },

    {
        id: 8,
        name: "Jeera (Cumin)",
        category: "Spices",
        price: 140,
        unit: "100 g",
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80",
        description: "Aromatic cumin seeds that bring warmth and depth to traditional cooking."
    }

];




function formatPrice(price) {
    return "Rs. " + Number(price).toLocaleString("en-IN");
}



function getCart() {

    try {
        return JSON.parse(
            localStorage.getItem("himalayanCart") || "[]"
        );
    } catch (error) {
        return [];
    }

}


function saveCart(cart) {

    localStorage.setItem(
        "himalayanCart",
        JSON.stringify(cart)
    );

    updateCartCount();

}


function updateCartCount() {

    const cart = getCart();

    const total = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = total;
    });

}


function notify(message) {

    let notification = document.getElementById("siteNotice");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "siteNotice";
        notification.className = "toast-notice";

        notification.setAttribute("role", "status");

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(window.notificationTimer);

    window.notificationTimer = setTimeout(() => {
        notification.classList.remove("show");
    }, 2000);

}




function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;

    const cart = getCart();

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            id: productId,
            quantity: 1
        });

    }

    saveCart(cart);

    notify(product.name + " added to your cart!");

}




function productCard(product) {

    return `

        <div class="col-6 col-md-4 col-lg-3">

            <div class="product-card h-100">

                <a href="product-detail.html?id=${product.id}">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy">

                </a>

                <div class="card-body">

                    <small class="text-success fw-bold">
                        ${product.category}
                    </small>

                    <h5 class="mt-2">

                        <a
                            href="product-detail.html?id=${product.id}"
                            class="text-dark text-decoration-none">

                            ${product.name}

                        </a>

                    </h5>

                    <p class="product-price mb-2">
                        ${formatPrice(product.price)}
                    </p>

                    <small class="text-secondary">
                        ${product.unit}
                    </small>

                    <button
                        class="btn btn-outline-success btn-sm w-100 mt-3"
                        onclick="addToCart(${product.id})">

                        <i class="bi bi-cart-plus"></i>
                        Add to Cart

                    </button>

                </div>

            </div>

        </div>

    `;

}




function displayFeaturedProducts() {

    const container = document.getElementById(
        "featuredProducts"
    );

    if (!container) return;

    container.innerHTML = products
        .slice(0, 4)
        .map(productCard)
        .join("");

}




function displayAllProducts(list = products) {

    const container = document.getElementById("allProducts");

    if (!container) return;

    const categoryIds = {
        Lentils: "lentils",
        Spices: "spices",
        Grains: "grains",
        Essentials: "essentials"
    };

    const seen = new Set();

    container.innerHTML = list.map(product => {

        const categoryId = categoryIds[product.category];

        const anchorId = seen.has(product.category)
            ? ""
            : categoryId;

        seen.add(product.category);

        return `
            <div class="col-6 col-md-4 col-lg-3"
                 ${anchorId ? `id="${anchorId}"` : ""}>
                <div class="product-card h-100">
                    <a href="product-detail.html?id=${product.id}">
                        <img src="${product.image}"
                             alt="${product.name}"
                             loading="lazy">
                    </a>
                    <div class="card-body">
                        <small class="text-success fw-bold">
                            ${product.category}
                        </small>
                        <h5 class="mt-2">
                            <a href="product-detail.html?id=${product.id}"
                               class="text-dark text-decoration-none">
                                ${product.name}
                            </a>
                        </h5>
                        <p class="product-price mb-1">
                            ${formatPrice(product.price)}
                        </p>
                        <small class="text-secondary">${product.unit}</small>
                        <button class="btn btn-outline-success btn-sm w-100 mt-3"
                                onclick="addToCart(${product.id})">
                            <i class="bi bi-cart-plus"></i>
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;

    }).join("");

    const noProducts = document.getElementById("noProducts");

    if (noProducts) {
        noProducts.classList.toggle("d-none", list.length !== 0);
    }

}




function setupProductFilters() {

    const search = document.getElementById("productSearch");

    const category = document.getElementById("categoryFilter");

    const sort = document.getElementById("sortProducts");


    function filterProducts() {

        let filtered = [...products];

        // Search
        const searchValue = search.value.toLowerCase().trim();

        if (searchValue) {

            filtered = filtered.filter(product => {

                return (
                    product.name.toLowerCase().includes(searchValue) ||
                    product.category.toLowerCase().includes(searchValue)
                );

            });

        }


       
        if (category.value !== "all") {

            filtered = filtered.filter(product => {

                return product.category === category.value;

            });

        }


        
        if (sort.value === "low") {

            filtered.sort((a, b) => a.price - b.price);

        }

        else if (sort.value === "high") {

            filtered.sort((a, b) => b.price - a.price);

        }

        else if (sort.value === "name") {

            filtered.sort((a, b) => a.name.localeCompare(b.name));

        }


        displayAllProducts(filtered);
        const search = document.getElementById("productSearch");
        const category = document.getElementById("categoryFilter");
        const sort = document.getElementById("sortProducts");

        if (!search || !category || !sort) return;

    }


    search.addEventListener("input", filterProducts);

    category.addEventListener("change", filterProducts);

    sort.addEventListener("change", filterProducts);

    
}




function displayProductDetails() {

    const container = document.getElementById("productDetail");

    if (!container) return;

    const params = new URLSearchParams(window.location.search);

    const productId = Number(params.get("id"));

    const product = products.find(
        item => item.id === productId
    );

    if (!product) {

        container.innerHTML = `
            <div class="text-center py-5">
                <h2>Product Not Found</h2>
                <p class="text-secondary">
                    Sorry, this product does not exist.
                </p>
                <a href="products.html" class="btn btn-success">
                    Browse Products
                </a>
            </div>
        `;

        return;

    }


    container.innerHTML = `

        <div class="row align-items-center g-5">

            <div class="col-md-6">

                <img
                    src="${product.image}"
                    class="img-fluid rounded-4 shadow"
                    alt="${product.name}">

            </div>

            <div class="col-md-6">

                <span class="badge bg-success-subtle text-success">
                    ${product.category}
                </span>

                <h1 class="fw-bold mt-3">
                    ${product.name}
                </h1>

                <h3 class="text-success mt-3">
                    ${formatPrice(product.price)}
                </h3>

                <p class="text-secondary">
                    ${product.description}
                </p>

                <p>
                    <i class="bi bi-check-circle-fill text-success"></i>
                    In Stock
                </p>

                <p>
                    <strong>Unit:</strong> ${product.unit}
                </p>

                <button
                    class="btn btn-success btn-lg"
                    onclick="addToCart(${product.id})">

                    <i class="bi bi-cart-plus"></i>
                    Add to Cart

                </button>

                <a href="cart.html"
                   class="btn btn-outline-dark btn-lg ms-2">

                    View Cart

                </a>

            </div>

        </div>

    `;

}



function displayCart() {

    const container = document.getElementById("cartContents");

    if (!container) return;

    const cart = getCart();


    
    if (cart.length === 0) {

        container.innerHTML = `

            <div class="text-center py-5">

                <i class="bi bi-cart-x display-1 text-secondary"></i>

                <h3 class="mt-3">Your Cart is Empty</h3>

                <p class="text-secondary">
                    You haven't added any products yet.
                </p>

                <a href="products.html" class="btn btn-success">
                    Start Shopping
                </a>

            </div>

        `;

        return;

    }


    let subtotal = 0;


    const cartItems = cart.map(item => {

        const product = products.find(
            p => p.id === item.id
        );

        if (!product || !Number.isInteger(item.quantity) || item.quantity < 1) {
            return "";
        }

        const itemTotal = product.price * item.quantity;

        subtotal += itemTotal;


        return `

            <div class="cart-item row align-items-center g-3">

                <div class="col-3 col-md-2">

                    <img
                        src="${product.image}"
                        class="img-fluid rounded"
                        alt="${product.name}">

                </div>

                <div class="col-9 col-md-4">

                    <h6 class="fw-bold mb-1">
                        ${product.name}
                    </h6>

                    <small class="text-secondary">
                        ${formatPrice(product.price)} / ${product.unit}
                    </small>

                </div>

                <div class="col-6 col-md-3">

                    <div class="d-flex align-items-center gap-2">

                        <button
                            class="btn btn-sm btn-outline-secondary"
                            onclick="changeQuantity(${product.id}, -1)">
                            −
                        </button>

                        <span class="fw-bold">
                            ${item.quantity}
                        </span>

                        <button
                            class="btn btn-sm btn-outline-secondary"
                            onclick="changeQuantity(${product.id}, 1)">
                            +
                        </button>

                    </div>

                </div>

                <div class="col-6 col-md-3 text-end">

                    <strong>
                        ${formatPrice(itemTotal)}
                    </strong>

                    <button
                        class="btn btn-sm text-danger"
                        onclick="removeFromCart(${product.id})"
                        aria-label="Remove ${product.name}">

                        <i class="bi bi-trash"></i>

                    </button>

                </div>

            </div>

        `;

    }).join("");


    container.innerHTML = `

        <div class="row g-4">

            <div class="col-lg-8">

                ${cartItems}

                <a href="products.html"
                   class="btn btn-outline-success mt-4">

                    <i class="bi bi-arrow-left"></i>
                    Continue Shopping

                </a>

            </div>


            <div class="col-lg-4">

                <div class="bg-light rounded-4 p-4">

                    <h4 class="fw-bold mb-4">
                        Order Summary
                    </h4>

                    <div class="d-flex justify-content-between mb-3">

                        <span>Subtotal</span>

                        <strong>
                            ${formatPrice(subtotal)}
                        </strong>

                    </div>

                    <div class="d-flex justify-content-between mb-3">

                        <span>Delivery</span>

                        <span class="text-secondary">
                            Not calculated
                        </span>

                    </div>

                    <hr>

                    <div class="d-flex justify-content-between mb-4">

                        <strong>Total</strong>

                        <strong class="text-success fs-5">
                            ${formatPrice(subtotal)}
                        </strong>

                    </div>

                    <button
                        class="btn btn-success btn-lg w-100"
                        onclick="checkoutDemo()">

                        Proceed to Checkout

                    </button>

                    <small class="text-secondary d-block mt-3">
                        Demo only. No real payment is processed.
                    </small>

                </div>

            </div>

        </div>

    `;

}




function changeQuantity(productId, change) {

    const cart = getCart();

    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity += change;

    const updatedCart = cart.filter(
        product => product.quantity > 0
    );

    saveCart(updatedCart);

    displayCart();

}




function removeFromCart(productId) {

    const updatedCart = getCart().filter(
        item => item.id !== productId
    );

    saveCart(updatedCart);

    displayCart();

    notify("Product removed from cart.");

}




function checkoutDemo() {

    notify(
        "This is a frontend demo. Payment is not connected yet."
    );

}




function setupContactForm() {

    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!form.checkValidity()) {

            form.reportValidity();

            return;

        }

        const name = document.getElementById("name").value.trim();

        const message = document.getElementById("formMessage");

        message.className = "mt-3 alert alert-success";

        message.textContent =
            `Thank you, ${name}! Your message was submitted in this demo.`;

        form.reset();

    });

}




document.addEventListener("DOMContentLoaded", function() {

    updateCartCount();

    displayFeaturedProducts();

    displayAllProducts();

    setupProductFilters();

    displayProductDetails();

    displayCart();

    setupContactForm();

});
