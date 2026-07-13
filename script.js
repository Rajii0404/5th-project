const container = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cartCount");

// Update Cart Count
function updateCartCount() {
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Display Products
function displayProducts(searchText = "") {

    container.innerHTML = "";

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchText.toLowerCase())
    );

    filteredProducts.forEach(product => {

        container.innerHTML += `
        <div class="card">

            <img src="${product.image}"
                 alt="${product.name}"
                 onclick="openPopup(${product.id})"
                 style="cursor:pointer;">

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

        </div>
        `;

    });

}

// Search
if (searchInput) {
    searchInput.addEventListener("input", function () {
        displayProducts(searchInput.value);
    });
}

// Filter
function filterProducts(category) {

    if (category === "All") {
        displayProducts(searchInput ? searchInput.value : "");
        return;
    }

    container.innerHTML = "";

    const filtered = products.filter(product => product.category === category);

    filtered.forEach(product => {

        container.innerHTML += `
        <div class="card">

            <img src="${product.image}"
                 alt="${product.name}"
                 onclick="openPopup(${product.id})"
                 style="cursor:pointer;">

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

        </div>
        `;

    });

}

// Add To Cart
function addToCart(id) {

    const selectedProduct = products.find(product => product.id === id);

    cart.push(selectedProduct);

    updateCartCount();

    alert(selectedProduct.name + " added to cart 🛒");

}

// Popup
function openPopup(id) {

    const product = products.find(p => p.id === id);

    document.getElementById("popupImage").src = product.image;
    document.getElementById("popupName").innerHTML = product.name;
    document.getElementById("popupPrice").innerHTML = "₹" + product.price;

    document.getElementById("popupBtn").onclick = function () {
        addToCart(id);
    };

    document.getElementById("popup").style.display = "flex";

}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

// Initial Load
updateCartCount();
displayProducts();