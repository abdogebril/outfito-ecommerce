/* ============================================
   OUTFITO — products.js
   Product data + card rendering helpers
   ============================================ */

const PRODUCTS = [
  { id: 1, name: "Tailored Wool Coat", category: "men", price: 189, oldPrice: 240, rating: 5, badge: "New", badgeColor: "#171412",
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=700&q=80&auto=format",
    colors: ["#171412", "#8a7d6b", "#c9c2b4"], sizes: ["S","M","L","XL"],
    desc: "A refined tailored coat crafted from premium wool blend. Structured shoulders and a clean silhouette make this a timeless outerwear staple for the colder months." },
  { id: 2, name: "Relaxed Linen Shirt", category: "men", price: 68, oldPrice: null, rating: 4, badge: null,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=700&q=80&auto=format",
    colors: ["#e8dfd3", "#171412", "#7d8a7a"], sizes: ["S","M","L","XL","XXL"],
    desc: "Breathable linen shirt with a relaxed fit, perfect for warm days. Garment-dyed for a soft, lived-in texture." },
  { id: 3, name: "Silk Midi Dress", category: "women", price: 154, oldPrice: 190, rating: 5, badge: "Sale", badgeColor: "#B8974E",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700&q=80&auto=format",
    colors: ["#B8974E", "#171412", "#e8dfd3"], sizes: ["XS","S","M","L"],
    desc: "Fluid silk midi dress that drapes elegantly with every movement. Finished with a delicate cowl neckline." },
  { id: 4, name: "Cropped Denim Jacket", category: "women", price: 98, oldPrice: null, rating: 4, badge: "New", badgeColor: "#171412",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=80&auto=format",
    colors: ["#5b6b8a", "#171412"], sizes: ["XS","S","M","L"],
    desc: "A wardrobe essential — cropped denim jacket with a vintage wash and classic button front." },
  { id: 5, name: "Cashmere Knit Sweater", category: "women", price: 175, oldPrice: null, rating: 5, badge: null,
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=700&q=80&auto=format",
    colors: ["#e8dfd3", "#8a7d6b", "#171412"], sizes: ["S","M","L"],
    desc: "Ultra-soft cashmere sweater with ribbed cuffs and hem. Lightweight yet warm, made for effortless layering." },
  { id: 6, name: "Slim Fit Chinos", category: "men", price: 74, oldPrice: 90, rating: 4, badge: "Sale", badgeColor: "#B8974E",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700&q=80&auto=format",
    colors: ["#c9c2b4", "#171412", "#5b6b8a"], sizes: ["30","32","34","36"],
    desc: "Modern slim-fit chinos tailored from stretch cotton twill for all-day comfort and a sharp look." },
  { id: 7, name: "Kids Graphic Hoodie", category: "kids", price: 44, oldPrice: null, rating: 5, badge: "New", badgeColor: "#171412",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=700&q=80&auto=format",
    colors: ["#B8974E", "#5b6b8a", "#171412"], sizes: ["4Y","6Y","8Y","10Y"],
    desc: "Cozy fleece-lined hoodie with a playful graphic print, built for everyday adventures." },
  { id: 8, name: "Leather Ankle Boots", category: "women", price: 132, oldPrice: null, rating: 4, badge: null,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700&q=80&auto=format",
    colors: ["#171412", "#8a7d6b"], sizes: ["36","37","38","39","40"],
    desc: "Handcrafted leather ankle boots with a block heel — polished enough for the office, sturdy enough for the street." },
  { id: 9, name: "Oxford Dress Shirt", category: "men", price: 82, oldPrice: null, rating: 4, badge: null,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&q=80&auto=format",
    colors: ["#ffffff", "#e8dfd3", "#5b6b8a"], sizes: ["S","M","L","XL"],
    desc: "Crisp Oxford shirt in premium cotton, tailored for a sharp fit from desk to dinner." },
  { id: 10, name: "Kids Denim Overalls", category: "kids", price: 52, oldPrice: 64, rating: 5, badge: "Sale", badgeColor: "#B8974E",
    image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=700&q=80&auto=format",
    colors: ["#5b6b8a", "#171412"], sizes: ["2Y","4Y","6Y","8Y"],
    desc: "Durable denim overalls with adjustable straps, made for play and built to last." },
  { id: 11, name: "Pleated Wide-Leg Trousers", category: "women", price: 96, oldPrice: null, rating: 4, badge: "New", badgeColor: "#171412",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=700&q=80&auto=format",
    colors: ["#171412", "#c9c2b4", "#8a7d6b"], sizes: ["XS","S","M","L"],
    desc: "Flowing wide-leg trousers with a pleated front, offering elevated comfort and movement." },
  { id: 12, name: "Classic Leather Sneakers", category: "men", price: 118, oldPrice: null, rating: 5, badge: null,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700&q=80&auto=format",
    colors: ["#ffffff", "#171412", "#c9c2b4"], sizes: ["40","41","42","43","44"],
    desc: "Minimalist leather sneakers with a cushioned sole, designed for everyday versatility." },
  { id: 13, name: "Trench Coat Classic", category: "women", price: 210, oldPrice: 260, rating: 5, badge: "Sale", badgeColor: "#B8974E",
    image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=700&q=80&auto=format",
    colors: ["#c9c2b4", "#171412"], sizes: ["S","M","L","XL"],
    desc: "An iconic double-breasted trench coat in water-resistant cotton gabardine." },
  { id: 14, name: "Kids Floral Dress", category: "kids", price: 46, oldPrice: null, rating: 4, badge: "New", badgeColor: "#171412",
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=700&q=80&auto=format",
    colors: ["#B8974E", "#e8dfd3"], sizes: ["2Y","4Y","6Y","8Y"],
    desc: "Lightweight floral dress with a twirl-ready skirt, perfect for sunny days out." },
  { id: 15, name: "Merino Wool Cardigan", category: "men", price: 128, oldPrice: null, rating: 4, badge: null,
    image: "https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=700&q=80&auto=format",
    colors: ["#8a7d6b", "#171412", "#5b6b8a"], sizes: ["S","M","L","XL"],
    desc: "A soft merino wool cardigan with horn buttons, ideal for layering through every season." },
  { id: 16, name: "Satin Slip Skirt", category: "women", price: 88, oldPrice: null, rating: 5, badge: "New", badgeColor: "#171412",
    image: "https://images.unsplash.com/photo-1skirt-satin-placeholder?w=700&q=80&auto=format",
    colors: ["#B8974E", "#171412"], sizes: ["XS","S","M","L"],
    desc: "Bias-cut satin skirt with a fluid drape — an easy elevated piece for day or night." }
];

// fallback for the intentionally-broken placeholder id above
PRODUCTS[15].image = "https://images.unsplash.com/photo-1583496661160-fb5886a13d74?w=700&q=80&auto=format";

function formatPrice(n) { return "$" + n.toFixed(2); }

function starIcons(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += `<i class="fa-star ${i <= rating ? 'fa-solid' : 'fa-regular'}"></i>`;
  }
  return html;
}

function isInWishlist(id) {
  const w = JSON.parse(localStorage.getItem("outfito_wishlist") || "[]");
  return w.includes(id);
}

function productCardHTML(p) {
  const badge = p.badge ? `<span class="badge-tag" style="background:${p.badgeColor}">${p.badge}</span>` : "";
  const wished = isInWishlist(p.id);
  return `
  <div class="product-card bg-white rounded-2xl p-3 shadow-sm hover:shadow-xl transition-shadow duration-500 reveal in-view">
    <div class="img-wrap relative">
      <a href="product.html?id=${p.id}">
        <img src="${p.image}" alt="${p.name}" class="w-full h-72 object-cover">
      </a>
      ${badge}
      <div class="quick-actions">
        <button onclick="toggleWishlistUI(${p.id}, this)" class="wish-btn ${wished ? 'active' : ''}" title="Wishlist">
          <i class="fa-heart ${wished ? 'fa-solid' : 'fa-regular'}"></i>
        </button>
        <button onclick="openQuickView(${p.id})" title="Quick view">
          <i class="fa-regular fa-eye"></i>
        </button>
      </div>
      <div class="add-cart-slide">
        <button onclick="addToCartUI(${p.id})" class="w-full bg-charcoal text-white text-sm font-medium py-3 rounded-b-xl hover:bg-gold hover:text-charcoal transition-colors duration-300">
          <i class="fa-solid fa-bag-shopping mr-1"></i> Add to Cart
        </button>
      </div>
    </div>
    <div class="pt-4 px-1 pb-2">
      <p class="text-xs uppercase tracking-wider text-gray-400 mb-1">${p.category}</p>
      <a href="product.html?id=${p.id}" class="block font-medium text-charcoal hover:text-gold transition-colors">${p.name}</a>
      <div class="stars my-1">${starIcons(p.rating)}</div>
      <div class="flex items-center gap-2">
        <span class="font-semibold text-charcoal">${formatPrice(p.price)}</span>
        ${p.oldPrice ? `<span class="text-gray-400 text-sm line-through">${formatPrice(p.oldPrice)}</span>` : ""}
      </div>
    </div>
  </div>`;
}

function renderProducts(containerId, list) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!list.length) {
    el.innerHTML = `<div class="col-span-full text-center py-20 text-gray-400">
      <i class="fa-solid fa-magnifying-glass text-4xl mb-4"></i>
      <p>No products match your filters.</p>
    </div>`;
    return;
  }
  el.innerHTML = list.map(productCardHTML).join("");
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

function getRelatedProducts(product, count = 4) {
  return PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, count);
}
