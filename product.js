console.log("PRODUCT JS LOADED");

document.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");

    console.log("CATEGORY:", category);

    const products = document.querySelectorAll(".product");
    const result = document.getElementById("result");

    // ✅ Category mapping (professional names)
    const categoryNames = {
        "skin-care": "skin-care",
        "hair-care": "Hair Care",
        "beauty-tools": "Beauty Tools",
        "makeup-products": "Makeup-products",
        "organic-products": "Organi- Products",
        "body-care": "Body-Care",
        "ALL": "All"
    };

    // ✅ Heading set karna
    result.innerText = categoryNames[category] || "";

    // ✅ Product filter
    products.forEach((item) => {

        const itemCategory = item.getAttribute("data-category");

        if (!category || category === "all" || category === itemCategory) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

    });

});


// 🛒 ADD TO CART FUNCTION
function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let product = {
        productName: name,
        productPrice: price
    };

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    console.log("SAVED:", cart);

    alert(name + " added to cart ✅");
}
