
document.addEventListener("DOMContentLoaded", function () {

    const productId = Number(document.body.dataset.productId);

    const product = window.HB_PRODUCTS.find(
        item => item.id === productId
    );

    const container = document.getElementById("product-detail");

    if (!product || !container) {
        container.innerHTML = "<h3>Product not found.</h3>";
        return;
    }

    document.title = product.name + " | Himalayan Basket";

    container.innerHTML = `
        <div class="row g-5 align-items-center">

            <div class="col-lg-6">
                <div class="detail-image">
                    <img src="${product.image}"
                         alt="${product.name}"
                         class="img-fluid">
                </div>
            </div>

            <div class="col-lg-6">

                <span class="section-subtitle">
                    ${product.category}
                </span>

                <h1 class="product-detail-title">
                    ${product.name}
                </h1>

                <div class="product-detail-price">
                    Rs. ${product.price}
                    <span>/ ${product.unit}</span>
                </div>

                <p class="text-secondary mt-3">
                    ${product.description}
                </p>

                <div class="availability">
                    <i class="bi bi-check-circle-fill"></i>
                    ${product.availability}
                </div>

                <div class="mt-4">

                    <label for="product-quantity" class="form-label">
                        Select Quantity
                    </label>

                    <div class="quantity-control">

                        <button type="button" id="decrease-quantity"
                                aria-label="Decrease quantity">
                            <i class="bi bi-dash"></i>
                        </button>

                        <input type="number"
                               id="product-quantity"
                               value="1"
                               min="1"
                               max="99">

                        <button type="button" id="increase-quantity"
                                aria-label="Increase quantity">
                            <i class="bi bi-plus"></i>
                        </button>

                    </div>

                </div>

                <button class="btn btn-brand btn-lg mt-4 w-100"
                        id="detail-add-cart">
                    <i class="bi bi-bag-plus me-2"></i>
                    Add to Cart
                </button>

                <a href="../shop.html"
                   class="btn btn-outline-brand mt-3 w-100">
                    <i class="bi bi-arrow-left me-2"></i>
                    Back to Shop
                </a>

                <hr class="my-4">

                <h5>Product Information</h5>

                <ul class="product-specifications">
                    <li><strong>Product:</strong> ${product.name}</li>
                    <li><strong>Category:</strong> ${product.category}</li>
                    <li><strong>Unit:</strong> ${product.unit}</li>
                    <li><strong>Price:</strong> Rs. ${product.price}</li>
                    <li><strong>Availability:</strong> ${product.availability}</li>
                </ul>

            </div>
        </div>

        <div class="related-products mt-5">
            <h3>You May Also Like</h3>
            <div class="row g-4 mt-2" id="related-products"></div>
        </div>
    `;

    
    const quantityInput = document.getElementById("product-quantity");

    document.getElementById("increase-quantity")
        .addEventListener("click", function () {
            quantityInput.value = Math.min(99, Number(quantityInput.value) + 1);
        });

    document.getElementById("decrease-quantity")
        .addEventListener("click", function () {
            quantityInput.value = Math.max(1, Number(quantityInput.value) - 1);
        });

    
    document.getElementById("detail-add-cart")
        .addEventListener("click", function () {

            const quantity = Math.max(
                1,
                Math.min(99, parseInt(quantityInput.value, 10) || 1)
            );

            addToCart(product.id, quantity);
        });

    
    const related = window.HB_PRODUCTS
        .filter(item => item.id !== product.id)
        .slice(0, 4);

    const relatedContainer = document.getElementById("related-products");

    related.forEach(item => {

        relatedContainer.innerHTML += `
            <div class="col-6 col-md-3">
                <div class="product-card">

                    <div class="product-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>

                    <div class="product-info">
                        <h5>${item.name}</h5>

                        <div class="product-price">
                            Rs. ${item.price}
                        </div>

                        <button class="btn btn-brand btn-sm w-100"
                                data-related-add="${item.id}">
                            Add to Cart
                        </button>
                    </div>

                </div>
            </div>
        `;
    });

    relatedContainer.addEventListener("click", function(event) {
        const button = event.target.closest("[data-related-add]");

        if (button) {
            addToCart(Number(button.dataset.relatedAdd), 1);
        }
    });

});
