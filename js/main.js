/* ============================================
   OUTFITO — main.js
   Navbar, mobile menu, hero slider, misc UI
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Navbar scroll effect ---------- */
  const navbar = document.getElementById("navbar");
  const onScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 60) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  };
  window.addEventListener("scroll", onScroll);
  onScroll();

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      const icon = menuToggle.querySelector("i");
      icon.classList.toggle("fa-bars");
      icon.classList.toggle("fa-xmark");
    });
  }
  const mobileCatToggle = document.getElementById("mobileCatToggle");
  const mobileCatMenu = document.getElementById("mobileCatMenu");
  if (mobileCatToggle && mobileCatMenu) {
    mobileCatToggle.addEventListener("click", () => mobileCatMenu.classList.toggle("hidden"));
  }

  /* ---------- Search bar toggle ---------- */
  const searchBtn = document.getElementById("searchBtn");
  const searchBar = document.getElementById("searchBar");
  const closeSearch = document.getElementById("closeSearch");
  const searchInput = document.getElementById("searchInput");
  if (searchBtn && searchBar) {
    searchBtn.addEventListener("click", () => {
      searchBar.classList.toggle("hidden");
      if (!searchBar.classList.contains("hidden")) searchInput.focus();
    });
  }
  if (closeSearch) closeSearch.addEventListener("click", () => searchBar.classList.add("hidden"));
  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && searchInput.value.trim()) {
        window.location.href = `shop.html?search=${encodeURIComponent(searchInput.value.trim())}`;
      }
    });
  }

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 500) {
        backToTop.classList.remove("opacity-0", "invisible");
      } else {
        backToTop.classList.add("opacity-0", "invisible");
      }
    });
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- Hero slider ---------- */
  const heroSlides = document.querySelectorAll(".hero-slide");
  const heroDots = document.querySelectorAll(".hero-dot");
  if (heroSlides.length) {
    let current = 0;
    const showSlide = (i) => {
      heroSlides.forEach((s, idx) => s.classList.toggle("opacity-0", idx !== i));
      heroDots.forEach((d, idx) => d.classList.toggle("active", idx === i));
      current = i;
    };
    heroDots.forEach((dot, idx) => dot.addEventListener("click", () => showSlide(idx)));
    setInterval(() => showSlide((current + 1) % heroSlides.length), 5500);
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("in-view"));
  }

  /* ---------- Newsletter form ---------- */
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = newsletterForm.querySelector("button");
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Subscribed!';
      newsletterForm.querySelector("input").value = "";
      setTimeout(() => btn.innerHTML = original, 2500);
    });
  }

  /* ---------- Contact form ---------- */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const successMsg = document.getElementById("contactSuccess");
      if (successMsg) {
        successMsg.classList.remove("hidden");
        setTimeout(() => successMsg.classList.add("hidden"), 4000);
      }
      contactForm.reset();
    });
  }

  /* ---------- Login / Register form (demo only) ---------- */
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (typeof showToast === "function") showToast("Welcome back to OUTFITO!");
    });
  }
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (typeof showToast === "function") showToast("Account created — welcome to OUTFITO!");
    });
  }

  /* ---------- Password toggle ---------- */
  document.querySelectorAll(".toggle-password").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = btn.parentElement.querySelector("input");
      const icon = btn.querySelector("i");
      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      icon.classList.toggle("fa-eye");
      icon.classList.toggle("fa-eye-slash");
    });
  });

});

/* ---------- Smooth scroll for in-page anchors ---------- */
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const targetId = link.getAttribute("href");
  if (targetId.length > 1) {
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});

/* ---------- Quick view modal ---------- */
function openQuickView(id) {
  const p = getProductById(id);
  if (!p) return;
  let modal = document.getElementById("quickViewModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "quickViewModal";
    modal.className = "fixed inset-0 z-[100] flex items-center justify-center p-4";
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="absolute inset-0 bg-charcoal/60" onclick="closeQuickView()"></div>
    <div class="relative bg-white rounded-2xl max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl fade-up">
      <img src="${p.image}" class="w-full h-64 md:h-full object-cover" alt="${p.name}">
      <div class="p-8 relative">
        <button onclick="closeQuickView()" class="absolute top-4 right-4 text-gray-400 hover:text-charcoal"><i class="fa-solid fa-xmark text-xl"></i></button>
        <p class="text-xs uppercase tracking-wider text-gray-400 mb-2">${p.category}</p>
        <h3 class="text-2xl font-semibold mb-2">${p.name}</h3>
        <div class="stars mb-3">${starIcons(p.rating)}</div>
        <div class="flex items-center gap-2 mb-4">
          <span class="text-xl font-semibold">${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="text-gray-400 line-through">${formatPrice(p.oldPrice)}</span>` : ""}
        </div>
        <p class="text-gray-500 text-sm leading-relaxed mb-6">${p.desc}</p>
        <div class="flex gap-3">
          <button onclick="addToCartUI(${p.id}); closeQuickView();" class="flex-1 bg-charcoal text-white py-3 rounded-full font-medium hover:bg-gold hover:text-charcoal transition">Add to Cart</button>
          <a href="product.html?id=${p.id}" class="px-5 py-3 border border-beige rounded-full font-medium hover:border-charcoal transition">View Details</a>
        </div>
      </div>
    </div>`;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}
function closeQuickView() {
  const modal = document.getElementById("quickViewModal");
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
}
