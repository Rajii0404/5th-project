const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {

    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<h2>Your cart is empty 🛒</h2>";
        totalPrice.innerHTML = "";
        return;
    }

    cart.forEach((item, index) => {

        if (!item.quantity) item.quantity = 1;

        total += item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="card">

            <img src="${item.image}" alt="${item.name}">

            <h3>${item.name}</h3>

            <p>₹${item.price}</p>

            <div style="display:flex;justify-content:center;gap:10px;margin:15px;">
                <button onclick="decrease(${index})">-</button>

                <span style="font-size:20px;">${item.quantity}</span>

                <button onclick="increase(${index})">+</button>
            </div>

            <button onclick="removeItem(${index})">
                Remove
            </button>

        </div>

        `;
    });

    totalPrice.innerHTML = `Total : ₹${total}`;

    saveCart();
}

function increase(index) {
    cart[index].quantity++;
    loadCart();
}

function decrease(index) {

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    }

    loadCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    loadCart();
}

loadCart();