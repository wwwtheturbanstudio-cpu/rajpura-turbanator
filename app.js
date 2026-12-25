import {
  BRAND,
  ANNOUNCEMENTS,
  TURBAN_COLORS,
  FIFTY_COLORS,
  BAAJ_STYLES,
  FABRIC_OPTIONS,
  CATEGORIES,
  PRODUCTS,
  STYLE_GUIDE,
  REVIEWS,
  POLICIES,
  FAQS,
  computeGiftBoxPrice,
  getProductByHandle,
} from "./products.js";

// =========================================================================
// State & Helpers (Multi-Currency: INR Default, CAD, USD, EUR)
// =========================================================================
const STORAGE_CART = "turban_studio_cart_v5";
const STORAGE_WISH = "turban_studio_wish_v3";
const STORAGE_CURR = "turban_studio_curr_v3";
const STORAGE_FEEDBACK = "turban_studio_feedback_v1";

const DEFAULT_FEEDBACK = [
  {
    name: "Gurpreet S.",
    rating: 5,
    status: "Working smoothly",
    text: "Easy to browse turban shades and message Nishan Singh Lubana directly on WhatsApp.",
    date: "Sample feedback",
  },
];

const state = {
  currency: localStorage.getItem(STORAGE_CURR) || "INR",
  cart: loadJSON(STORAGE_CART, []),
  wishlist: loadJSON(STORAGE_WISH, []),
  feedback: loadJSON(STORAGE_FEEDBACK, DEFAULT_FEEDBACK),
  annIndex: 0,
  activeStyleId: "patiala-shahi",
  activeFabricTab: "full-voile",
  customPreviewMsg: "Happy Birthday Sardar Ji ♛",
  shopSort: "featured",
  shopQuery: "",
  stickyObserver: null,
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_CART, JSON.stringify(state.cart));
  updateHeaderBadges();
}

function saveWishlist() {
  localStorage.setItem(STORAGE_WISH, JSON.stringify(state.wishlist));
  updateHeaderBadges();
}

function saveFeedback() {
  localStorage.setItem(STORAGE_FEEDBACK, JSON.stringify(state.feedback));
}

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMoney(inrAmount, showCode = false) {
  const curr = BRAND.currencies[state.currency] || BRAND.currencies.INR;
  const val = inrAmount * curr.rateFromINR;
  const numStr =
    curr.decimals === 0
      ? Math.round(val).toLocaleString("en-IN")
      : val.toFixed(curr.decimals);
  const formatted = `${curr.symbol}${numStr}`;
  return showCode ? `${formatted} ${curr.code}` : formatted;
}

function shippingRangeText(showCode = false) {
  return `${formatMoney(BRAND.shippingMinINR)}–${formatMoney(BRAND.shippingMaxINR, showCode)}`;
}

function getProductPrimaryImage(product) {
  if (product.primaryImage) return product.primaryImage;
  if (product.colorImages) return product.colorImages[product.defaultColor] || product.images[0];
  return product.images[0];
}

function getCartSubtotalINR() {
  return state.cart.reduce((sum, item) => sum + (item.isTBD ? 0 : item.priceINR * item.qty), 0);
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(8px)";
    el.style.transition = "all 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

function starsHTML(rating) {
  if (!rating) return "";
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(Math.max(0, 5 - full));
}

function crestSVG(className = "foil-box-crest") {
  return `<img src="./turban-logo.svg" alt="The Turban Studio logo" class="${className}" />`;
}

function refundBoxHTML() {
  return `
    <div class="refund-note-box">
      <strong>Refund Policy (Turbans &amp; Gift Boxes)</strong>
      Refund is accepted <strong>ONLY</strong> if:
      <ul>
        <li>The color received is not correct</li>
        <li>There is a mistake in your order</li>
        <li>You received the wrong item</li>
      </ul>
      <div style="margin-top:5px;"><strong>Important:</strong> Item <strong>must NOT be washed</strong> to qualify for a refund. Contact <strong>${esc(BRAND.phone)}</strong> or <strong>${esc(BRAND.email)}</strong> within 48 hours of delivery.</div>
    </div>`;
}

// =========================================================================
// Subtle cursor-sensitive hover tilt on original photos (Zero Spinning 3D!)
// =========================================================================
function bindCard3DTilt(root) {
  root.querySelectorAll(".card-3d .pc-media").forEach((media) => {
    const wrap = media.querySelector(".pc-3d-wrap");
    if (!wrap) return;
    media.addEventListener("mousemove", (e) => {
      const r = media.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const ry = (x - 0.5) * 14;
      const rx = (0.5 - y) * 12;
      wrap.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) translateZ(8px)`;
    });
    media.addEventListener("mouseleave", () => {
      wrap.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0px)";
    });
  });
}

function bindSensitiveStageTilt(stageEl) {
  if (!stageEl) return;
  const wrap = stageEl.querySelector(".pdp-sensitive-wrap");
  if (!wrap) return;
  stageEl.addEventListener("mousemove", (e) => {
    const r = stageEl.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const ry = (x - 0.5) * 12;
    const rx = (0.5 - y) * 9;
    wrap.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) translateZ(10px)`;
  });
  stageEl.addEventListener("mouseleave", () => {
    wrap.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0px)";
  });
}

// =========================================================================
// Header, Announcements, Drawers, Search, Modals, Bottom Gift Card Toggle
// =========================================================================
function initChrome() {
  const annText = document.getElementById("annText");
  const renderAnn = () => {
    annText.style.opacity = "0";
    setTimeout(() => {
      annText.textContent = ANNOUNCEMENTS[state.annIndex];
      annText.style.opacity = "1";
    }, 150);
  };
  annText.textContent = ANNOUNCEMENTS[0];
  document.getElementById("annPrev").addEventListener("click", () => {
    state.annIndex = (state.annIndex - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length;
    renderAnn();
  });
  document.getElementById("annNext").addEventListener("click", () => {
    state.annIndex = (state.annIndex + 1) % ANNOUNCEMENTS.length;
    renderAnn();
  });
  setInterval(() => {
    state.annIndex = (state.annIndex + 1) % ANNOUNCEMENTS.length;
    renderAnn();
  }, 5500);

  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  });

  // Sync currency selector across Desktop & Mobile (INR / CAD / USD / EUR)
  const currSel = document.getElementById("currencySelect");
  const mCurrSel = document.getElementById("mobileCurrencySelect");
  if (!BRAND.currencies[state.currency]) state.currency = "INR";
  const applyCurrency = (code) => {
    state.currency = BRAND.currencies[code] ? code : "INR";
    localStorage.setItem(STORAGE_CURR, state.currency);
    if (currSel) currSel.value = state.currency;
    if (mCurrSel) mCurrSel.value = state.currency;
    renderRoute();
    renderCartDrawer();
    showToast(`Prices updated to ${BRAND.currencies[state.currency].label}`);
  };
  if (currSel) {
    currSel.value = state.currency;
    currSel.addEventListener("change", (e) => applyCurrency(e.target.value));
  }
  if (mCurrSel) {
    mCurrSel.value = state.currency;
    mCurrSel.addEventListener("change", (e) => applyCurrency(e.target.value));
  }

  const mBtn = document.getElementById("mobileMenuBtn");
  const mDrawer = document.getElementById("mobileMenu");
  const mBackdrop = document.getElementById("mobileMenuBackdrop");
  const closeMobile = () => {
    mDrawer.classList.add("hidden");
    mBackdrop.classList.add("hidden");
    mBtn.setAttribute("aria-expanded", "false");
  };
  mBtn.addEventListener("click", () => {
    mDrawer.classList.remove("hidden");
    mBackdrop.classList.remove("hidden");
    mBtn.setAttribute("aria-expanded", "true");
  });
  document.getElementById("mobileMenuClose").addEventListener("click", closeMobile);
  mBackdrop.addEventListener("click", closeMobile);
  mDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobile));

  const sOverlay = document.getElementById("searchOverlay");
  const sInput = document.getElementById("searchInput");
  const openSearch = () => {
    sOverlay.classList.remove("hidden");
    renderSearchResults("");
    setTimeout(() => sInput.focus(), 60);
  };
  const closeSearch = () => sOverlay.classList.add("hidden");
  document.getElementById("searchToggleBtn").addEventListener("click", openSearch);
  document.getElementById("searchCloseBtn").addEventListener("click", closeSearch);
  sOverlay.addEventListener("click", (e) => { if (e.target === sOverlay) closeSearch(); });
  sInput.addEventListener("input", (e) => renderSearchResults(e.target.value));

  document.getElementById("cartToggleBtn").addEventListener("click", openCartDrawer);
  document.getElementById("cartCloseBtn").addEventListener("click", closeCartDrawer);
  document.getElementById("cartBackdrop").addEventListener("click", closeCartDrawer);
  document.getElementById("checkoutBtn").addEventListener("click", openCheckoutPreview);
  document.getElementById("wishlistBtn").addEventListener("click", openWishlistModal);
  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeSearch(); closeCartDrawer(); closeModal(); closeMobile(); }
  });

  // Bottom Gift Box Insert Card theme toggle (Matte Black / Warm Ivory)
  const scStage = document.getElementById("siteCardsStage");
  const scObs = document.getElementById("siteCardObsBtn");
  const scIvo = document.getElementById("siteCardIvoryBtn");
  if (scStage && scObs && scIvo) {
    scObs.addEventListener("click", () => {
      scStage.classList.remove("theme-ivory");
      scStage.classList.add("theme-obsidian");
      scObs.classList.add("active");
      scIvo.classList.remove("active");
    });
    scIvo.addEventListener("click", () => {
      scStage.classList.remove("theme-obsidian");
      scStage.classList.add("theme-ivory");
      scIvo.classList.add("active");
      scObs.classList.remove("active");
    });
  }

  updateHeaderBadges();
}

function updateHeaderBadges() {
  const qty = state.cart.reduce((s, i) => s + i.qty, 0);
  const cBadge = document.getElementById("cartCount");
  cBadge.textContent = qty;
  cBadge.classList.toggle("hidden", qty === 0);
  const wBadge = document.getElementById("wishlistCount");
  wBadge.textContent = state.wishlist.length;
  wBadge.classList.toggle("hidden", state.wishlist.length === 0);
}

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const box = document.getElementById("searchResults");
  const matches = q
    ? PRODUCTS.filter((p) => `${p.title} ${p.subtitle} ${p.category} ${p.shortDesc}`.toLowerCase().includes(q))
    : PRODUCTS.slice(0, 6);

  if (!matches.length) {
    box.innerHTML = `<p style="color:var(--muted);grid-column:1/-1;padding:12px 0;">No products found for “${esc(query)}”.</p>`;
    return;
  }

  box.innerHTML = matches
    .map(
      (p) => `
      <a href="#/product/${esc(p.handle)}" class="search-result-card" onclick="document.getElementById('searchOverlay').classList.add('hidden')">
        <img src="${esc(getProductPrimaryImage(p))}" alt="${esc(p.title)}" loading="lazy" />
        <div class="search-result-info">
          <strong>${esc(p.title)}</strong>
          <span>${p.priceTBD ? "Price on Request" : p.noShipping ? formatMoney(p.priceMin) : `${formatMoney(p.priceMin)} (+ ${shippingRangeText()} ship)`}</span>
        </div>
      </a>`
    )
    .join("");
}

// =========================================================================
// Cart & Wishlist Actions
// =========================================================================
function addToCart(item) {
  const existing = state.cart.find((c) => c.key === item.key);
  if (existing) existing.qty += item.qty;
  else state.cart.push(item);
  saveCart();
  renderCartDrawer();
  openCartDrawer();
  showToast(`Added ${item.title} to your bag`);
}

function openCartDrawer() {
  renderCartDrawer();
  document.getElementById("cartDrawer").classList.remove("hidden");
  document.getElementById("cartBackdrop").classList.remove("hidden");
}

function closeCartDrawer() {
  document.getElementById("cartDrawer").classList.add("hidden");
  document.getElementById("cartBackdrop").classList.add("hidden");
}

function renderCartDrawer() {
  const body = document.getElementById("cartBody");
  const foot = document.getElementById("cartFoot");
  const upsell = document.getElementById("cartUpsell");
  const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
  const subtotalINR = getCartSubtotalINR();
  const hasTBD = state.cart.some((i) => i.isTBD);
  const needsShipping = state.cart.some((i) => !i.isTBD && !i.noShipping);

  document.getElementById("cartHeadCount").textContent = `${totalQty} item${totalQty === 1 ? "" : "s"}`;

  const meterText = document.getElementById("shippingMeterText");
  const meterFill = document.getElementById("shippingMeterFill");
  meterFill.style.width = state.cart.length ? "100%" : "0%";
  if (state.cart.length && !needsShipping) {
    meterText.textContent = "No extra shipping charges on Baaj / Salai · Worldwide Order";
    meterText.classList.add("unlocked");
    meterFill.classList.add("unlocked");
  } else {
    meterText.textContent = `Shipping charges: ${shippingRangeText()} (varies by city / location) · Worldwide Order`;
    meterText.classList.remove("unlocked");
    meterFill.classList.remove("unlocked");
  }

  if (!state.cart.length) {
    foot.classList.add("hidden");
    body.innerHTML = `
      <div class="cart-empty">
        <h3>Your bag is empty</h3>
        <p>Explore Dastaar Gift Boxes &amp; Combo, Single Turban &amp; Fifty, or grooming essentials.</p>
        <a href="#/shop/gift-boxes" class="btn btn-primary btn-sm" id="cartEmptyShop">Shop Gift Boxes</a>
      </div>`;
    document.getElementById("cartEmptyShop")?.addEventListener("click", closeCartDrawer);
  } else {
    foot.classList.remove("hidden");
    body.innerHTML = state.cart
      .map(
        (item, idx) => `
      <div class="cart-item">
        <img src="${esc(item.image)}" alt="${esc(item.title)}" />
        <div class="cart-item-info">
          <strong>${esc(item.title)}</strong>
          ${item.meta ? `<div class="cart-item-meta">${esc(item.meta)}</div>` : ""}
          ${item.customMsg ? `<span class="cart-item-msg">“${esc(item.customMsg)}”</span>` : ""}
          <div class="cart-item-bottom">
            <div class="mini-qty">
              <button data-cart-dec="${idx}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
              <strong>${item.isTBD ? "Price TBD" : formatMoney(item.priceINR * item.qty)}</strong>
              <button class="cart-remove" data-cart-rm="${idx}">Remove</button>
            </div>
          </div>
        </div>
      </div>`
      )
      .join("");

    document.getElementById("cartSubtotal").textContent = hasTBD && subtotalINR > 0
      ? needsShipping ? `${formatMoney(subtotalINR)} + ${shippingRangeText(true)} ship` : formatMoney(subtotalINR, true)
      : hasTBD
      ? "Quote on Request"
      : needsShipping
      ? `${formatMoney(subtotalINR)} (+ ${shippingRangeText(true)} ship)`
      : formatMoney(subtotalINR, true);

    body.querySelectorAll("[data-cart-dec]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.cartDec);
        if (state.cart[i].qty > 1) state.cart[i].qty--;
        else state.cart.splice(i, 1);
        saveCart(); renderCartDrawer();
      })
    );
    body.querySelectorAll("[data-cart-inc]").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.cart[Number(btn.dataset.cartInc)].qty++;
        saveCart(); renderCartDrawer();
      })
    );
    body.querySelectorAll("[data-cart-rm]").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.cart.splice(Number(btn.dataset.cartRm), 1);
        saveCart(); renderCartDrawer();
      })
    );
  }

  const inCartHandles = new Set(state.cart.map((c) => c.handle));
  const candidate = !inCartHandles.has("royal-engraved-baaj-salai")
    ? getProductByHandle("royal-engraved-baaj-salai")
    : !inCartHandles.has("round-head-baaj-salai")
    ? getProductByHandle("round-head-baaj-salai")
    : getProductByHandle("300-pcs-stainless-steel-pagg-pins-35mm");

  if (candidate) {
    const upPrice = candidate.variants[0].price;
    upsell.innerHTML = `
      <h4>Complete your dastaar kit</h4>
      <div class="upsell-row">
        <img src="${esc(getProductPrimaryImage(candidate))}" alt="${esc(candidate.title)}" style="object-fit:contain;background:#fff;" />
        <div class="upsell-row-info">
          <strong>${esc(candidate.title)}</strong>
          <span>${candidate.noShipping ? formatMoney(upPrice) : `${formatMoney(upPrice)} (+ ${shippingRangeText()} ship)`}</span>
        </div>
        <button class="btn btn-outline btn-sm" id="cartQuickUpsell">+ Add</button>
      </div>`;
    document.getElementById("cartQuickUpsell").addEventListener("click", () => {
      addToCart({
        key: `${candidate.handle}::default`,
        handle: candidate.handle,
        title: candidate.title,
        image: getProductPrimaryImage(candidate),
        priceINR: upPrice,
        noShipping: Boolean(candidate.noShipping),
        qty: 1,
        meta: candidate.variants[0].label,
      });
    });
  } else upsell.innerHTML = "";
}

function toggleWishlist(handle) {
  const idx = state.wishlist.indexOf(handle);
  if (idx >= 0) { state.wishlist.splice(idx, 1); showToast("Removed from saved items"); }
  else { state.wishlist.push(handle); showToast("Saved to your wishlist"); }
  saveWishlist();
  document.querySelectorAll(`[data-wish="${handle}"]`).forEach((btn) => {
    btn.classList.toggle("active", state.wishlist.includes(handle));
    btn.innerHTML = heartIcon(state.wishlist.includes(handle));
  });
}

function openModal(html) {
  document.getElementById("modalContent").innerHTML = html;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}
function closeModal() {
  document.getElementById("modalBackdrop").classList.add("hidden");
}

function openWishlistModal() {
  const items = state.wishlist.map((h) => getProductByHandle(h)).filter(Boolean);
  if (!items.length) {
    openModal(`
      <span class="eyebrow">Saved Items</span>
      <h2 class="display-title" style="font-size:32px;margin:8px 0 10px;">Your wishlist is empty</h2>
      <p style="color:var(--muted);margin-bottom:20px;">Tap the heart on any Dastaar box, Fifty, or grooming essential to save it here.</p>
      <a href="#/shop/gift-boxes" class="btn btn-primary" onclick="document.getElementById('modalBackdrop').classList.add('hidden')">Explore Gift Boxes</a>
    `);
    return;
  }
  openModal(`
    <span class="eyebrow">Saved Items (${items.length})</span>
    <h2 class="display-title" style="font-size:32px;margin:8px 0 18px;">Your Wishlist</h2>
    <div style="display:flex;flex-direction:column;gap:12px;">
      ${items.map((p) => `
        <div style="display:flex;align-items:center;gap:12px;padding:10px;background:#fff;border:1px solid var(--line);border-radius:10px;">
          <img src="${esc(getProductPrimaryImage(p))}" alt="${esc(p.title)}" style="width:58px;height:58px;object-fit:contain;border-radius:6px;background:#fff;" />
          <div style="flex:1;">
            <strong style="display:block;font-size:14px;">${esc(p.title)}</strong>
            <span style="font-size:12.5px;color:var(--bronze);font-weight:600;">${p.priceTBD ? "Price on Request" : p.noShipping ? formatMoney(p.priceMin) : `${formatMoney(p.priceMin)} (+ ${shippingRangeText()} ship)`}</span>
          </div>
          <a href="#/product/${esc(p.handle)}" class="btn btn-primary btn-sm" onclick="document.getElementById('modalBackdrop').classList.add('hidden')">View</a>
        </div>`).join("")}
    </div>
  `);
}

function openCheckoutPreview() {
  const subtotal = getCartSubtotalINR();
  const hasTBD = state.cart.some((i) => i.isTBD);
  const needsShipping = state.cart.some((i) => !i.isTBD && !i.noShipping);
  const estLow = needsShipping ? subtotal + BRAND.shippingMinINR : subtotal;
  const estHigh = needsShipping ? subtotal + BRAND.shippingMaxINR : subtotal;
  const waSummary = encodeURIComponent(
    [
      `Sat Sri Akal ${BRAND.ownerName} (The Turban Studio)!`,
      `I'd like to confirm this order (Worldwide Order):`,
      ...state.cart.map((i) => `• ${i.qty}× ${i.title}${i.meta ? ` (${i.meta})` : ""}${i.customMsg ? ` | Box text: "${i.customMsg}"` : ""}`),
      hasTBD
        ? `Total: Quote on Request`
        : needsShipping
        ? `Items Subtotal: ${formatMoney(subtotal, true)}\nShipping Charges (varies by city / location): ${shippingRangeText(true)}\nEstimated Total: ${formatMoney(estLow)}–${formatMoney(estHigh, true)}`
        : `Shipping Charges: No extra shipping charges\nEstimated Total: ${formatMoney(subtotal, true)}`,
      `Dhanvaad!`,
    ].join("\n")
  );
  closeCartDrawer();
  openModal(`
    <span class="eyebrow">The Turban Studio · Worldwide Order Inquiry</span>
    <h2 class="display-title" style="font-size:32px;margin:8px 0 8px;">Order Summary</h2>
    <p style="font-size:13px;color:var(--muted);margin-bottom:16px;">Send your order directly to <strong>${esc(BRAND.ownerName)} (${esc(BRAND.phone)})</strong> on WhatsApp to confirm payment${needsShipping ? " &amp; exact city shipping charges" : ""}. For failed transactions or technical issues, email <strong>${esc(BRAND.email)}</strong>.</p>
    <div style="border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:12px 0;margin-bottom:14px;display:flex;flex-direction:column;gap:10px;">
      ${state.cart.map((i) => `
        <div style="display:flex;justify-content:space-between;gap:12px;font-size:13.5px;">
          <div>
            <strong>${i.qty}× ${esc(i.title)}</strong>
            ${i.meta ? `<div style="font-size:11.5px;color:var(--muted);">${esc(i.meta)}</div>` : ""}
            ${i.customMsg ? `<div style="font-size:11.5px;color:var(--bronze);font-style:italic;">Box text: “${esc(i.customMsg)}”</div>` : ""}
          </div>
          <span style="white-space:nowrap;font-weight:600;">${i.isTBD ? "TBD" : formatMoney(i.priceINR * i.qty)}</span>
        </div>`).join("")}
    </div>
    <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;">
      <span>Items Subtotal</span>
      <strong>${formatMoney(subtotal, true)}</strong>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;">
      <span>Shipping Charges${needsShipping ? " (varies by city / location)" : ""}</span>
      <strong>${needsShipping ? shippingRangeText(true) : "None"}</strong>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px;">
      <span>Shipping Region</span>
      <strong>Worldwide Order (from Rajpura, Punjab)</strong>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:17px;margin-bottom:16px;">
      <strong>Estimated Total</strong>
      <strong>${hasTBD ? (subtotal > 0 ? `${formatMoney(subtotal, true)} + TBD` : "Quote on Request") : needsShipping ? `${formatMoney(estLow)}–${formatMoney(estHigh, true)}` : formatMoney(subtotal, true)}</strong>
    </div>
    <p style="font-size:11.5px;color:var(--sale);margin-bottom:16px;">Refund eligible ONLY if wrong color, order mistake, or wrong item — must NOT be washed.</p>
    <a href="https://wa.me/${esc(BRAND.whatsappNumber)}?text=${waSummary}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-full" style="margin-bottom:10px;">Send Order on WhatsApp (${esc(BRAND.phone)}) &rarr;</a>
    <button class="btn btn-outline btn-full" id="confirmDemoOrder">Confirm Demo Order Reference</button>
  `);
  document.getElementById("confirmDemoOrder")?.addEventListener("click", () => {
    const orderNo = `TS-${Math.floor(10000 + Math.random() * 89999)}`;
    state.cart = []; saveCart();
    openModal(`
      <div style="text-align:center;padding:12px 0;">
        <div style="width:54px;height:54px;border-radius:50%;background:rgba(47,93,70,0.14);color:var(--sage);display:flex;align-items:center;justify-content:center;font-size:26px;margin:0 auto 14px;">✓</div>
        <span class="eyebrow" style="justify-content:center;">Demo Order Saved</span>
        <h2 class="display-title" style="font-size:34px;margin:8px 0;">Dhanvaad, Sardar Ji!</h2>
        <p style="color:var(--muted);font-size:14px;margin-bottom:18px;">Reference <strong>#${orderNo}</strong>. For any query message <strong>${esc(BRAND.ownerName)}</strong> at <strong>${esc(BRAND.phone)}</strong>, or email <strong>${esc(BRAND.email)}</strong> for payment/technical issues.</p>
        <a href="#/track-order" class="btn btn-primary" onclick="document.getElementById('modalBackdrop').classList.add('hidden')">Preview Order Tracker</a>
      </div>
    `);
  });
}

function heartIcon(filled) {
  return filled
    ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
    : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
}

// =========================================================================
// Shared Product Card
// =========================================================================
function productCardHTML(p) {
  const isSaved = state.wishlist.includes(p.handle);
  const isGiftBox = p.type.startsWith("gift-box");
  const isFifty = p.type === "fifty";
  const isSensitive = Boolean(p.enable3D);
  const catLabel = CATEGORIES.find((c) => c.id === p.category)?.shortName || "";
  const compareAt = null;

  const cardImg = getProductPrimaryImage(p);

  return `
    <article class="product-card ${isSensitive ? "card-3d" : ""} reveal">
      <div class="pc-media">
        <a href="#/product/${esc(p.handle)}" style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;">
          ${
            isSensitive
              ? `<div class="pc-3d-wrap"><img src="${esc(cardImg)}" alt="${esc(p.title)}" loading="lazy" draggable="false" /></div>`
              : `<img src="${esc(cardImg)}" alt="${esc(p.title)}" loading="lazy" />`
          }
        </a>
        ${
          p.badge
            ? `<div class="pc-badges"><span class="pc-badge ${p.badge.includes("Save") || p.badge.includes("Sale") || p.badge.includes("Off") ? "pc-badge-sale" : p.badge === "Bestseller" || p.badge === "Request Any Shade" || p.badge === "18 Colors" || p.badge === "Combo Deal" ? "pc-badge-gold" : ""}">${esc(p.badge)}</span></div>`
            : ""
        }
        <button class="pc-wish ${isSaved ? "active" : ""}" data-wish="${esc(p.handle)}" aria-label="Save ${esc(p.title)}">
          ${heartIcon(isSaved)}
        </button>
      </div>
      <div class="pc-body">
        <div class="pc-meta">
          <span>${esc(catLabel)}</span>
          ${p.reviewCount ? `<span class="pc-rating">★ ${p.rating.toFixed(1)} (${p.reviewCount})</span>` : ""}
        </div>
        <a href="#/product/${esc(p.handle)}" class="pc-title">${esc(p.title)}</a>
        <p class="pc-sub">${esc(p.subtitle)}</p>
        ${
          isGiftBox
            ? `<div class="pc-swatches" aria-label="Available turban colors">
                ${TURBAN_COLORS.slice(0, 6).map((c) => `<span class="pc-swatch" title="${esc(c.label)}" style="background:${c.hex};"></span>`).join("")}
                <span class="pc-swatch-more">+${TURBAN_COLORS.length - 6} · or request shade</span>
              </div>`
            : isFifty
            ? `<div class="pc-swatches" aria-label="Available fifty colors">
                ${FIFTY_COLORS.slice(0, 7).map((c) => `<span class="pc-swatch" title="${esc(c.name)}" style="background:${c.hex};"></span>`).join("")}
                <span class="pc-swatch-more">+${FIFTY_COLORS.length - 7} shades</span>
              </div>`
            : ""
        }
        <div class="pc-foot">
          <div class="pc-price">
            ${
              p.priceTBD
                ? `<strong style="color:var(--bronze);font-style:italic;">Price TBD</strong>`
                : `<strong>${p.priceMin !== p.priceMax ? `From ${formatMoney(p.priceMin)}` : formatMoney(p.priceMin)}</strong>${p.noShipping ? "" : `<div class="pc-ship-note">+ ${shippingRangeText()} shipping</div>`}`
            }
          </div>
          <a href="#/product/${esc(p.handle)}" class="pc-cta">${isGiftBox ? "Configure" : isFifty ? "Pick Color" : "View"}</a>
        </div>
      </div>
    </article>`;
}

function bindCardActions(root) {
  root.querySelectorAll("[data-wish]").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.preventDefault(); e.stopPropagation();
      toggleWishlist(btn.dataset.wish);
    })
  );
  bindCard3DTilt(root);
}

// =========================================================================
// Reusable Sections: Turban Tying Booking (Call Only) & Customer Feedback
// =========================================================================
function bookingBandHTML() {
  return `
    <section class="section booking-band" id="tyingBooking">
      <div class="container booking-grid">
        <div>
          <span class="eyebrow eyebrow-light">Weddings &amp; Special Occasions · Call Only</span>
          <h2 class="display-title display-title-light" style="font-size:clamp(34px,4.4vw,52px);margin-top:10px;">
            Book <em>Turban Tying</em> for Weddings &amp; Occasions.
          </h2>
          <p style="color:rgba(242,234,224,0.82);margin-top:14px;font-size:15.5px;max-width:520px;">
            Reserve royal Patiala Shahi, Wattan Wali, or groom &amp; family turban-tying service directly with <strong>${esc(BRAND.ownerName)}</strong>. <strong>Bookings are confirmed by phone call ONLY</strong> on the number below.
          </p>
          <a href="tel:${esc(BRAND.phoneHref)}" class="booking-call-pill">
            <span>📞</span>
            <span>Call Only: ${esc(BRAND.phone)}</span>
          </a>
          <p style="color:rgba(235,217,180,0.68);font-size:12px;margin-top:12px;">
            Owner: ${esc(BRAND.ownerName)} · For wedding/occasion tying dates, please call directly (no online booking form).
          </p>
        </div>

        <div class="booking-areas">
          ${BRAND.bookingAreas.map((a) => `
            <div class="booking-area-card">
              <span>${esc(a.tag)}</span>
              <h3>${esc(a.title)}</h3>
              <p>${esc(a.places)}</p>
            </div>`).join("")}
        </div>
      </div>
    </section>
  `;
}

function feedbackSectionHTML() {
  const listHTML = state.feedback
    .slice(0, 6)
    .map(
      (f) => `
      <div class="feedback-item">
        <div class="feedback-item-top">
          <strong>${esc(f.name || "Customer")}</strong>
          <span>${starsHTML(f.rating)}</span>
        </div>
        <p>${esc(f.text)}</p>
        <small>${esc(f.status || "Website Feedback")} · ${esc(f.date || "Just now")}</small>
      </div>`
    )
    .join("");

  return `
    <section class="section section-cream" id="websiteFeedback">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Help Us Improve</span>
            <h2>Website <em>Feedback</em></h2>
          </div>
          <p>Let us know if the website is working smoothly for you, or report any query/issue directly to ${esc(BRAND.ownerName)} or ${esc(BRAND.email)}.</p>
        </div>

        <div class="feedback-grid">
          <div class="info-card">
            <h3 class="display-title" style="font-size:28px;margin-bottom:14px;">Share Your Experience</h3>
            <form id="siteFeedbackForm" style="display:flex;flex-direction:column;gap:14px;">
              <div>
                <div class="config-label" style="margin-bottom:8px;">Rate the Website</div>
                <div class="star-picker" id="fbStarPicker">
                  ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="star-btn ${n <= 5 ? "active" : ""}" data-fb-star="${n}" aria-label="${n} star">★</button>`).join("")}
                </div>
              </div>
              <div>
                <label for="fbStatus" class="config-label" style="margin-bottom:6px;">How is the website working?</label>
                <select id="fbStatus" class="select-input">
                  <option value="Working smoothly">Working smoothly</option>
                  <option value="Minor issue / slow">Minor issue / slow</option>
                  <option value="Order / payment issue">Order / payment issue</option>
                  <option value="Feature suggestion">Feature suggestion</option>
                </select>
              </div>
              <input type="text" id="fbName" class="text-input" placeholder="Your name (optional)" />
              <textarea id="fbText" class="textarea-input" rows="3" placeholder="Tell us what worked well or what we should improve..." required></textarea>
              <div style="display:flex;flex-wrap:wrap;gap:10px;">
                <button type="submit" class="btn btn-primary btn-sm">Submit Feedback</button>
                <a id="fbWaLink" href="https://wa.me/${esc(BRAND.whatsappNumber)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">Send via WhatsApp</a>
                <a id="fbMailLink" href="mailto:${esc(BRAND.email)}" class="btn btn-outline btn-sm">Email Feedback</a>
              </div>
            </form>
          </div>

          <div>
            <h3 class="display-title" style="font-size:26px;margin-bottom:14px;">Recent Customer Feedback</h3>
            <div class="feedback-list" id="fbList">${listHTML}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function bindFeedbackForm() {
  const form = document.getElementById("siteFeedbackForm");
  if (!form) return;
  let rating = 5;
  const starBtns = form.querySelectorAll("[data-fb-star]");
  const syncLinks = () => {
    const nm = document.getElementById("fbName").value.trim() || "Customer";
    const st = document.getElementById("fbStatus").value;
    const tx = document.getElementById("fbText").value.trim() || "Sharing feedback on The Turban Studio website.";
    const msg = `Website Feedback for The Turban Studio\nName: ${nm}\nRating: ${rating}/5\nStatus: ${st}\nComment: ${tx}`;
    document.getElementById("fbWaLink").href = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    document.getElementById("fbMailLink").href = `mailto:${BRAND.email}?subject=${encodeURIComponent("The Turban Studio Website Feedback")}&body=${encodeURIComponent(msg)}`;
  };
  starBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      rating = Number(btn.dataset.fbStar);
      starBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.fbStar) <= rating));
      syncLinks();
    })
  );
  ["fbName", "fbStatus", "fbText"].forEach((id) =>
    document.getElementById(id)?.addEventListener("input", syncLinks)
  );
  syncLinks();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = document.getElementById("fbText").value.trim();
    if (!text) return;
    const entry = {
      name: document.getElementById("fbName").value.trim() || "Customer",
      rating,
      status: document.getElementById("fbStatus").value,
      text,
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    };
    state.feedback.unshift(entry);
    saveFeedback();
    document.getElementById("fbList").innerHTML = state.feedback
      .slice(0, 6)
      .map(
        (f) => `
        <div class="feedback-item">
          <div class="feedback-item-top">
            <strong>${esc(f.name)}</strong>
            <span>${starsHTML(f.rating)}</span>
          </div>
          <p>${esc(f.text)}</p>
          <small>${esc(f.status)} · ${esc(f.date)}</small>
        </div>`
      )
      .join("");
    form.reset();
    rating = 5;
    starBtns.forEach((b) => b.classList.add("active"));
    syncLinks();
    showToast("Dhanvaad! Your website feedback has been saved.");
  });
}

// =========================================================================
// VIEW 1: Editorial Homepage
// =========================================================================
function renderHome() {
  const main = document.getElementById("main-content");
  const giftBoxes = PRODUCTS.filter((p) => p.category === "gift-boxes");
  const turbanFifty = PRODUCTS.filter((p) => p.category === "turban-fifty");
  const baajList = PRODUCTS.filter((p) => p.category === "baaj");
  const brushCombList = PRODUCTS.filter((p) => p.category === "beard-brushes" || p.category === "wooden-combs");
  const pinList = PRODUCTS.filter((p) => p.category === "pagg-pins");
  const accCategories = CATEGORIES.filter((c) => c.id !== "gift-boxes" && c.id !== "turban-fifty");
  const activeStyle = STYLE_GUIDE.find((s) => s.id === state.activeStyleId) || STYLE_GUIDE[0];
  const activeFabric = FABRIC_OPTIONS.find((f) => f.id === state.activeFabricTab) || FABRIC_OPTIONS[0];

  main.innerHTML = `
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <span class="eyebrow eyebrow-light">Sat Sri Akal · Rajpura Turbanator · Nishan Singh Lubana</span>
          <h1 class="hero-title">Crowned in tradition, <em>tied in pride.</em></h1>
          <p class="hero-sub">Official store of <strong>The Turban Studio</strong> (<strong>Rajpura Turbanator · @rajpura_turbanator</strong>) in Rajpura, Punjab. Double-washed, double-stitched Dastaar gift boxes &amp; combos, Single Turban &amp; 18-color Fifty collection, Simple / Royal / Round Head Baaj, and grooming essentials — <strong>Worldwide Order</strong> shipping with prices in INR, CAD, USD &amp; EUR.</p>
          <div class="hero-actions">
            <a href="#/shop/gift-boxes" class="btn btn-gold">Gift Boxes &amp; Combo</a>
            <a href="#/shop/turban-fifty" class="btn btn-outline-light">Turban &amp; Fifty</a>
            <a href="tel:${esc(BRAND.phoneHref)}" class="btn btn-outline-light">📞 Call Booking</a>
          </div>
          <div class="hero-metrics">
            <div class="hero-metric"><strong>${PRODUCTS.length}</strong><span>Curated Products</span></div>
            <div class="hero-metric"><strong>18</strong><span>Fifty Colors</span></div>
            <div class="hero-metric"><strong>Worldwide</strong><span>Orders</span></div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-card hero-card-main">
            <img src="${esc(BRAND.lifestyle.heroBox)}" alt="The Turban Studio Duo matte-black gift box" />
            <div class="hero-float-badge">
              <div>
                <strong>Duo Turban Gift Box</strong>
                <span>Crowned in Tradition · Tied in Pride</span>
              </div>
              <a href="#/product/turban-duo-set" class="hero-float-pill">${formatMoney(3000)}</a>
            </div>
          </div>
          <div class="hero-card">
            <img src="${esc(BRAND.lifestyle.essentialBoxOpen)}" alt="The Turban Studio Essential Gift Box" />
          </div>
          <div class="hero-card">
            <img src="${esc(BRAND.lifestyle.singleBox)}" alt="The Turban Studio Single Turban" />
          </div>
        </div>
      </div>

      <div class="trust-strip">
        <div class="container trust-strip-inner">
          <div class="trust-item"><span class="trust-icon">◆</span><span>Worldwide Order · Shipping ₹50–₹100 (varies by city)</span></div>
          <div class="trust-item"><span class="trust-icon">₹</span><span>View prices in INR, CAD, USD &amp; EUR anytime</span></div>
          <div class="trust-item"><span class="trust-icon">✉</span><span>Any query? Message ${esc(BRAND.phone)}</span></div>
          <div class="trust-item"><span class="trust-icon">↺</span><span>Refund if wrong color / mistake / wrong item (unwashed)</span></div>
        </div>
      </div>
    </section>

    <!-- 1. DASTAAR GIFT BOXES & COMBO WITH ACCESSORIES (Foundation, Essential, Duo ONLY) -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Signature Keepsake Combos</span>
            <h2>Dastaar Gift Boxes &amp; <em>Combo with Accessories</em></h2>
          </div>
          <a href="#/shop/gift-boxes" class="section-link">View All 3 Combos &rarr;</a>
        </div>
        <div class="product-grid product-grid-3">${giftBoxes.map(productCardHTML).join("")}</div>
      </div>
    </section>

    <!-- 2. DASTAAR / TURBAN & FIFTY (Single Turban + Turban Fifty 2 Attached Photos) -->
    <section class="section section-cream">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">New Dedicated Collection</span>
            <h2>Dastaar / <em>Turban &amp; Fifty</em></h2>
            <p style="margin-top:6px;">Single Turban in all 13 shades (plus custom color requests) and Turban Fifty featuring Black (Common), White (Common) &amp; all shades shown in our two Fifty photos.</p>
          </div>
          <a href="#/shop/turban-fifty" class="section-link">Explore Turban &amp; Fifty &rarr;</a>
        </div>
        <div class="two-col-grid">${turbanFifty.map(productCardHTML).join("")}</div>

        <div class="two-col-grid" style="margin-top:24px;" aria-label="Fifty color stack photos">
          <a href="#/product/fifty-cloth" class="fifty-card">
            <img src="./fifty-stack-1.jpg" alt="Turban Fifty Pastel &amp; Bright Shades" loading="lazy" style="aspect-ratio:4/3;object-fit:contain;" />
            <strong>Pastel &amp; Bright Shades</strong>
            <span>10 Shades Shown</span>
          </a>
          <a href="#/product/fifty-cloth" class="fifty-card">
            <img src="./fifty-stack-2.jpg" alt="Turban Fifty Classic &amp; Deep Shades" loading="lazy" style="aspect-ratio:4/3;object-fit:contain;" />
            <strong>Classic &amp; Deep Shades (Black &amp; White Common)</strong>
            <span>10 Shades Shown</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 3. BAAJ / SALAI (Simple Baaj / Salai FIRST!) -->
    <section class="section section-dark">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow eyebrow-light">Pagg Styling Tools</span>
            <h2 class="display-title display-title-light">Baaj / <em>Salai Collection</em></h2>
            <p style="color:rgba(242,234,224,0.72);margin-top:8px;">Original studio photos with subtle hover sensitivity — no spinning 3D. Starting with our Simple Baaj / Salai.</p>
          </div>
          <a href="#/shop/baaj" class="section-link">View Baaj / Salai (3) &rarr;</a>
        </div>
        <div class="product-grid product-grid-3">${baajList.map(productCardHTML).join("")}</div>
      </div>
    </section>

    <!-- 4. BEARD BRUSHES & WOODEN COMBS / KANGA -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Grooming &amp; Hair Care</span>
            <h2>Beard Brushes &amp; <em>Wooden Combs / Kanga</em></h2>
          </div>
          <a href="#/shop/all" class="section-link">Shop All ${PRODUCTS.length} Products &rarr;</a>
        </div>
        <div class="product-grid product-grid-3">${brushCombList.map(productCardHTML).join("")}</div>
      </div>
    </section>

    <!-- 5. PAGG PIN VAULT -->
    <section class="section section-cream">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Pagg Pin Vault</span>
            <h2>Heavy-duty <em>stainless steel pins</em></h2>
          </div>
          <a href="#/shop/pagg-pins" class="section-link">View Pagg Pins (2) &rarr;</a>
        </div>
        <div class="two-col-grid">${pinList.map(productCardHTML).join("")}</div>
      </div>
    </section>

    <!-- 6. TURBAN TYING BOOKING (CALL ONLY — Punjab, India & Dubai) -->
    ${bookingBandHTML()}

    <!-- 7. BROWSE BY CATEGORY -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Everyday Craft</span>
            <h2>Browse grooming <em>categories</em></h2>
          </div>
          <a href="#/shop/all" class="section-link">Browse All ${PRODUCTS.length} Products &rarr;</a>
        </div>
        <div class="category-grid">
          ${accCategories.map((c) => `
            <a href="#/shop/${esc(c.id)}" class="cat-card reveal">
              <img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy" />
              <div class="cat-content">
                <span class="cat-count">${c.count} Items</span>
                <h3>${esc(c.name)}</h3>
                <p>${esc(c.tagline)}</p>
              </div>
            </a>`).join("")}
        </div>
      </div>
    </section>

    <!-- 8. INTERACTIVE PAGG FIT FINDER -->
    <section class="section section-dark">
      <div class="container atelier-grid">
        <div>
          <span class="eyebrow eyebrow-light">Interactive Pagg Fit Finder</span>
          <h2 class="display-title display-title-light" style="font-size:clamp(34px,4.2vw,52px);margin-top:10px;">
            Unsure which <em>length</em> or <em>fabric</em> to gift?
          </h2>
          <p style="color:rgba(242,234,224,0.75);margin-top:14px;max-width:480px;">
            Every The Turban Studio dastaar comes double-stitched and double-washed. Pick the style below for our length &amp; fabric recommendation.
          </p>
          <div class="style-pills">
            ${STYLE_GUIDE.map((s) => `
              <button class="style-pill ${s.id === activeStyle.id ? "active" : ""}" data-style-id="${esc(s.id)}">
                <strong>${esc(s.name)}</strong>
                <span>${esc(s.range)}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="atelier-result">
          <span class="rec-badge">Atelier Recommendation</span>
          <h3 id="recTitle">${esc(activeStyle.name)}</h3>
          <p class="rec-desc" id="recDesc">${esc(activeStyle.desc)}</p>
          <div class="rec-specs">
            <div class="rec-spec"><label>Recommended</label><strong id="recLen">${activeStyle.recommendedLength} meters</strong></div>
            <div class="rec-spec"><label>Stitching</label><strong>Double (Stitched)</strong></div>
            <div class="rec-spec"><label>Best Fabric</label><strong id="recFab">${activeStyle.fabric === "rubia-voile" ? "Rubia Voile" : "Full Voile"}</strong></div>
          </div>
          <a id="recCta" href="#/product/foundation-gift-box?length=${activeStyle.recommendedLength}&fabric=${activeStyle.fabric}" class="btn btn-gold btn-full">
            Configure Foundation Box With These Specs &rarr;
          </a>
          <div class="fabric-toggle-box">
            <div class="fabric-tabs">
              ${FABRIC_OPTIONS.map((f) => `<button class="fabric-tab ${f.id === activeFabric.id ? "active" : ""}" data-fab-tab="${esc(f.id)}">${esc(f.name)} · ${esc(f.tag)}</button>`).join("")}
            </div>
            <p class="fabric-compare-note" id="fabCompareNote">${esc(activeFabric.desc)}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. LIVE GOLD-FOIL BOX PERSONALIZATION -->
    <section class="section">
      <div class="container personalize-grid">
        <div class="foil-box-stage reveal">
          <div class="foil-box-lid">
            ${crestSVG("foil-box-crest")}
            <div class="foil-message" id="homeFoilText">${esc(state.customPreviewMsg)}</div>
            <div class="foil-subnote">The Turban Studio · Custom Gift Edition</div>
          </div>
          <div class="foil-ribbon"></div>
          <span class="stage-caption">Live Gold-Foil Lid Preview</span>
        </div>

        <div class="reveal">
          <span class="eyebrow">Complimentary Personalization</span>
          <h2 class="display-title" style="font-size:clamp(34px,4vw,50px);margin-top:10px;">
            Make his gift box <em>unforgettable.</em>
          </h2>
          <p style="color:var(--muted);margin-top:14px;font-size:15px;">
            Type a name, wedding date, Punjabi or English wish, or royal symbol to preview how it gleams on our matte-black keepsake box.
          </p>
          <div style="margin-top:24px;">
            <label for="homeFoilInput" class="config-label" style="margin-bottom:8px;">Box Inscription <span>Max 48 chars</span></label>
            <input type="text" id="homeFoilInput" class="text-input" maxlength="48" value="${esc(state.customPreviewMsg)}" placeholder="e.g. For My Sardar Ji ♥" />
            <div class="preset-chips">
              <button type="button" class="preset-chip" data-preset="Happy Birthday Sardar Ji ♛">Birthday Note</button>
              <button type="button" class="preset-chip" data-preset="Forever Yours · Harpreet ♥">Romantic Gift</button>
              <button type="button" class="preset-chip" data-preset="Happy Anniversary Paaji">Anniversary</button>
              <button type="button" class="preset-chip" data-preset="Waheguru Ji Ka Khalsa ✦">Blessed Note</button>
            </div>
          </div>
          <div style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap;">
            <a id="homeFoilCta" href="#/product/essential-box?msg=${encodeURIComponent(state.customPreviewMsg)}" class="btn btn-primary">Use on Essential Box &rarr;</a>
            <a href="#/product/single-turban-gift-box" class="btn btn-outline">Single Turban</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 10. CUSTOMER REVIEWS -->
    <section class="section section-cream" style="border-bottom:none;">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Community Voices</span>
            <h2>Loved by Sardar Ji &amp; <em>gift-givers</em></h2>
          </div>
          <p>Trusted ratings: Foundation Box 5.0/5 (35), Essential Box 5.0/5 (23), Duo Box 5.0/5 (2).</p>
        </div>
        <div class="reviews-grid">
          ${REVIEWS.map((r) => `
            <article class="review-card reveal">
              <img src="${esc(r.photo)}" alt="Customer photo of ${esc(r.product)}" class="review-photo" loading="lazy" />
              <div class="review-body">
                <div class="review-stars">${starsHTML(r.rating)}</div>
                <p class="review-text">“${esc(r.text)}”</p>
                <div class="review-author">
                  <div>
                    <strong>${esc(r.name)}</strong>
                    <div style="font-size:11px;color:var(--muted);">${esc(r.location)} · ${esc(r.product)}</div>
                  </div>
                  <span>✓ Verified</span>
                </div>
              </div>
            </article>`).join("")}
        </div>
      </div>
    </section>

    <!-- 11. CUSTOMER WEBSITE FEEDBACK -->
    ${feedbackSectionHTML()}
  `;

  bindCardActions(main);
  bindHomeInteractions();
  bindFeedbackForm();
  observeReveals();
}

function bindHomeInteractions() {
  document.querySelectorAll("[data-style-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeStyleId = btn.dataset.styleId;
      const s = STYLE_GUIDE.find((x) => x.id === state.activeStyleId);
      if (!s) return;
      document.querySelectorAll("[data-style-id]").forEach((b) => b.classList.toggle("active", b === btn));
      document.getElementById("recTitle").textContent = s.name;
      document.getElementById("recDesc").textContent = s.desc;
      document.getElementById("recLen").textContent = `${s.recommendedLength} meters`;
      document.getElementById("recFab").textContent = s.fabric === "rubia-voile" ? "Rubia Voile" : "Full Voile";
      document.getElementById("recCta").href = `#/product/foundation-gift-box?length=${s.recommendedLength}&fabric=${s.fabric}`;
    });
  });
  document.querySelectorAll("[data-fab-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeFabricTab = btn.dataset.fabTab;
      const f = FABRIC_OPTIONS.find((x) => x.id === state.activeFabricTab);
      document.querySelectorAll("[data-fab-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      document.getElementById("fabCompareNote").textContent = f.desc;
    });
  });
  const input = document.getElementById("homeFoilInput");
  const foilText = document.getElementById("homeFoilText");
  const foilCta = document.getElementById("homeFoilCta");
  const syncFoil = (val) => {
    state.customPreviewMsg = val;
    foilText.textContent = val.trim() || "Your Custom Name or Note";
    foilCta.href = `#/product/essential-box?msg=${encodeURIComponent(val.trim())}`;
  };
  input?.addEventListener("input", (e) => syncFoil(e.target.value));
  document.querySelectorAll("[data-preset]").forEach((chip) => {
    chip.addEventListener("click", () => { input.value = chip.dataset.preset; syncFoil(chip.dataset.preset); });
  });
}

// =========================================================================
// VIEW 2: Shop & Filtered Catalog (15 Products)
// =========================================================================
function renderShop(categoryId = "all") {
  const main = document.getElementById("main-content");
  const activeCat = categoryId === "all" ? null : CATEGORIES.find((c) => c.id === categoryId);
  const title = activeCat ? activeCat.name : `Shop All ${PRODUCTS.length} Products`;
  const sub = activeCat
    ? activeCat.id === "baaj"
      ? `${activeCat.tagline}`
      : `${activeCat.tagline} · Shipping charges ${shippingRangeText(true)} (vary by city / location).`
    : `Worldwide Order · Standard shipping ${shippingRangeText(true)} (no shipping charges on Baaj / Salai) · Prices in INR, CAD, USD & EUR.`;

  main.innerHTML = `
    <section class="shop-hero">
      <div class="container">
        <span class="eyebrow eyebrow-light">The Turban Studio · Worldwide Order</span>
        <h1>${esc(title)}</h1>
        <p>${esc(sub)}</p>
      </div>
    </section>

    <section class="section" style="padding-top:20px;">
      <div class="container">
        <div class="filter-toolbar">
          <div class="filter-pills">
            <a href="#/shop/all" class="filter-pill ${categoryId === "all" ? "active" : ""}">All (${PRODUCTS.length})</a>
            ${CATEGORIES.map((c) => `<a href="#/shop/${esc(c.id)}" class="filter-pill ${categoryId === c.id ? "active" : ""}">${esc(c.shortName)} (${c.count})</a>`).join("")}
          </div>
          <div class="filter-controls">
            <input type="search" id="shopFilterSearch" class="text-input" placeholder="Filter by keyword..." value="${esc(state.shopQuery)}" style="width:190px;padding:8px 14px;border-radius:999px;font-size:12.5px;" />
            <select id="shopSortSelect" class="sort-select" aria-label="Sort products">
              <option value="featured" ${state.shopSort === "featured" ? "selected" : ""}>Sort: Featured</option>
              <option value="price-asc" ${state.shopSort === "price-asc" ? "selected" : ""}>Price: Low to High</option>
              <option value="price-desc" ${state.shopSort === "price-desc" ? "selected" : ""}>Price: High to Low</option>
              <option value="reviews" ${state.shopSort === "reviews" ? "selected" : ""}>Most Reviewed</option>
            </select>
          </div>
        </div>
        <div class="product-grid" id="shopGrid"></div>
      </div>
    </section>
  `;

  const renderGrid = () => {
    let list = categoryId === "all" ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === categoryId);
    const q = state.shopQuery.trim().toLowerCase();
    if (q) list = list.filter((p) => `${p.title} ${p.subtitle} ${p.shortDesc}`.toLowerCase().includes(q));
    if (state.shopSort === "featured") list.sort((a, b) => a.featuredRank - b.featuredRank);
    if (state.shopSort === "price-asc") list.sort((a, b) => (a.priceTBD ? 9999 : a.priceMin) - (b.priceTBD ? 9999 : b.priceMin));
    if (state.shopSort === "price-desc") list.sort((a, b) => b.priceMin - a.priceMin);
    if (state.shopSort === "reviews") list.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));

    const grid = document.getElementById("shopGrid");
    if (!list.length) {
      grid.innerHTML = `<p style="color:var(--muted);grid-column:1/-1;padding:36px 0;">No matching products found.</p>`;
      return;
    }
    grid.innerHTML = list.map(productCardHTML).join("");
    bindCardActions(grid);
    observeReveals();
  };

  renderGrid();
  document.getElementById("shopSortSelect").addEventListener("change", (e) => { state.shopSort = e.target.value; renderGrid(); });
  document.getElementById("shopFilterSearch").addEventListener("input", (e) => { state.shopQuery = e.target.value; renderGrid(); });
}

// =========================================================================
// VIEW 3: Product Detail
// =========================================================================
function renderProduct(handle, params = new URLSearchParams()) {
  const product = getProductByHandle(handle);
  if (!product) { renderShop("all"); return; }

  const main = document.getElementById("main-content");
  const isGiftBox = product.type.startsWith("gift-box");
  const isDuo = product.type === "gift-box-duo";
  const isFifty = product.type === "fifty";
  const isSensitive = Boolean(product.enable3D);

  const initLen = Number(params.get("length"));
  const initColorParam = params.get("color");
  const initVariant =
    product.variants && initColorParam
      ? product.variants.find((v) => v.id === initColorParam) || product.variants[0]
      : product.variants
      ? product.variants[0]
      : null;

  const cfg = {
    qty: 1,
    activeImg: (initVariant && initVariant.image) || getProductPrimaryImage(product),
    variantId: initVariant ? initVariant.id : null,
    color: product.defaultColor || "cream",
    length: product.lengths?.includes(initLen) ? initLen : product.defaultLength || 6.5,
    fabric: params.get("fabric") === "rubia-voile" ? "rubia-voile" : "full-voile",
    fifty: "black",
    baaj: product.baajChoices?.[0] || "royal-engraved",
    color2: product.defaultColor2 || "navy-blue",
    length2: 6.5,
    fabric2: "full-voile",
    duoTab: 1,
    customMsg: params.get("msg") || "",
    shadeRequest: "",
    customerName: "",
  };

  const catObj = CATEGORIES.find((c) => c.id === product.category);
  const related = PRODUCTS.filter((p) => p.handle !== product.handle)
    .sort((a, b) => (a.category === product.category ? -1 : 1))
    .slice(0, 4);
  const workingAddons = [
    getProductByHandle("simple-baaj-salai"),
    getProductByHandle("royal-engraved-baaj-salai"),
    getProductByHandle("round-head-baaj-salai"),
  ].filter((a) => a && a.handle !== product.handle);

  const galleryImgs = Array.from(new Set([getProductPrimaryImage(product), ...(product.images || [])]));

  const buildShadeRequestMessage = () => {
    const reqColor = cfg.shadeRequest.trim();
    const who = cfg.customerName.trim();
    const lines = [
      `Sat Sri Akal ${BRAND.ownerName} (The Turban Studio)!`,
      who ? `Name: ${who}` : null,
      `Product: ${product.title}`,
    ];
    if (isGiftBox) {
      const c1 = TURBAN_COLORS.find((c) => c.id === cfg.color)?.name || cfg.color;
      const fab1 = cfg.fabric === "rubia-voile" ? "Rubia Voile" : "Full Voile";
      lines.push(reqColor ? `Requested Color: ${reqColor}` : `Selected Color: ${c1}`);
      if (isDuo) {
        const c2 = TURBAN_COLORS.find((c) => c.id === cfg.color2)?.name || cfg.color2;
        const fab2 = cfg.fabric2 === "rubia-voile" ? "Rubia Voile" : "Full Voile";
        lines.push(`Pagg 1: ${c1}, ${cfg.length}m, Double Stitched, ${fab1}`);
        lines.push(`Pagg 2: ${c2}, ${cfg.length2}m, Double Stitched, ${fab2}`);
      } else {
        lines.push(`Specs: ${cfg.length}m, Double Stitched, ${fab1}, ${cfg.fifty === "black" ? "Black" : "White"} Fifty`);
      }
      if (product.baajChoices) {
        const bName = BAAJ_STYLES.find((b) => b.id === cfg.baaj)?.name;
        if (bName) lines.push(`Baaj: ${bName}`);
      }
      if (cfg.customMsg.trim()) lines.push(`Box Message: "${cfg.customMsg.trim()}"`);
    } else if (product.variants) {
      const v = product.variants.find((x) => x.id === cfg.variantId) || product.variants[0];
      lines.push(`Selected Option: ${v.label}`);
      if (reqColor) lines.push(`Requested Shade/Note: ${reqColor}`);
    }
    lines.push(
      product.noShipping
        ? `Shipping: Worldwide Order (no extra shipping charges on Baaj / Salai). Please confirm availability. Dhanvaad!`
        : `Shipping: Worldwide Order (${shippingRangeText(true)}, varies by city). Please confirm availability & final total. Dhanvaad!`
    );
    return lines.filter(Boolean).join("\n");
  };

  const syncShadeRequestLinks = () => {
    const waBtn = document.getElementById("waShadeBtn");
    const smsBtn = document.getElementById("smsShadeBtn");
    const encoded = encodeURIComponent(buildShadeRequestMessage());
    if (waBtn) waBtn.href = `https://wa.me/${BRAND.whatsappNumber}?text=${encoded}`;
    if (smsBtn) smsBtn.href = `sms:+${BRAND.whatsappNumber}?body=${encoded}`;
  };

  main.innerHTML = `
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Home</a> <span>/</span>
        <a href="#/shop/${esc(product.category)}">${esc(catObj?.shortName || "Shop")}</a> <span>/</span>
        <span style="color:var(--ink);font-weight:600;">${esc(product.title)}</span>
      </nav>

      <div class="pdp-grid">
        <div class="pdp-gallery">
          ${
            isSensitive
              ? `<div class="pdp-sensitive-stage" id="pdpSensitiveStage">
                   <div class="pdp-sensitive-wrap">
                     <img id="pdpSensitiveImg" src="${esc(cfg.activeImg)}" alt="${esc(product.title)}" draggable="false" />
                   </div>
                   ${isFifty ? `<span class="pdp-color-tag" id="pdpColorTag">${esc(initVariant?.label || "")}</span>` : ""}
                 </div>
                 <div class="pdp-main-img-wrap hidden" id="pdpFlatWrap">
                   <img id="pdpFlatImg" src="${esc(galleryImgs[1] || galleryImgs[0])}" alt="${esc(product.title)}" />
                 </div>`
              : `<div class="pdp-main-img-wrap" id="pdpGalleryWrap">
                   <img id="pdpMainImg" src="${esc(cfg.activeImg)}" alt="${esc(product.title)}" />
                   <span class="pdp-color-tag" id="pdpColorTag">${esc(product.primaryImageTag || TURBAN_COLORS.find((c) => c.id === cfg.color)?.name || "Cream")}</span>
                 </div>`
          }

          <div class="pdp-thumbs" id="pdpThumbs">
            ${galleryImgs.map((src, idx) => `
              <button class="pdp-thumb ${src === cfg.activeImg ? "active" : ""}" data-thumb-idx="${idx}" data-thumb-src="${esc(src)}" aria-label="View photo ${idx + 1}">
                <img src="${esc(src)}" alt="" style="${isSensitive ? "object-fit:contain;background:#fff;padding:2px;" : ""}" loading="lazy" />
              </button>`).join("")}
          </div>
        </div>

        <div class="pdp-details">
          <div class="pdp-info-eyebrow">
            <span>THE TURBAN STUDIO · WORLDWIDE ORDER</span>
            ${product.badge ? `<span class="pc-badge pc-badge-gold">${esc(product.badge)}</span>` : ""}
          </div>
          <h1 class="pdp-title">${esc(product.title)}</h1>
          <p class="pdp-subtitle">${esc(product.subtitle)}</p>

          ${product.reviewCount ? `<div class="pdp-rating-row"><span class="stars">${starsHTML(product.rating)}</span><strong>${product.rating.toFixed(1)}/5</strong><span>(${product.reviewCount} verified reviews)</span></div>` : ""}

          <div class="pdp-price-card" id="pdpPriceCard"></div>
          <p class="pdp-desc">${esc(product.shortDesc)}</p>

          <div id="pdpConfigMount"></div>

          <div class="pdp-actions" id="pdpPrimaryAtc">
            <div class="qty-stepper">
              <button id="pdpQtyDec" aria-label="Decrease quantity">−</button>
              <span id="pdpQtyVal">1</span>
              <button id="pdpQtyInc" aria-label="Increase quantity">+</button>
            </div>
            <button class="btn btn-primary" style="flex:1;min-height:48px;" id="pdpAddBtn">${product.priceTBD ? "Add Inquiry to Bag (Price TBD)" : "Add to Bag"}</button>
            <button class="icon-btn" style="border:1.5px solid var(--line);width:48px;height:48px;color:var(--ink);" data-wish="${esc(product.handle)}" aria-label="Save to wishlist">
              ${heartIcon(state.wishlist.includes(product.handle))}
            </button>
          </div>

          ${isGiftBox ? refundBoxHTML() : ""}

          ${isGiftBox ? `
            <div class="addon-box">
              <h4>Pair With Your Dastaar Box</h4>
              ${workingAddons.slice(0, 2).map((a) => `
                <div class="addon-row">
                  <img src="${esc(getProductPrimaryImage(a))}" alt="${esc(a.title)}" style="object-fit:contain;background:#fff;padding:2px;" />
                  <div class="addon-info">
                    <strong>${esc(a.title)}</strong>
                    <span>${a.priceTBD ? "Price TBD" : a.noShipping ? formatMoney(a.variants[0].price) : `${formatMoney(a.variants[0].price)} (+ ${shippingRangeText()} ship)`}</span>
                  </div>
                  <button class="btn btn-outline btn-sm" data-addon-add="${esc(a.handle)}">+ Add</button>
                </div>`).join("")}
            </div>` : ""}

          <div class="accordions" id="pdpAccordions">
            ${
              product.included
                ? `<div class="acc-item open"><button class="acc-trigger">What’s Included in the Box? <span class="acc-plus">+</span></button><div class="acc-panel"><ul>${product.included.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div></div>`
                : `<div class="acc-item open"><button class="acc-trigger">Craftsmanship &amp; Details <span class="acc-plus">+</span></button><div class="acc-panel"><ul>${(product.specs || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div></div>`
            }
            ${isGiftBox ? `
              <div class="acc-item"><button class="acc-trigger">Fabric Information (Full Voile vs. Rubia Voile) <span class="acc-plus">+</span></button><div class="acc-panel"><p>Every pagg arrives <strong>double-washed &amp; double-stitched</strong>, ready to tie right out of the box.</p><ul style="margin-top:8px;"><li><strong>Full Voile (Lightweight):</strong> Soft, airy, breathable weave for everyday comfort.</li><li><strong>Rubia Voile (Medium Weight):</strong> Richer crisp body giving fuller Patiala Shahi crown volume.</li></ul></div></div>
              <div class="acc-item"><button class="acc-trigger">Pagg Length Guide <span class="acc-plus">+</span></button><div class="acc-panel"><ul><li><strong>4.0 – 5.5 m:</strong> Youth, Gol Parna, Dumalla, or UK style</li><li><strong>6.0 – 6.5 m:</strong> Most common everyday Semi-Patiala &amp; Wattan Wali</li><li><strong>7.5 m (Gift Safe):</strong> Patiala Shahi &amp; safest choice when unsure</li><li><strong>8.0 – 8.5 m:</strong> Extra-full royal layered Patiala Shahi crowns</li></ul></div></div>
              <div class="acc-item"><button class="acc-trigger">Washing &amp; Care Guide <span class="acc-plus">+</span></button><div class="acc-panel"><ul><li>Cold gentle wash separately with mild detergent for the first two washes.</li><li>Avoid bleach or high-heat tumble drying. Line dry in shade.</li></ul></div></div>
            ` : ""}
            <div class="acc-item">
              <button class="acc-trigger">Worldwide Order Shipping &amp; Refund Policy <span class="acc-plus">+</span></button>
              <div class="acc-panel"><p>We accept <strong>Worldwide Orders</strong> shipped from Rajpura, Punjab within 2–3 business days. ${product.noShipping ? `<strong>No extra shipping charges</strong> on ${esc(product.title)}.` : `<strong>Shipping charges: ${shippingRangeText(true)}</strong> (varies by city / location).`} <strong>Refund Policy:</strong> Refund accepted <strong>only</strong> if the color is incorrect, there is a mistake in your order, or the wrong item was sent — and the item <strong>must NOT be washed</strong>. Contact ${esc(BRAND.ownerName)} (${esc(BRAND.phone)}) or email ${esc(BRAND.email)} within 48 hours of delivery.</p></div>
            </div>
          </div>
        </div>
      </div>

      <section style="padding:48px 0 64px;border-top:1px solid var(--line);">
        <div class="section-head">
          <div><span class="eyebrow">You May Also Like</span><h2>Pair with <em>these favorites</em></h2></div>
          <a href="#/shop/all" class="section-link">View All &rarr;</a>
        </div>
        <div class="product-grid">${related.map(productCardHTML).join("")}</div>
      </section>
    </div>

    <div class="sticky-atc" id="stickyAtc">
      <div class="container sticky-atc-inner">
        <div class="sticky-atc-info"><strong>${esc(product.title)}</strong><span id="stickyAtcMeta"></span></div>
        <button class="btn btn-gold btn-sm" id="stickyAtcBtn">${product.priceTBD ? "Add Inquiry" : "Add to Bag"}</button>
      </div>
    </div>
  `;

  if (isSensitive) {
    bindSensitiveStageTilt(document.getElementById("pdpSensitiveStage"));
  }

  const showGiftMainImage = (src, tagText) => {
    const imgEl = document.getElementById("pdpMainImg");
    const tag = document.getElementById("pdpColorTag");
    if (imgEl) imgEl.src = src;
    if (tag && tagText) tag.textContent = tagText;
  };

  const resolveTagForImage = (src) => {
    if (product.primaryImage && src === product.primaryImage && product.primaryImageTag) return product.primaryImageTag;
    if (product.colorImages) {
      const m = Object.entries(product.colorImages).find(([, url]) => url === src);
      if (m) return TURBAN_COLORS.find((c) => c.id === m[0])?.name || "";
    }
    if (src.includes("close_box")) return "Custom Box";
    if (src.includes("ivory_turban_fabric")) return "Cream Fabric";
    return TURBAN_COLORS.find((c) => c.id === cfg.color)?.name || "";
  };

  const updatePricingUI = () => {
    const priceCard = document.getElementById("pdpPriceCard");
    const stickyMeta = document.getElementById("stickyAtcMeta");
    const addBtn = document.getElementById("pdpAddBtn");
    const reqColor = cfg.shadeRequest.trim();

    if (product.priceTBD) {
      priceCard.innerHTML = `
        <div class="pdp-price-main">
          <span class="price-tbd-tag">Price on Request · Discuss Later</span>
          <span class="ship-chip">Worldwide Order · ${esc(BRAND.phone)}</span>
        </div>
        <div class="price-breakdown">Message ${esc(BRAND.ownerName)} on WhatsApp/SMS for latest price, bulk orders, or custom shade matching.</div>`;
      if (isGiftBox) {
        const activeName = reqColor
          ? `Requested: ${reqColor}`
          : TURBAN_COLORS.find((c) => c.id === cfg.color)?.name || "";
        stickyMeta.textContent = `${activeName} · ${cfg.length}m · Price TBD`;
      } else {
        const v = product.variants?.find((x) => x.id === cfg.variantId) || product.variants?.[0];
        stickyMeta.textContent = `${v ? v.label : ""} · Price TBD`;
      }
      addBtn.textContent = `Add Inquiry to Bag — Price TBD`;
      syncShadeRequestLinks();
      return;
    }

    if (isGiftBox) {
      const pInfo = computeGiftBoxPrice(product, cfg);
      priceCard.innerHTML = `
        <div class="pdp-price-main">
          <strong>${formatMoney(pInfo.price)}</strong>
          <span class="ship-chip">+ ${shippingRangeText()} shipping</span>
        </div>
        <div class="price-breakdown">Shipping charges ${shippingRangeText(true)} vary by city / location · Est. total ${formatMoney(pInfo.price + BRAND.shippingMinINR)}–${formatMoney(pInfo.price + BRAND.shippingMaxINR, true)} · Double (Stitched) Included</div>`;
      const activeCol = reqColor
        ? `Requested: ${reqColor}`
        : TURBAN_COLORS.find((c) => c.id === cfg.color)?.name || "";
      stickyMeta.textContent = `${activeCol} · ${cfg.length}m · ${formatMoney(pInfo.price)} (+ ${shippingRangeText()} ship)`;
      addBtn.textContent = `Add to Bag — ${formatMoney(pInfo.price * cfg.qty)}`;
      syncShadeRequestLinks();
    } else {
      const v = product.variants.find((x) => x.id === cfg.variantId) || product.variants[0];
      if (product.noShipping) {
        priceCard.innerHTML = `
          <div class="pdp-price-main">
            <strong>${formatMoney(v.price)}</strong>
          </div>
          <div class="price-breakdown">${esc(product.optionLabel)}: ${esc(v.label)} · No shipping charges · ${state.currency}</div>`;
        stickyMeta.textContent = `${v.label} · ${formatMoney(v.price, true)}`;
      } else {
        priceCard.innerHTML = `
          <div class="pdp-price-main">
            <strong>${formatMoney(v.price)}</strong>
            <span class="ship-chip">+ ${shippingRangeText()} shipping</span>
          </div>
          <div class="price-breakdown">${esc(product.optionLabel)}: ${esc(v.label)} · Shipping charges ${shippingRangeText(true)} vary by city / location · Est. total ${formatMoney(v.price + BRAND.shippingMinINR)}–${formatMoney(v.price + BRAND.shippingMaxINR, true)}</div>`;
        stickyMeta.textContent = `${v.label} · ${formatMoney(v.price)} (+ ${shippingRangeText()} ship)`;
      }
      addBtn.textContent = `Add to Bag — ${formatMoney(v.price * cfg.qty)}`;
    }
  };

  const renderConfigurator = () => {
    const mount = document.getElementById("pdpConfigMount");

    if (isGiftBox) {
      const showT2 = isDuo && cfg.duoTab === 2;
      const activeId = showT2 ? cfg.color2 : cfg.color;
      const selColor = TURBAN_COLORS.find((c) => c.id === activeId) || TURBAN_COLORS[0];
      const curLen = showT2 ? cfg.length2 : cfg.length;
      const curFab = showT2 ? cfg.fabric2 : cfg.fabric;

      mount.innerHTML = `
        ${isDuo ? `
          <div class="duo-tabs">
            <button class="duo-tab ${cfg.duoTab === 1 ? "active" : ""}" data-duo-tab="1">Pagg 1 · ${esc(TURBAN_COLORS.find((c) => c.id === cfg.color)?.name)}</button>
            <button class="duo-tab ${cfg.duoTab === 2 ? "active" : ""}" data-duo-tab="2">Pagg 2 · ${esc(TURBAN_COLORS.find((c) => c.id === cfg.color2)?.name)}</button>
          </div>` : ""}

        <div class="config-group">
          <div class="config-label">${isDuo ? `Pagg ${cfg.duoTab} Color` : "Turban Color"} <span>${esc(selColor.label)}</span></div>
          <div class="swatch-grid">
            ${TURBAN_COLORS.map((c) => `
              <button class="swatch-btn ${c.id === activeId ? "active" : ""}" data-color-id="${esc(c.id)}" title="${esc(c.label)}" aria-label="${esc(c.label)}">
                <span class="sw-fill" style="background:${c.hex};"></span>
              </button>`).join("")}
          </div>

          <div class="shade-request-box">
            <div class="shade-request-head">Request Any Color — Message ${esc(BRAND.ownerName)}</div>
            <p class="shade-request-sub">For any custom color or query, type it below and message <strong>${esc(BRAND.phone)}</strong> directly on WhatsApp or SMS.</p>
            <input type="text" id="customShadeRequest" class="text-input" value="${esc(cfg.shadeRequest)}" placeholder="Write the color you want (e.g. Bottle Green, Sky Blue, Mustard)..." />
            <input type="text" id="customShadeCustomer" class="text-input" value="${esc(cfg.customerName)}" placeholder="Your name (optional)" />
            <div class="shade-request-actions">
              <a id="waShadeBtn" href="https://wa.me/${esc(BRAND.whatsappNumber)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">Chat on WhatsApp &rarr;</a>
              <a id="smsShadeBtn" href="sms:+${esc(BRAND.whatsappNumber)}" class="btn btn-outline btn-sm">Text Us (SMS)</a>
            </div>
          </div>
        </div>

        <div class="config-group">
          <div class="config-label">Length <button type="button" class="inline-help" id="openLenGuideBtn">Which length do I need?</button></div>
          <div class="pill-options">
            ${product.lengths.map((len) => {
              const sub = len === 6.5 ? "Most Common" : len === 7.5 ? "Gift Safe" : "";
              return `<button class="opt-pill ${len === curLen ? "active" : ""}" data-len="${len}">${len}m${sub ? `<small>${sub}</small>` : ""}</button>`;
            }).join("")}
          </div>
        </div>

        <div class="config-group">
          <div class="config-label">Stitching <span>Included on all The Turban Studio paggs</span></div>
          <div class="stitch-badge">✓ Double (Stitched) Normal Pagg</div>
        </div>

        <div class="config-group">
          <div class="config-label">Fabric</div>
          <div class="pill-options">
            ${FABRIC_OPTIONS.map((f) => `<button class="opt-pill ${curFab === f.id ? "active" : ""}" data-fab="${esc(f.id)}">${esc(f.name)}<small>${esc(f.tag)}</small></button>`).join("")}
          </div>
        </div>

        <div class="config-group">
          <div class="config-label">Fifty (Under-Turban Cloth)</div>
          <div class="pill-options">
            <button class="opt-pill ${cfg.fifty === "black" ? "active" : ""}" data-fifty="black">● Black (Common)</button>
            <button class="opt-pill ${cfg.fifty === "white" ? "active" : ""}" data-fifty="white">○ White (Common)</button>
          </div>
        </div>

        ${product.baajChoices ? `
          <div class="config-group">
            <div class="config-label">Choose Your Baaj / Salai</div>
            <div class="baaj-grid" style="grid-template-columns:repeat(${product.baajChoices.length},1fr);">
              ${product.baajChoices.map((bid) => BAAJ_STYLES.find((b) => b.id === bid)).filter(Boolean).map((b) => `
                <button class="baaj-card ${cfg.baaj === b.id ? "active" : ""}" data-baaj="${esc(b.id)}">
                  <img src="${esc(b.image)}" alt="${esc(b.name)}" />
                  <strong>${esc(b.name)}</strong>
                  <span>${esc(b.note)}</span>
                </button>`).join("")}
            </div>
          </div>` : ""}

        <div class="config-group">
          <div class="config-label">Custom Name / Message on Box <span>Complimentary · Optional</span></div>
          <input type="text" id="pdpCustomMsg" class="text-input" maxlength="48" value="${esc(cfg.customMsg)}" placeholder="e.g. Happy Birthday Sardar Ji ♛" />
          <div class="mini-foil-preview">
            <span>Live Box Lid Preview</span>
            <em id="pdpMiniFoil">${esc(cfg.customMsg.trim() || "THE TURBAN STUDIO")}</em>
          </div>
        </div>
      `;

      syncShadeRequestLinks();

      mount.querySelectorAll("[data-duo-tab]").forEach((btn) =>
        btn.addEventListener("click", () => {
          cfg.duoTab = Number(btn.dataset.duoTab);
          const colId = cfg.duoTab === 2 ? cfg.color2 : cfg.color;
          const colObj = TURBAN_COLORS.find((c) => c.id === colId);
          if (product.colorImages[colId]) showGiftMainImage(product.colorImages[colId], `P${cfg.duoTab}: ${colObj.name}`);
          renderConfigurator();
        })
      );
      mount.querySelectorAll("[data-color-id]").forEach((btn) =>
        btn.addEventListener("click", () => {
          const cid = btn.dataset.colorId;
          const cObj = TURBAN_COLORS.find((c) => c.id === cid);
          if (showT2) cfg.color2 = cid; else cfg.color = cid;
          if (product.colorImages[cid]) showGiftMainImage(product.colorImages[cid], isDuo ? `P${cfg.duoTab}: ${cObj.name}` : cObj.name);
          renderConfigurator(); updatePricingUI();
        })
      );
      document.getElementById("customShadeRequest")?.addEventListener("input", (e) => {
        cfg.shadeRequest = e.target.value;
        updatePricingUI();
      });
      document.getElementById("customShadeCustomer")?.addEventListener("input", (e) => {
        cfg.customerName = e.target.value;
        syncShadeRequestLinks();
      });
      mount.querySelectorAll("[data-len]").forEach((btn) =>
        btn.addEventListener("click", () => {
          if (showT2) cfg.length2 = Number(btn.dataset.len);
          else cfg.length = Number(btn.dataset.len);
          renderConfigurator(); updatePricingUI();
        })
      );
      mount.querySelectorAll("[data-fab]").forEach((btn) =>
        btn.addEventListener("click", () => {
          if (showT2) cfg.fabric2 = btn.dataset.fab;
          else cfg.fabric = btn.dataset.fab;
          renderConfigurator(); updatePricingUI();
        })
      );
      mount.querySelectorAll("[data-fifty]").forEach((btn) =>
        btn.addEventListener("click", () => { cfg.fifty = btn.dataset.fifty; renderConfigurator(); updatePricingUI(); })
      );
      mount.querySelectorAll("[data-baaj]").forEach((btn) =>
        btn.addEventListener("click", () => { cfg.baaj = btn.dataset.baaj; renderConfigurator(); updatePricingUI(); })
      );
      document.getElementById("pdpCustomMsg")?.addEventListener("input", (e) => {
        cfg.customMsg = e.target.value;
        document.getElementById("pdpMiniFoil").textContent = cfg.customMsg.trim() || "THE TURBAN STUDIO";
        syncShadeRequestLinks();
      });
      document.getElementById("openLenGuideBtn")?.addEventListener("click", () => {
        openModal(`
          <span class="eyebrow">Pagg Length Guide</span>
          <h2 class="display-title" style="font-size:32px;margin:8px 0 14px;">Choosing the right length</h2>
          <table class="compare-table">
            <thead><tr><th>Style</th><th>Length</th><th>Recommended</th></tr></thead>
            <tbody>${STYLE_GUIDE.map((s) => `<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.range)}</td><td>${s.recommendedLength}m · Double Stitched</td></tr>`).join("")}</tbody>
          </table>
          <p style="font-size:12.5px;color:var(--muted);margin-top:14px;">Gift tip: When unsure, always choose <strong>7.5 meters</strong>.</p>
        `);
      });
    } else if (isFifty) {
      const selV = product.variants.find((x) => x.id === cfg.variantId) || product.variants[0];
      mount.innerHTML = `
        <div class="config-group">
          <div class="config-label">Choose Fifty Color <span>${esc(selV.label)}</span></div>
          <div class="swatch-grid">
            ${product.variants.map((v) => `
              <button class="swatch-btn ${cfg.variantId === v.id ? "active" : ""}" data-var-id="${esc(v.id)}" title="${esc(v.label)}" aria-label="${esc(v.label)}">
                <span class="sw-fill" style="background:${v.hex};"></span>
              </button>`).join("")}
          </div>
          <div class="pill-options" style="margin-top:12px;">
            ${product.variants.slice(0, 2).map((v) => `
              <button class="opt-pill ${cfg.variantId === v.id ? "active" : ""}" data-var-id="${esc(v.id)}">${esc(v.label)}</button>`).join("")}
          </div>
        </div>
        <div class="shade-request-box">
          <div class="shade-request-head">Message ${esc(BRAND.ownerName)} for Custom Fifty Shade / Bulk Pack</div>
          <p class="shade-request-sub">Need a different Fifty shade or bulk wedding pack? Send a quick message on WhatsApp or SMS to <strong>${esc(BRAND.phone)}</strong>.</p>
          <input type="text" id="customShadeRequest" class="text-input" value="${esc(cfg.shadeRequest)}" placeholder="Any extra shade or quantity note (optional)..." />
          <div class="shade-request-actions">
            <a id="waShadeBtn" href="https://wa.me/${esc(BRAND.whatsappNumber)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">Chat on WhatsApp &rarr;</a>
            <a id="smsShadeBtn" href="sms:+${esc(BRAND.whatsappNumber)}" class="btn btn-outline btn-sm">Text Us (SMS)</a>
          </div>
        </div>
      `;
      syncShadeRequestLinks();
      mount.querySelectorAll("[data-var-id]").forEach((btn) =>
        btn.addEventListener("click", () => {
          cfg.variantId = btn.dataset.varId;
          const v = product.variants.find((x) => x.id === cfg.variantId);
          if (v?.image) {
            document.getElementById("pdpFlatWrap").classList.add("hidden");
            document.getElementById("pdpSensitiveStage").classList.remove("hidden");
            document.getElementById("pdpSensitiveImg").src = v.image;
            const tag = document.getElementById("pdpColorTag");
            if (tag) tag.textContent = v.label;
            document.querySelectorAll(".pdp-thumb").forEach((t) => t.classList.toggle("active", t.dataset.thumbSrc === v.image));
          }
          renderConfigurator(); updatePricingUI();
        })
      );
      document.getElementById("customShadeRequest")?.addEventListener("input", (e) => {
        cfg.shadeRequest = e.target.value;
        syncShadeRequestLinks();
      });
    } else if (product.variants && product.variants.length > 1) {
      mount.innerHTML = `
        <div class="config-group">
          <div class="config-label">${esc(product.optionLabel)}</div>
          <div class="pill-options">
            ${product.variants.map((v) => `
              <button class="opt-pill ${cfg.variantId === v.id ? "active" : ""}" data-var-id="${esc(v.id)}">
                ${v.hex ? `<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${v.hex};margin-right:6px;border:1px solid rgba(0,0,0,0.2);"></span>` : ""}${esc(v.label)}
                <small>${v.price === 0 ? "Price TBD" : formatMoney(v.price)}</small>
              </button>`).join("")}
          </div>
        </div>`;
      mount.querySelectorAll("[data-var-id]").forEach((btn) =>
        btn.addEventListener("click", () => {
          cfg.variantId = btn.dataset.varId;
          const v = product.variants.find((x) => x.id === cfg.variantId);
          if (isSensitive && v?.image && v.image !== getProductPrimaryImage(product)) {
            document.getElementById("pdpSensitiveStage").classList.add("hidden");
            const fw = document.getElementById("pdpFlatWrap");
            fw.classList.remove("hidden");
            document.getElementById("pdpFlatImg").src = v.image;
          } else if (isSensitive) {
            document.getElementById("pdpFlatWrap").classList.add("hidden");
            document.getElementById("pdpSensitiveStage").classList.remove("hidden");
          }
          renderConfigurator(); updatePricingUI();
        })
      );
    } else if (product.priceTBD) {
      mount.innerHTML = `
        <div class="shade-request-box">
          <div class="shade-request-head">Inquire Directly With ${esc(BRAND.ownerName)}</div>
          <p class="shade-request-sub">Message <strong>${esc(BRAND.phone)}</strong> for price &amp; availability of ${esc(product.title)}.</p>
          <div class="shade-request-actions">
            <a id="waShadeBtn" href="https://wa.me/${esc(BRAND.whatsappNumber)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">Chat on WhatsApp &rarr;</a>
            <a id="smsShadeBtn" href="sms:+${esc(BRAND.whatsappNumber)}" class="btn btn-outline btn-sm">Text Us (SMS)</a>
          </div>
        </div>`;
      syncShadeRequestLinks();
    }
  };

  renderConfigurator();
  updatePricingUI();

  document.querySelectorAll(".pdp-thumb").forEach((btn) =>
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.thumbIdx);
      const src = btn.dataset.thumbSrc;
      document.querySelectorAll(".pdp-thumb").forEach((t) => t.classList.toggle("active", t === btn));
      if (isFifty) {
        const matchV = product.variants.find((v) => v.image === src);
        if (matchV) {
          cfg.variantId = matchV.id;
          document.getElementById("pdpSensitiveImg").src = src;
          const tag = document.getElementById("pdpColorTag");
          if (tag) tag.textContent = matchV.label;
          renderConfigurator(); updatePricingUI();
        }
      } else if (isSensitive) {
        const st = document.getElementById("pdpSensitiveStage");
        const fw = document.getElementById("pdpFlatWrap");
        if (idx === 0) {
          fw.classList.add("hidden");
          st.classList.remove("hidden");
        } else {
          st.classList.add("hidden");
          fw.classList.remove("hidden");
          document.getElementById("pdpFlatImg").src = src;
        }
      } else {
        showGiftMainImage(src, resolveTagForImage(src));
      }
    })
  );

  document.getElementById("pdpQtyDec").addEventListener("click", () => {
    if (cfg.qty > 1) cfg.qty--;
    document.getElementById("pdpQtyVal").textContent = cfg.qty;
    updatePricingUI();
  });
  document.getElementById("pdpQtyInc").addEventListener("click", () => {
    cfg.qty++;
    document.getElementById("pdpQtyVal").textContent = cfg.qty;
    updatePricingUI();
  });

  const handleAdd = () => {
    if (isGiftBox) {
      const pInfo = computeGiftBoxPrice(product, cfg);
      const c1 = TURBAN_COLORS.find((c) => c.id === cfg.color)?.name || cfg.color;
      const fab1 = cfg.fabric === "rubia-voile" ? "Rubia Voile" : "Full Voile";
      const reqColor = cfg.shadeRequest.trim();
      let meta = `${c1} · ${cfg.length}m · Double Stitched · ${fab1} · ${cfg.fifty === "black" ? "Black (Common)" : "White (Common)"} Fifty`;
      if (isDuo) {
        const c2 = TURBAN_COLORS.find((c) => c.id === cfg.color2)?.name || cfg.color2;
        meta = `P1: ${c1} ${cfg.length}m (Double, ${fab1}) | P2: ${c2} ${cfg.length2}m (Double, ${cfg.fabric2 === "rubia-voile" ? "Rubia" : "Full Voile"})`;
      }
      if (reqColor) meta += ` · Requested Color: ${reqColor}`;
      if (product.baajChoices) meta += ` · ${BAAJ_STYLES.find((b) => b.id === cfg.baaj)?.name}`;
      addToCart({
        key: `${product.handle}::${meta}::${cfg.customMsg}`,
        handle: product.handle,
        title: product.title,
        image: (product.colorImages && product.colorImages[cfg.color]) || getProductPrimaryImage(product),
        priceINR: pInfo.price,
        isTBD: Boolean(product.priceTBD),
        qty: cfg.qty,
        meta,
        customMsg: cfg.customMsg.trim(),
      });
    } else {
      const v = product.variants.find((x) => x.id === cfg.variantId) || product.variants[0];
      addToCart({
        key: `${product.handle}::${v.id}`,
        handle: product.handle,
        title: product.title,
        image: v.image || getProductPrimaryImage(product),
        priceINR: v.price,
        noShipping: Boolean(product.noShipping),
        isTBD: Boolean(product.priceTBD || v.price === 0),
        qty: cfg.qty,
        meta: `${product.optionLabel}: ${v.label}`,
      });
    }
  };
  document.getElementById("pdpAddBtn").addEventListener("click", handleAdd);
  document.getElementById("stickyAtcBtn").addEventListener("click", handleAdd);

  document.querySelectorAll("[data-addon-add]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const a = getProductByHandle(btn.dataset.addonAdd);
      if (!a) return;
      const v = a.variants[0];
      addToCart({
        key: `${a.handle}::${v.id}`,
        handle: a.handle,
        title: a.title,
        image: v.image || getProductPrimaryImage(a),
        priceINR: v.price,
        noShipping: Boolean(a.noShipping),
        isTBD: Boolean(a.priceTBD || v.price === 0),
        qty: 1,
        meta: `${a.optionLabel}: ${v.label}`,
      });
    })
  );

  document.querySelectorAll(".acc-trigger").forEach((tr) =>
    tr.addEventListener("click", () => tr.closest(".acc-item").classList.toggle("open"))
  );

  if (state.stickyObserver) state.stickyObserver.disconnect();
  const stickyBar = document.getElementById("stickyAtc");
  const primaryAtc = document.getElementById("pdpPrimaryAtc");
  state.stickyObserver = new IntersectionObserver(
    (entries) => stickyBar.classList.toggle("visible", !entries[0].isIntersecting && window.scrollY > 250),
    { threshold: 0.1 }
  );
  state.stickyObserver.observe(primaryAtc);

  bindCardActions(main);
  observeReveals();
}

// =========================================================================
// VIEW 4–8: Booking, Guides, Track Order, Contact (+ Feedback), Policies
// =========================================================================
function renderBooking() {
  const main = document.getElementById("main-content");
  main.innerHTML = `
    <section class="shop-hero">
      <div class="container">
        <span class="eyebrow eyebrow-light">Weddings &amp; Occasions · Call Only</span>
        <h1>Turban Tying <em>Booking</em></h1>
        <p>Available all over Punjab, all over India, and international destinations like Dubai. Call ${esc(BRAND.ownerName)} directly at ${esc(BRAND.phone)} only.</p>
      </div>
    </section>
    ${bookingBandHTML()}
  `;
}

function renderGuides() {
  const main = document.getElementById("main-content");
  main.innerHTML = `
    <section class="shop-hero"><div class="container"><span class="eyebrow eyebrow-light">The Turban Studio Knowledge</span><h1>Pagg Length, Fabric &amp; <em>Care Guide</em></h1><p>Every dastaar is double-washed and double-stitched, ready to tie straight out of the box.</p></div></section>
    <section class="section"><div class="container" style="display:flex;flex-direction:column;gap:36px;">
      <div class="info-card">
        <span class="eyebrow">Length Reference</span>
        <h2 class="display-title" style="font-size:36px;margin:8px 0 10px;">Style-by-Style Pagg Length Guide</h2>
        <div style="overflow-x:auto;">
          <table class="compare-table">
            <thead><tr><th>Style</th><th>Typical Range</th><th>Atelier Pick</th><th>Notes</th></tr></thead>
            <tbody>${STYLE_GUIDE.map((s) => `<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.range)}</td><td><a href="#/product/foundation-gift-box?length=${s.recommendedLength}&fabric=${s.fabric}" class="gold-text-link" style="color:var(--bronze);">${s.recommendedLength}m · Double Stitched &rarr;</a></td><td>${esc(s.desc)}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      </div>
      <div class="two-col-grid">
        <div class="info-card"><span class="eyebrow">Fabric Comparison</span><h2 class="display-title" style="font-size:32px;margin:8px 0 14px;">Full Voile vs. Rubia Voile</h2><table class="compare-table"><thead><tr><th>Trait</th><th>Full Voile</th><th>Rubia Voile</th></tr></thead><tbody><tr><td>Weight</td><td>Lightweight &amp; airy</td><td>Medium, structured</td></tr><tr><td>Feel</td><td>Soft, breathable</td><td>Crisp, fuller crown</td></tr><tr><td>Stitching</td><td>Double-Stitched</td><td>Double-Stitched</td></tr><tr><td>Pre-washed</td><td>Double-washed ready</td><td>Double-washed ready</td></tr></tbody></table></div>
        <div class="info-card"><span class="eyebrow">Custom Shades &amp; Refund Policy</span><h2 class="display-title" style="font-size:32px;margin:8px 0 12px;">Need Help?</h2><p style="color:var(--ink-soft);margin-bottom:14px;">For any color request or query, message <strong>${esc(BRAND.ownerName)}</strong> at <strong>${esc(BRAND.phone)}</strong>.</p>${refundBoxHTML()}</div>
      </div>
    </div></section>
  `;
}

function renderTrackOrder() {
  const main = document.getElementById("main-content");
  main.innerHTML = `
    <section class="shop-hero"><div class="container"><span class="eyebrow eyebrow-light">Worldwide Order Dispatch</span><h1>Track Your <em>Order</em></h1><p>Worldwide orders ship from Rajpura, Punjab, India within 2–3 business days.</p></div></section>
    <section class="section"><div class="container" style="max-width:760px;"><div class="info-card">
      <form id="trackForm" style="display:flex;flex-direction:column;gap:14px;">
        <div><label for="trackNum" class="config-label">Order Number</label><input type="text" id="trackNum" class="text-input" placeholder="e.g. TS-48219" required /></div>
        <div><label for="trackEmail" class="config-label">Email or Phone</label><input type="text" id="trackEmail" class="text-input" placeholder="you@example.com or +91..." required /></div>
        <button type="submit" class="btn btn-primary" style="align-self:flex-start;">Check Status</button>
      </form><div id="trackOutput" style="margin-top:24px;"></div>
    </div></div></section>
  `;
  document.getElementById("trackForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const num = document.getElementById("trackNum").value.trim().toUpperCase();
    document.getElementById("trackOutput").innerHTML = `<div style="border-top:1px solid var(--line);padding-top:20px;"><span class="eyebrow">Demo Tracking Preview · ${esc(num)}</span><div class="track-steps"><div class="track-step done"><strong>1. Order Placed</strong>Received in Rajpura</div><div class="track-step done"><strong>2. Personalizing</strong>Double-stitched &amp; box prep</div><div class="track-step"><strong>3. Dispatched</strong>2–3 business days</div><div class="track-step"><strong>4. Delivered</strong>Worldwide Order (dispatched from Punjab)</div></div></div>`;
  });
}

function renderContact() {
  const main = document.getElementById("main-content");
  main.innerHTML = `
    <section class="shop-hero"><div class="container"><span class="eyebrow eyebrow-light">Worldwide Order · Direct Support</span><h1>Contact <em>The Turban Studio</em></h1><p>Message ${esc(BRAND.ownerName)} on ${esc(BRAND.phone)} for any query, or email ${esc(BRAND.email)} for order, failed transaction, or technical issues.</p></div></section>
    <section class="section"><div class="container two-col-grid">
      <div class="info-card"><span class="eyebrow">Send a Query / Issue</span><h2 class="display-title" style="font-size:32px;margin:8px 0 10px;">Get in touch</h2>
        <p style="font-size:13px;color:var(--muted);margin-bottom:14px;">${esc(BRAND.emailSupportNote)}</p>
        <form id="contactForm" style="display:flex;flex-direction:column;gap:14px;">
          <input type="text" class="text-input" placeholder="Full Name" required />
          <input type="email" class="text-input" placeholder="Email Address *" required />
          <input type="tel" class="text-input" placeholder="Phone / WhatsApp Number" />
          <textarea class="textarea-input" rows="4" placeholder="Share your query, order issue, failed transaction, or technical issue..." required></textarea>
          <button type="submit" class="btn btn-primary" style="align-self:flex-start;">Submit Message</button>
        </form>
      </div>
      <div style="display:flex;flex-direction:column;gap:24px;">
        <div class="info-card"><span class="eyebrow">Direct Support</span><h3 class="display-title" style="font-size:28px;margin:8px 0 12px;">${esc(BRAND.ownerName)}</h3><ul style="display:flex;flex-direction:column;gap:10px;font-size:14.5px;color:var(--ink-soft);"><li><strong>Call / WhatsApp:</strong> <a href="tel:${esc(BRAND.phoneHref)}" style="color:var(--bronze);font-weight:700;">${esc(BRAND.phone)}</a> (<a href="https://wa.me/${esc(BRAND.whatsappNumber)}" target="_blank" rel="noopener" style="color:#1f6b47;font-weight:700;">Chat &rarr;</a>)</li><li><strong>Email (Issues &amp; Queries):</strong> <a href="mailto:${esc(BRAND.email)}" style="color:var(--bronze);">${esc(BRAND.email)}</a></li><li><strong>Instagram:</strong> <a href="${esc(BRAND.socials.instagram)}" target="_blank" rel="noopener" style="color:var(--bronze);">${esc(BRAND.socials.instagramHandle)}</a></li><li><strong>Shipping:</strong> Worldwide Order (from Rajpura, Punjab, India)</li><li><strong>Hours:</strong> ${esc(BRAND.hours)}</li></ul></div>
        <div class="info-card"><span class="eyebrow">Frequently Asked</span><div class="accordions" style="margin-top:12px;">${FAQS.map((f, idx) => `<div class="acc-item ${idx === 0 ? "open" : ""}"><button class="acc-trigger">${esc(f.q)} <span class="acc-plus">+</span></button><div class="acc-panel"><p>${esc(f.a)}</p></div></div>`).join("")}</div></div>
      </div>
    </div></section>
    ${feedbackSectionHTML()}
  `;
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    showToast(`Query noted! For fastest help, email ${BRAND.email} or message ${BRAND.phone}.`);
  });
  document.querySelectorAll(".acc-trigger").forEach((tr) => tr.addEventListener("click", () => tr.closest(".acc-item").classList.toggle("open")));
  bindFeedbackForm();
}

function renderPolicy(type = "shipping") {
  const pol = POLICIES[type] || POLICIES.shipping;
  const main = document.getElementById("main-content");
  main.innerHTML = `<section class="shop-hero"><div class="container"><span class="eyebrow eyebrow-light">${esc(pol.updated)}</span><h1>${esc(pol.title)}</h1></div></section><section class="section"><div class="container" style="max-width:780px;"><div class="info-card" style="display:flex;flex-direction:column;gap:22px;">${pol.sections.map((s) => `<div><h2 class="display-title" style="font-size:26px;margin-bottom:6px;">${esc(s.h)}</h2><p style="color:var(--ink-soft);">${esc(s.p)}</p></div>`).join("")}</div></div></section>`;
}

// =========================================================================
// Scroll Reveal & Hash Router
// =========================================================================
function observeReveals() {
  const items = document.querySelectorAll(".reveal:not(.in)");
  if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  items.forEach((el) => io.observe(el));
}

function renderRoute() {
  closeCartDrawer();
  document.getElementById("searchOverlay")?.classList.add("hidden");
  document.getElementById("mobileMenu")?.classList.add("hidden");
  document.getElementById("mobileMenuBackdrop")?.classList.add("hidden");
  if (state.stickyObserver) { state.stickyObserver.disconnect(); state.stickyObserver = null; }

  const rawHash = window.location.hash.replace(/^#\/?/, "");
  const [pathPart, queryPart] = rawHash.split("?");
  const params = new URLSearchParams(queryPart || "");
  const parts = pathPart.split("/").filter(Boolean);

  if (!parts.length) renderHome();
  else if (parts[0] === "shop") renderShop(parts[1] || "all");
  else if (parts[0] === "product" && parts[1]) renderProduct(parts[1], params);
  else if (parts[0] === "booking") renderBooking();
  else if (parts[0] === "guides") renderGuides();
  else if (parts[0] === "track-order") renderTrackOrder();
  else if (parts[0] === "contact") renderContact();
  else if (parts[0] === "policies") renderPolicy(parts[1] || "shipping");
  else renderHome();

  window.scrollTo({ top: 0, behavior: "instant" });
}

window.addEventListener("hashchange", renderRoute);
initChrome();
renderRoute();
