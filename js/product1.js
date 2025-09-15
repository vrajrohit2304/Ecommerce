function delElement(index) {
    const cartData = JSON.parse(localStorage.getItem("cartData"));
    cartData.splice(index, 1); // Remove the item at the specified index
    localStorage.setItem("cartData", JSON.stringify(cartData));
    renderCart(); // Re-render the cart after deletion
    updateItemCount(); // Update item count after deletion
}

function updateItemCount() {
    const cartData = JSON.parse(localStorage.getItem("cartData"));
    const itemCount = cartData ? cartData.length : 0; // Get the count of items in the cart
    document.getElementById("count").textContent = itemCount; // Update the count in the UI
}

function renderCart() {
    const cartData = JSON.parse(localStorage.getItem("cartData"));
    let cartItemsHTML = "";

    if (cartData && cartData.length > 0) {
        cartItemsHTML = cartData.map((item, index) => `
            <div class="cart-item">
                <div class="row-div">
                    <div class="row-img">
                        <img class="rowing" src="${item.p_img}" >
                    </div>
                    <div class="name">
                        <span style="font-size:12px;">${item.p_Name}</span>
                        <span style="font-size:12px;">${item.p_Prise}</span>
                        <i class="fa-solid fa-trash" onclick="delElement(${index})"></i>
                    </div>
                </div>
            </div>
        `).join("");
    } else {
        cartItemsHTML = "<p>Your cart is empty. Please add items to your cart.</p>";
    }

    document.getElementById("renderCartData").innerHTML = cartItemsHTML;
    updateItemCount(); // Update item count after rendering
}

// Call renderCart initially to render the cart on page load
renderCart();