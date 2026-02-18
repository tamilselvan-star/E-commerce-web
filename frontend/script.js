function loadAll(){
    fetchProducts("http://localhost:5000/products");
}

function loadCategory(cat){
    fetchProducts(`http://localhost:5000/products/category/${cat}`);
}

function fetchProducts(url){
    fetch(url)
    .then(res => res.json())
    .then(data => {

        const container = document.getElementById("products");
        container.innerHTML = "";

        data.forEach(p => {
            container.innerHTML += `
            <div class="product">
                <img src="${p.image}" />
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <button onclick='addToCart(${JSON.stringify(p)})'>
Add To Cart
</button>

            </div>
            `;
        });
    });
}
function addToCart(product){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(product.name + " added to cart 🛒");
}
function goToCart(){
    window.location.href = "cart.html";
}


loadAll();
