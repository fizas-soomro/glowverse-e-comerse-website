
function goToProducts(category) {
      window.location.href = "Product.html?category=" + category;
    }
    function adminLogin() {

    let pass = prompt("Enter Admin Password:");

    if (pass === "1234") {
        window.location.href = "admin.html";
    } else {
        alert("Wrong Password ❌");
    }
}