function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        productName: name,
        productPrice: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart ✔️");
}

document.addEventListener("DOMContentLoaded", function () {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let container = document.getElementById("cart-items");
    let totalBox = document.getElementById("total");

    container.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = "<p>Cart empty</p>";
        totalBox.innerText = "Total: Rs 0";
        return;
    }

    cart.forEach((item, index) => {

        let div = document.createElement("div");

        div.innerHTML = `
            <p>${item.productName} - Rs ${item.productPrice}</p>
            <button onclick="removeItem(${index})">Remove</button>
            <hr>
        `;

        container.appendChild(div);

        total += Number(item.productPrice);
    });

    totalBox.innerText = "Total: Rs " + total;
});

function removeItem(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();
}

// 🚚 UPDATED PLACE ORDER (WITH SHIPPING INFO)
function placeOrder() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Cart empty!");
        return;
    }

    // 👇 SHIPPING INFO
    let name = prompt("Enter your name:");
    let phone = prompt("Enter your phone:");
    let address = prompt("Enter your address:");

    if (!name || !phone || !address) {
        alert("Shipping info required!");
        return;
    }

    let order = {
        id: Date.now(),
        date: new Date().toLocaleString(),

        items: cart,

        shipping: {
            name: name,
            phone: phone,
            address: address
        }
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");

    alert("Order placed ✔️");

    window.location.href = "product.html";
}