
let cart = [];

function addToCart(name, price) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {

    let cartItems = document.getElementById("cartItems");

    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        let li = document.createElement("li");

        li.innerHTML = `
            ${item.name} - ₹${item.price}
            x ${item.quantity}
            = ₹${itemTotal}

            <button onclick="removeItem(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

function removeItem(index) {

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    updateCart();
}

function placeOrder() {

    if (cart.length === 0) {
        alert("Please add some food to your cart!");
        return;
    }

    let total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    alert(
        "Thank you for ordering!\n" +
        "Your total bill is ₹" + total
    );

    cart = [];

    updateCart();
}
