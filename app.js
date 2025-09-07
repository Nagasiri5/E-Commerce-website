// Simple static e‑commerce demo (no backend).
// Cart is stored in localStorage so it survives reloads.
const PRODUCTS = [
  { id: 1, name: "Classic T‑Shirt", price: 499, image: "images/product1.png" },
  { id: 2, name: "Wireless Headphones", price: 1999, image: "images/product2.png" },
  { id: 3, name: "Travel Backpack", price: 1299, image: "images/product3.png" },
];

function getCart() {
  try { return JSON.parse(localStorage.getItem("cart") || "[]"); }
  catch { return []; }
}
function setCart(items) { localStorage.setItem("cart", JSON.stringify(items)); updateCartCount(); }
function addToCart(id) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) item.qty += 1; else cart.push({ id, qty: 1 });
  setCart(cart);
}
function removeFromCart(id) {
  const cart = getCart().filter(i => i.id !== id);
  setCart(cart);
  renderCart();
}
function changeQty(id, delta) {
  const cart = getCart().map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i);
  setCart(cart); renderCart();
}
function money(n) { return `₹${n.toLocaleString('en-IN')}`; }

function renderProducts() {
  const holder = document.getElementById("products");
  if (!holder) return;
  const search = document.getElementById("search");
  const query = (search?.value || "").toLowerCase();
  const list = PRODUCTS.filter(p => p.name.toLowerCase().includes(query));
  holder.innerHTML = list.map(p => `
    <article class="card">
      <img src="${p.image}" alt="${p.name}" />
      <div class="info">
        <h3>${p.name}</h3>
        <div class="price">${money(p.price)}</div>
        <button class="btn primary" onclick="addToCart(${p.id})">Add to cart</button>
      </div>
    </article>
  `).join("");
}
function renderCart() {
  const el = document.getElementById("cart-list");
  if (!el) return;
  const cart = getCart();
  if (cart.length === 0) {
    el.innerHTML = '<p>Your cart is empty. <a href="index.html">Continue shopping</a>.</p>';
    document.getElementById("cart-total").textContent = money(0);
    return;
  }
  const rows = cart.map(({id, qty}) => {
    const p = PRODUCTS.find(x => x.id === id);
    return `
      <div class="cart-row">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <strong>${p.name}</strong>
          <div class="muted hide-sm">${money(p.price)} each</div>
        </div>
        <div class="qty">
          <button class="btn" onclick="changeQty(${id}, -1)">−</button>
          <span>${qty}</span>
          <button class="btn" onclick="changeQty(${id}, 1)">+</button>
        </div>
        <div class="hide-sm">${money(p.price * qty)}</div>
        <button class="btn danger" onclick="removeFromCart(${id})">Remove</button>
      </div>`;
  }).join("");
  el.innerHTML = rows;
  const total = cart.reduce((sum, {id, qty}) => sum + (PRODUCTS.find(p=>p.id===id).price * qty), 0);
  document.getElementById("cart-total").textContent = money(total);
}
function updateCartCount() {
  const count = getCart().reduce((n, i) => n + i.qty, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = count;
}

// wire up
window.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
  updateCartCount();
  const search = document.getElementById("search");
  if (search) search.addEventListener("input", renderProducts);
  const clear = document.getElementById("clear-cart");
  if (clear) clear.addEventListener("click", () => { setCart([]); renderCart(); });
});
