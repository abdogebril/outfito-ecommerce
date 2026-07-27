/* ============================================
   OUTFITO — cart.js
   Cart + Wishlist logic (localStorage based)
   ============================================ */

const CART_KEY = "outfito_cart";
const WISH_KEY = "outfito_wishlist";
const COUPONS = { "OUTFITO10": 0.10, "WELCOME20": 0.20 };

function getCart() { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); }
function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateBadges(); }

function getWishlist() { return JSON.parse(localStorage.getItem(WISH_KEY) || "[]"); }
function saveWishlist(w) { localStorage.setItem(WISH_KEY, JSON.stringify(w)); updateBadges(); }

function addToCart(id, qty = 1, size = null, color = null) {
  const cart = getCart();
  const existing = cart.find(i => i.id === id && i.size === size && i.color === color);
  if (existing) { existing.qty += qty; }
  else { cart.push({ id, qty, size, color }); }
  saveCart(cart);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function updateCartQty(index, qty) {
  const cart = getCart();
  if (qty < 1) qty = 1;
  cart[index].qty = qty;
  saveCart(cart);
}

function toggleWishlist(id) {
  let w = getWishlist();
  if (w.includes(id)) { w = w.filter(x => x !== id); }
  else { w.push(id); }
  saveWishlist(w);
  return w.includes(id);
}

function updateBadges() {
  const cart = getCart();
  const wish = getWishlist();
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll("#cartCount").forEach(el => el.textContent = cartCount);
  document.querySelectorAll("#wishlistCount").forEach(el => el.textContent = wish.length);
}

function showToast(msg) {
  let toast = document.getElementById("outfitoToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "outfitoToast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fa-solid fa-circle-check mr-2" style="color:#B8974E"></i>${msg}`;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

/* ---- UI helper hooks used by product cards ---- */
function addToCartUI(id, qty = 1, size = null, color = null) {
  addToCart(id, qty, size, color);
  const p = getProductById(id);
  showToast(`${p ? p.name : "Item"} added to cart`);
}

function toggleWishlistUI(id, btnEl) {
  const active = toggleWishlist(id);
  const p = getProductById(id);
  showToast(active ? `${p ? p.name : "Item"} added to wishlist` : `${p ? p.name : "Item"} removed from wishlist`);
  if (btnEl) {
    const icon = btnEl.querySelector("i");
    btnEl.classList.toggle("active", active);
    icon.classList.toggle("fa-solid", active);
    icon.classList.toggle("fa-regular", !active);
  }
  if (typeof renderWishlistPage === "function") renderWishlistPage();
}

/* ---- Cart page rendering ---- */
function renderCartPage() {
  const container = document.getElementById("cartItems");
  const emptyState = document.getElementById("cartEmpty");
  if (!container) return;
  const cart = getCart();

  if (!cart.length) {
    container.innerHTML = "";
    if (emptyState) emptyState.classList.remove("hidden");
    updateOrderSummary(0);
    return;
  }
  if (emptyState) emptyState.classList.add("hidden");

  container.innerHTML = cart.map((item, index) => {
    const p = getProductById(item.id);
    if (!p) return "";
    return `
    <div class="flex flex-col sm:flex-row items-center gap-6 py-6 border-b border-beige">
      <img src="${p.image}" class="w-24 h-28 object-cover rounded-xl" alt="${p.name}">
      <div class="flex-1 w-full">
        <a href="product.html?id=${p.id}" class="font-medium text-charcoal hover:text-gold">${p.name}</a>
        <p class="text-sm text-gray-400 mt-1">
          ${item.size ? `Size: ${item.size}` : ""} ${item.color ? ` &nbsp;•&nbsp; Color: <span class="inline-block w-3 h-3 rounded-full align-middle" style="background:${item.color}"></span>` : ""}
        </p>
        <p class="font-semibold text-charcoal mt-1">${formatPrice(p.price)}</p>
      </div>
      <div class="flex items-center gap-3 border border-beige rounded-full px-3 py-1">
        <button onclick="updateCartQty(${index}, ${item.qty - 1}); renderCartPage();" class="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-charcoal">−</button>
        <span class="w-6 text-center font-medium">${item.qty}</span>
        <button onclick="updateCartQty(${index}, ${item.qty + 1}); renderCartPage();" class="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-charcoal">+</button>
      </div>
      <p class="font-semibold w-24 text-center">${formatPrice(p.price * item.qty)}</p>
      <button onclick="removeFromCart(${index}); renderCartPage();" class="text-gray-400 hover:text-red-500 transition"><i class="fa-solid fa-trash"></i></button>
    </div>`;
  }).join("");

  updateOrderSummary();
}

let appliedCoupon = 0;

function applyCoupon() {
  const input = document.getElementById("couponInput");
  const msg = document.getElementById("couponMsg");
  const code = input.value.trim().toUpperCase();
  if (COUPONS[code]) {
    appliedCoupon = COUPONS[code];
    msg.textContent = `Coupon applied — ${appliedCoupon * 100}% off!`;
    msg.className = "text-sm mt-2 text-green-600";
  } else {
    appliedCoupon = 0;
    msg.textContent = "Invalid coupon code.";
    msg.className = "text-sm mt-2 text-red-500";
  }
  updateOrderSummary();
}

function updateOrderSummary() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => {
    const p = getProductById(item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  const discount = subtotal * appliedCoupon;
  const shipping = subtotal > 0 ? (subtotal > 150 ? 0 : 12) : 0;
  const total = subtotal - discount + shipping;

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set("subtotalVal", formatPrice(subtotal));
  set("discountVal", "-" + formatPrice(discount));
  set("shippingVal", shipping === 0 ? "Free" : formatPrice(shipping));
  set("totalVal", formatPrice(total));
}

/* ---- Wishlist page rendering ---- */
function renderWishlistPage() {
  const container = document.getElementById("wishlistItems");
  const emptyState = document.getElementById("wishlistEmpty");
  if (!container) return;
  const wish = getWishlist();

  if (!wish.length) {
    container.innerHTML = "";
    if (emptyState) emptyState.classList.remove("hidden");
    return;
  }
  if (emptyState) emptyState.classList.add("hidden");

  const products = wish.map(id => getProductById(id)).filter(Boolean);
  container.innerHTML = products.map(productCardHTML).join("");
}

document.addEventListener("DOMContentLoaded", updateBadges);
