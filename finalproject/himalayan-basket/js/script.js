
document.addEventListener("DOMContentLoaded", function () {

    
    const year = document.getElementById("current-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    
    const newsletter = document.getElementById("newsletter-form");

    if (newsletter) {
        newsletter.addEventListener("submit", function (event) {
            event.preventDefault();

            const message = document.getElementById("newsletter-message");

            message.textContent =
                "Thank you! You have successfully subscribed.";

            message.style.color = "#1B5E20";
            message.style.fontWeight = "600";

            newsletter.reset();
        });
    }

    
    initializeShop();
    container.addEventListener("click", function(event) {
        const button = event.target.closest("[data-add-product]");
    
        if (button) {
            addToCart(Number(button.dataset.addProduct), 1);
        }
    });

    console.log("Himalayan Basket loaded successfully.");
});




function initializeShop() {

    const container = document.getElementById("product-container");

    if (!container || !window.HB_PRODUCTS) return;

    const searchInput = document.getElementById("product-search");
    const sortSelect = document.getElementById("sort-products");
    const priceRange = document.getElementById("price-range");
    const priceValue = document.getElementById("price-value");
    const clearButton = document.getElementById("clear-filters");
    const resultCount = document.getElementById("product-result-count");
    const noProducts = document.getElementById("no-products");

    const categoryInputs = document.querySelectorAll(
        'input[name="category"]'
    );

    let selectedCategory = "all";
    let maximumPrice = 600;

    
    function renderProducts() {

        let filtered = [...window.HB_PRODUCTS];

       
        const search = searchInput.value.toLowerCase().trim();

        if (search) {
            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(search) ||
                product.description.toLowerCase().includes(search)
            );
        }

        
        if (selectedCategory !== "all") {
            filtered = filtered.filter(
                product => product.category === selectedCategory
            );
        }

       
        filtered = filtered.filter(
            product => product.price <= maximumPrice
        );

        
        switch (sortSelect.value) {

            case "low":
                filtered.sort((a, b) => a.price - b.price);
                break;

            case "high":
                filtered.sort((a, b) => b.price - a.price);
                break;

            case "name":
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        
        resultCount.textContent =
            `Showing ${filtered.length} of ${window.HB_PRODUCTS.length} products`;

        noProducts.classList.toggle("d-none", filtered.length !== 0);

        
        container.innerHTML = "";

        
filtered.forEach(product => {

    const pages = {
        1: "masoor-dal.html",
        2: "basmati-rice.html",
        3: "timur.html",
        4: "gundruk.html",
        5: "nepali-tea.html"
    };

    const page = pages[product.id];

    const details = page
        ? `<a href="products/${page}" class="product-details-link">
               View Details <i class="bi bi-arrow-right"></i>
           </a>`
        : `<span class="product-details-link">
               Available in Shop
           </span>`;

    const column = document.createElement("div");

    column.className = "col-6 col-md-6 col-xl-4";

    column.innerHTML = `
        <div class="product-card shop-product-card">

            <div class="product-image">
                <span class="product-badge">In Stock</span>

                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

                <button class="quick-add"
                        aria-label="Add ${product.name} to cart"
                        data-add-product="${product.id}">
                    <i class="bi bi-plus-lg"></i>
                </button>
            </div>

            <div class="product-info">
                <small>${product.category.toUpperCase()}</small>

                <h5>${product.name}</h5>

                <div class="product-price">
                    Rs. ${product.price}
                    <span>/ ${product.unit}</span>
                </div>

                ${details}
            </div>

        </div>
    `;

    container.appendChild(column);

});


    }

    
    categoryInputs.forEach(input => {

        input.addEventListener("change", function () {
            selectedCategory = this.value;
            renderProducts();
        });

    });

    
    searchInput.addEventListener("input", renderProducts);

   
    sortSelect.addEventListener("change", renderProducts);

    
    priceRange.addEventListener("input", function () {

        maximumPrice = Number(this.value);
        priceValue.textContent = maximumPrice;

        renderProducts();

    });

    
    clearButton.addEventListener("click", function () {

        searchInput.value = "";
        sortSelect.value = "default";
        priceRange.value = 600;
        maximumPrice = 600;
        priceValue.textContent = "600";

        selectedCategory = "all";

        document.querySelector(
            'input[name="category"][value="all"]'
        ).checked = true;

        renderProducts();

    });

   
    const params = new URLSearchParams(window.location.search);
    const categoryFromUrl = params.get("category");

    if (categoryFromUrl) {

        const categoryInput = document.querySelector(
            `input[name="category"][value="${categoryFromUrl}"]`
        );

        if (categoryInput) {
            categoryInput.checked = true;
            selectedCategory = categoryFromUrl;
        }
    }

    
    renderProducts();

}



function getProductPage(id) {

    const pages = {
        1: "masoor-dal.html",
        2: "basmati-rice.html",
        3: "timur.html",
        4: "gundruk.html",
        5: "nepali-tea.html"
    };

    return pages[id] || "masoor-dal.html";
}
