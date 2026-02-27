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

    // Check if product already exists
    let existing = cart.find(item => item._id === product._id);

    if(existing){
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        product.quantity = 1;
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(product.name + " added to cart 🛒");
}

function goToCart(){
    window.location.href = "cart.html";
}
function loadCategory(cat){
    fetch(`http://localhost:5000/products/category/${cat}`)
    .then(res => res.json())
    .then(products => {

        let html = "";

        products.forEach(p => {
            html += `
            <div class="card">
                <img src="http://localhost:5000${p.image}">
                <h4>${p.name}</h4>
                <p>₹${p.price}</p>
                <button onclick="addToCart('${p.name}',${p.price},'http://localhost:5000${p.image}')">
                Add To Cart
                </button>
            </div>
            `;
        });

        document.getElementById("products").innerHTML = html;
    });
}

loadAll();