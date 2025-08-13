const products = [
    { name: "Inov-8 Trailtalon GTX", size: "9", color: "black", price: 130, img: "https://via.placeholder.com/200?text=Trailtalon+GTX" },
    { name: "Salomon Speedcross 6", size: "10", color: "blue", price: 115, img: "https://via.placeholder.com/200?text=Speedcross+6" },
    { name: "Adidas Terrex Agravic", size: "11", color: "grey", price: 100, img: "https://via.placeholder.com/200?text=Terrex+Agravic" },
    { name: "Nike Pegasus Trail", size: "9", color: "black", price: 95, img: "https://via.placeholder.com/200?text=Pegasus+Trail" }
];

let cart = [];
function renderProducts(list) {
    const grid = document.getElementById("productGrid");
    grid.innerHTML = "";
    if (list.length === 0) {
        document.getElementById("alternative").style.display = "block";
        return;
    } else {
        document.getElementById("alternative").style.display = "none";
    }
    list.forEach(prod => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = \`
            <img src="\${prod.img}" alt="\${prod.name}">
            <h3>\${prod.name}</h3>
            <p>Size: UK \${prod.size}</p>
            <p>£\${prod.price}</p>
            <button onclick="addToCart('\${prod.name}', \${prod.price})">Add to Cart</button>
        \`;
        grid.appendChild(div);
    });
}
function addToCart(name, price) {
    cart.push({ name, price });
    document.getElementById("cartCount").textContent = cart.length;
    const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);
    document.getElementById("cartTotal").textContent = total;
}
function filterProducts() {
    const search = document.getElementById("searchBar").value.toLowerCase();
    const size = document.getElementById("sizeFilter").value;
    const color = document.getElementById("colorFilter").value;
    const price = document.getElementById("priceFilter").value;
    let filtered = products.filter(p => p.name.toLowerCase().includes(search));
    if (size) filtered = filtered.filter(p => p.size === size);
    if (color) filtered = filtered.filter(p => p.color === color);
    if (price === "low") filtered = filtered.filter(p => p.price < 80);
    if (price === "mid") filtered = filtered.filter(p => p.price >= 80 && p.price <= 120);
    if (price === "high") filtered = filtered.filter(p => p.price > 120);
    renderProducts(filtered);
}
document.getElementById("searchBar").addEventListener("input", filterProducts);
document.getElementById("sizeFilter").addEventListener("change", filterProducts);
document.getElementById("colorFilter").addEventListener("change", filterProducts);
document.getElementById("priceFilter").addEventListener("change", filterProducts);
document.getElementById("findAltBtn").addEventListener("click", () => {
    renderProducts(products);
});
renderProducts(products);
