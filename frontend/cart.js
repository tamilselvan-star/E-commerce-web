let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart(){

    let container = document.getElementById("cartContainer");
    container.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item, index) => {

        if(!item.quantity) item.quantity = 1;

        subtotal += item.price * item.quantity;

        container.innerHTML += `
        <div class="cart-card">
            <img src="${item.image}" />

            <div class="cart-info">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>

                <div class="qty-controls">
                    <button onclick="decreaseQty(${index})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="increaseQty(${index})">+</button>
                </div>

                <button onclick="removeItem(${index})" class="remove-btn">
                    Remove
                </button>
            </div>
        </div>
        `;
    });

    let total = subtotal + 40;

    document.getElementById("subtotal").innerText =
        "Subtotal: ₹" + subtotal;

    document.getElementById("totalAmount").innerText =
        "Total: ₹" + total;

    localStorage.setItem("cart", JSON.stringify(cart));
}

function increaseQty(i){
    cart[i].quantity++;
    displayCart();
}

function decreaseQty(i){
    if(cart[i].quantity > 1){
        cart[i].quantity--;
    }
    displayCart();
}

function removeItem(i){
    cart.splice(i,1);
    displayCart();
}

function clearCart(){
    localStorage.removeItem("cart");
    cart = [];
    displayCart();
}

displayCart();
