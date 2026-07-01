// ==========================
// SHOPPING CART
// ==========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==========================
// SAVE CART
// ==========================

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// ==========================
// UPDATE CART COUNT
// ==========================

function updateCartCount() {

    let count = 0;

    cart.forEach(item => {
        count += item.quantity;
    });

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.innerText = count;
    }
}

// ==========================
// ADD TO CART
// ==========================

function addToCart(name, price) {

    const product = cart.find(item => item.name === name);

    if (product) {

        product.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    saveCart();

    alert(name + " added to cart!");
}

// ==========================
// DISPLAY CART
// ==========================

function displayCart() {

    const cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<h2>Your Cart is Empty</h2>";

        document.getElementById("cart-total").innerText = "0";

        return;

    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="card">

            <h2>${item.name}</h2>

            <p>Price : $${item.price}</p>

            <p>

                Quantity :

                <button onclick="decreaseQty(${index})">-</button>

                <strong>${item.quantity}</strong>

                <button onclick="increaseQty(${index})">+</button>

            </p>

            <h3>

            Subtotal : $${item.price * item.quantity}

            </h3>

            <button onclick="removeItem(${index})">

            Remove

            </button>

        </div>

        `;

    });

    document.getElementById("cart-total").innerText = total;

}

// ==========================
// PAGE LOAD
// ==========================

updateCartCount();

displayCart();
// ==========================
// INCREASE QUANTITY
// ==========================

function increaseQty(index) {

    cart[index].quantity++;

    saveCart();

    displayCart();

}

// ==========================
// DECREASE QUANTITY
// ==========================

function decreaseQty(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }

    saveCart();

    displayCart();

}

// ==========================
// REMOVE ITEM
// ==========================

function removeItem(index) {

    if (confirm("Are you sure you want to remove this product?")) {

        cart.splice(index, 1);

        saveCart();

        displayCart();

    }

}

// ==========================
// CHECKOUT
// ==========================

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

    });

    alert(
        "Order Placed Successfully!\n\n" +
        "Total Amount: $" + total +
        "\n\nThank you for shopping with ShopEase!"
    );

    cart = [];

    saveCart();

    displayCart();

}

// ==========================
// CLEAR CART (OPTIONAL)
// ==========================

function clearCart() {

    if (confirm("Clear your cart?")) {

        cart = [];

        saveCart();

        displayCart();

    }

}

// ==========================
// INITIALIZE
// ==========================

window.onload = function () {

    updateCartCount();

    displayCart();

};