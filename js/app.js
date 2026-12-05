/**
 * Feastify Cloud Kitchen — Interactive Application Logic
 * Handles shared navigation, localStorage cart persistence, distance-based delivery fees,
 * free delivery rules, advance payment submission, and manual owner verification.
 */
(function () {
  'use strict';

  const STORAGE_CART_KEY = 'feastify_cart_v1';
  const STORAGE_DISTANCE_KEY = 'feastify_distance_v1';
  const STORAGE_ORDER_KEY = 'feastify_active_order_v1';
  const NO_RETURN_NOTICE = 'Food cannot be returned after payment.';

  const PAYMENT_ACCOUNTS = {
    Easypaisa: {
      title: 'Easypaisa Payment Details',
      fields: [
        { label: 'Account Title / Name', value: 'Feastify Cloud Kitchen' },
        { label: 'Easypaisa Account Number', value: '0300-1234567' }
      ]
    },
    JazzCash: {
      title: 'JazzCash Payment Details',
      fields: [
        { label: 'Account Title / Name', value: 'Feastify Cloud Kitchen' },
        { label: 'JazzCash Account Number', value: '0301-7654321' }
      ]
    },
    'Bank Account Transfer': {
      title: 'Bank Account Transfer Details',
      fields: [
        { label: 'Bank Name', value: 'Meezan Bank' },
        { label: 'Account Number', value: '01020104567890' },
        { label: 'IBAN Number', value: 'PK36MEZN0001020104567890' },
        { label: 'Account Holder Name', value: 'Feastify Cloud Kitchen' }
      ]
    }
  };

  const DATA = window.FEASTIFY_DATA || {
    categories: [],
    menuItems: [],
    testimonials: []
  };

  const state = {
    cart: loadCart(),
    distanceKm: loadDistance(),
    activeOrder: loadActiveOrder(),
    uploadedScreenshot: null,
    activeSubcategory: 'All',
    searchQuery: ''
  };

  /* ------------------------------------------------------------------------
     Storage & Formatting Helpers
     ------------------------------------------------------------------------ */

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (entry) =>
          entry &&
          typeof entry.id === 'string' &&
          Number.isFinite(entry.qty) &&
          entry.qty > 0
      );
    } catch (err) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(state.cart));
    } catch (err) {
      // Ignore storage quota errors
    }
  }

  function loadDistance() {
    try {
      const raw = localStorage.getItem(STORAGE_DISTANCE_KEY);
      if (raw === null) return 5;
      const num = parseFloat(raw);
      return Number.isFinite(num) && num >= 0 ? num : 5;
    } catch (err) {
      return 5;
    }
  }

  function saveDistance(km) {
    state.distanceKm = km;
    try {
      localStorage.setItem(STORAGE_DISTANCE_KEY, String(km));
    } catch (err) {
      // Ignore storage quota errors
    }
  }

  function loadActiveOrder() {
    try {
      const raw = localStorage.getItem(STORAGE_ORDER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  function saveActiveOrder(order) {
    state.activeOrder = order;
    try {
      if (order) {
        localStorage.setItem(STORAGE_ORDER_KEY, JSON.stringify(order));
      } else {
        localStorage.removeItem(STORAGE_ORDER_KEY);
      }
    } catch (err) {
      // Ignore storage quota errors
    }
  }

  function formatPKR(amount) {
    return 'Rs. ' + Number(amount).toLocaleString('en-PK');
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function findMenuItem(id) {
    return DATA.menuItems.find((item) => item.id === id);
  }

  function buildFallbackDishSvg(title, subtitle) {
    const safeTitle = escapeHTML(title || 'Feastify Dish').slice(0, 34);
    const safeSub = escapeHTML(subtitle || 'Cloud Kitchen').slice(0, 28);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 540" role="img" aria-label="${safeTitle}">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#640d1a"/>
          <stop offset="100%" stop-color="#2b0c11"/>
        </linearGradient>
      </defs>
      <rect width="800" height="540" fill="url(#bg)"/>
      <circle cx="400" cy="245" r="148" fill="#d99b26" opacity="0.2"/>
      <circle cx="400" cy="245" r="120" fill="#fbf8f1" stroke="#d99b26" stroke-width="6"/>
      <circle cx="400" cy="245" r="96" fill="#8b1526" opacity="0.12"/>
      <text x="400" y="228" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#640d1a">${safeTitle}</text>
      <text x="400" y="266" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="700" fill="#b37b14">${safeSub}</text>
      <text x="400" y="455" text-anchor="middle" font-family="sans-serif" font-size="15" letter-spacing="3" fill="#f0c46c">FEASTIFY CLOUD KITCHEN</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function applyImageFallback(img) {
    if (!img || img.dataset.fallbackApplied === 'true') return;
    img.dataset.fallbackApplied = 'true';
    const title = img.dataset.fallbackTitle || img.alt || 'Feastify Dish';
    const sub = img.dataset.fallbackSub || 'Freshly Prepared';
    img.src = buildFallbackDishSvg(title, sub);
  }

  function initImageFallbacks() {
    document.addEventListener(
      'error',
      (event) => {
        const target = event.target;
        if (target && target.tagName === 'IMG') {
          applyImageFallback(target);
        }
      },
      true
    );
  }

  /* ------------------------------------------------------------------------
     Distance-Based Delivery Fee & Free Delivery Rules
     ------------------------------------------------------------------------ */

  function calculateDeliveryDetails(subtotal, distanceKm) {
    const distance = Number(distanceKm);

    if (!Number.isFinite(distance) || distance < 0) {
      return {
        isValid: false,
        isBlocked: true,
        deliveryFee: 0,
        isFreeDelivery: false,
        tierLabel: 'Invalid Distance',
        freeMessage: '',
        blockMessage: 'Please enter a valid delivery distance between 0 and 30 km.'
      };
    }

    if (distance > 30) {
      return {
        isValid: false,
        isBlocked: true,
        deliveryFee: 0,
        isFreeDelivery: false,
        tierLabel: 'Beyond 30 km (Unavailable)',
        freeMessage: '',
        blockMessage:
          'Delivery beyond 30 km is not available. Please choose an address within 30 km of Feastify Cloud Kitchen.'
      };
    }

    if (subtotal <= 0) {
      return {
        isValid: true,
        isBlocked: false,
        deliveryFee: 0,
        isFreeDelivery: false,
        tierLabel:
          distance <= 10
            ? '0 - 10 km'
            : distance <= 20
              ? '10 - 20 km'
              : '20 - 30 km',
        freeMessage: '',
        blockMessage: ''
      };
    }

    // Rule 1: Up to 10 km (0 - 10 km)
    if (distance <= 10) {
      const isFree = subtotal > 2500;
      return {
        isValid: true,
        isBlocked: false,
        deliveryFee: isFree ? 0 : 150,
        isFreeDelivery: isFree,
        tierLabel: '0 - 10 km',
        freeMessage: isFree
          ? 'Free Delivery Unlocked! (Orders above Rs. 2,500 within 10 km)'
          : '',
        blockMessage: ''
      };
    }

    // Rule 2: 10 - 20 km
    if (distance <= 20) {
      const isFree = subtotal >= 5000;
      return {
        isValid: true,
        isBlocked: false,
        deliveryFee: isFree ? 0 : 300,
        isFreeDelivery: isFree,
        tierLabel: '10 - 20 km',
        freeMessage: isFree
          ? 'Free Delivery Unlocked! (Orders of Rs. 5,000+ for 10 - 20 km)'
          : '',
        blockMessage: ''
      };
    }

    // Rule 3: 20 - 30 km
    const isFree = subtotal >= 5000;
    return {
      isValid: true,
      isBlocked: false,
      deliveryFee: isFree ? 0 : 500,
      isFreeDelivery: isFree,
      tierLabel: '20 - 30 km',
      freeMessage: isFree
        ? 'Free Delivery Unlocked! (Orders of Rs. 5,000+ for 20 - 30 km)'
        : '',
      blockMessage: ''
    };
  }

  function getCartTotals() {
    let itemCount = 0;
    let subtotal = 0;

    state.cart.forEach((entry) => {
      const item = findMenuItem(entry.id);
      if (!item) return;
      itemCount += entry.qty;
      subtotal += item.price * entry.qty;
    });

    const delivery = calculateDeliveryDetails(subtotal, state.distanceKm);
    const total = delivery.isBlocked ? subtotal : subtotal + delivery.deliveryFee;

    return {
      itemCount,
      subtotal,
      deliveryFee: delivery.deliveryFee,
      total,
      delivery
    };
  }

  /* ------------------------------------------------------------------------
     Toast Feedback
     ------------------------------------------------------------------------ */

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Cart State Mutations & Shared UI Sync
     ------------------------------------------------------------------------ */

  function syncAllCartViews() {
    renderCartDrawer();
    renderCheckoutPage();
  }

  function addToCart(itemId) {
    const item = findMenuItem(itemId);
    if (!item) return;

    const existing = state.cart.find((entry) => entry.id === itemId);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: item.id, qty: 1 });
    }

    saveCart();
    syncAllCartViews();
    showToast(`Added "${item.name}" to your cart`);
  }

  function updateItemQty(itemId, delta) {
    const idx = state.cart.findIndex((entry) => entry.id === itemId);
    if (idx === -1) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }

    saveCart();
    syncAllCartViews();
  }

  function removeFromCart(itemId) {
    state.cart = state.cart.filter((entry) => entry.id !== itemId);
    saveCart();
    syncAllCartViews();
  }

  function clearCart() {
    state.cart = [];
    saveCart();
    syncAllCartViews();
  }

  function buildCartItemHTML(item, qty) {
    return `
      <div class="cart-item" data-id="${escapeHTML(item.id)}">
        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" data-fallback-title="${escapeHTML(item.name)}" data-fallback-sub="${escapeHTML(item.categoryLabel)}" />
        <div>
          <div class="cart-item-title">${escapeHTML(item.name)}</div>
          <div class="cart-item-price">${formatPKR(item.price)} &times; ${qty} = <strong>${formatPKR(item.price * qty)}</strong></div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-cart-action="dec" data-id="${escapeHTML(item.id)}" aria-label="Decrease quantity of ${escapeHTML(item.name)}">&minus;</button>
            <span class="qty-val">${qty}</span>
            <button type="button" class="qty-btn" data-cart-action="inc" data-id="${escapeHTML(item.id)}" aria-label="Increase quantity of ${escapeHTML(item.name)}">+</button>
          </div>
        </div>
        <button type="button" class="remove-btn" data-cart-action="remove" data-id="${escapeHTML(item.id)}">Remove</button>
      </div>
    `;
  }

  function renderDeliveryStatusBanner(el, itemCount, delivery) {
    if (!el) return;
    if (delivery.isBlocked) {
      el.textContent = delivery.blockMessage;
      el.className = 'status-banner blocked';
      el.hidden = false;
      return;
    }
    if (itemCount > 0 && delivery.isFreeDelivery) {
      el.textContent = delivery.freeMessage;
      el.className = 'status-banner free';
      el.hidden = false;
      return;
    }
    el.textContent = '';
    el.hidden = true;
  }

  function renderCartDrawer() {
    const badge = document.getElementById('cartBadge');
    const body = document.getElementById('cartBody');
    const subtotalEl = document.getElementById('cartSubtotal');
    const feeEl = document.getElementById('cartFee');
    const totalEl = document.getElementById('cartTotal');
    const checkoutLink = document.getElementById('cartCheckoutLink');
    const clearBtn = document.getElementById('clearCartBtn');
    const drawerDistanceInput = document.getElementById('drawerDistanceInput');
    const drawerStatusBanner = document.getElementById('drawerDeliveryBanner');

    const { itemCount, subtotal, deliveryFee, total, delivery } = getCartTotals();

    if (badge) badge.textContent = String(itemCount);
    if (
      drawerDistanceInput &&
      document.activeElement !== drawerDistanceInput
    ) {
      drawerDistanceInput.value = String(state.distanceKm);
    }

    if (subtotalEl) subtotalEl.textContent = formatPKR(subtotal);
    if (feeEl) {
      feeEl.textContent = delivery.isBlocked
        ? 'Unavailable (>30 km)'
        : delivery.isFreeDelivery && itemCount > 0
          ? 'Rs. 0 (Free Delivery)'
          : formatPKR(deliveryFee);
    }
    if (totalEl) {
      totalEl.textContent = delivery.isBlocked ? 'Blocked (>30 km)' : formatPKR(total);
    }

    renderDeliveryStatusBanner(drawerStatusBanner, itemCount, delivery);

    const disableCheckout = itemCount === 0 || delivery.isBlocked;
    if (clearBtn) clearBtn.disabled = itemCount === 0;
    if (checkoutLink) {
      checkoutLink.classList.toggle('disabled', disableCheckout);
      checkoutLink.setAttribute('aria-disabled', String(disableCheckout));
    }

    if (!body) return;

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <h3>Your delivery cart is empty</h3>
          <p>Add Ramzan Iftar &amp; Sehri specials, Desi &amp; Handi dishes, Zinger Burgers, Sweets, or fresh Tandoor Breads.</p>
          <a href="ramzan.html" class="btn btn-outline btn-sm">Explore Ramzan Menu</a>
        </div>
      `;
      return;
    }

    body.innerHTML = state.cart
      .map((entry) => {
        const item = findMenuItem(entry.id);
        return item ? buildCartItemHTML(item, entry.qty) : '';
      })
      .join('');
  }

  function openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    if (drawer) drawer.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    if (drawer) drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  function handleDistanceUpdate(rawValue) {
    const parsed = rawValue === '' ? -1 : parseFloat(rawValue);
    saveDistance(Number.isFinite(parsed) ? parsed : -1);
    syncAllCartViews();
  }

  function initCartControls() {
    const trigger = document.getElementById('cartTrigger');
    const closeBtn = document.getElementById('cartClose');
    const backdrop = document.getElementById('cartBackdrop');
    const clearBtn = document.getElementById('clearCartBtn');
    const drawerDistanceInput = document.getElementById('drawerDistanceInput');

    if (trigger) trigger.addEventListener('click', openCartDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
    if (backdrop) backdrop.addEventListener('click', closeCartDrawer);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeCartDrawer();
    });

    if (drawerDistanceInput) {
      drawerDistanceInput.value = String(state.distanceKm);
      drawerDistanceInput.addEventListener('input', (event) => {
        handleDistanceUpdate(event.target.value);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        clearCart();
        showToast('Cart cleared');
      });
    }

    document.addEventListener('click', (event) => {
      const addBtn = event.target.closest('[data-add-to-cart]');
      if (addBtn) {
        addToCart(addBtn.dataset.addToCart);
        return;
      }

      const actionBtn = event.target.closest('[data-cart-action]');
      if (actionBtn) {
        const { cartAction, id } = actionBtn.dataset;
        if (cartAction === 'inc') updateItemQty(id, 1);
        if (cartAction === 'dec') updateItemQty(id, -1);
        if (cartAction === 'remove') removeFromCart(id);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Shared Dish Card Renderer
     ------------------------------------------------------------------------ */

  function renderDishCard(item) {
    return `
      <article class="dish-card">
        <div class="dish-media">
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" data-fallback-title="${escapeHTML(item.name)}" data-fallback-sub="${escapeHTML(item.categoryLabel)}" loading="lazy" />
          <span class="dish-category-badge">${escapeHTML(item.categoryLabel)}</span>
          <span class="dish-tag-badge">${escapeHTML(item.tag)}</span>
        </div>
        <div class="dish-body">
          <div class="dish-meta">
            <span class="dish-subcat">${escapeHTML(item.subcategory)}</span>
            <span class="dish-spice">${escapeHTML(item.spice)}</span>
          </div>
          <h3 class="dish-title">${escapeHTML(item.name)}</h3>
          <p class="dish-desc">${escapeHTML(item.description)}</p>
          <div class="dish-footer">
            <div class="dish-price">
              ${formatPKR(item.price)}
              <small>${escapeHTML(item.unit)}</small>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-add-to-cart="${escapeHTML(item.id)}">
              + Add to Cart
            </button>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     Home Page (index.html)
     ------------------------------------------------------------------------ */

  function initHomePage() {
    const categoryStrip = document.getElementById('categoryStrip');
    if (categoryStrip) {
      categoryStrip.innerHTML = DATA.categories
        .map(
          (cat) => `
          <a href="${escapeHTML(cat.page)}" class="category-tile">
            <div class="category-tile-media">
              <img src="${escapeHTML(cat.image)}" alt="${escapeHTML(cat.label)}" data-fallback-title="${escapeHTML(cat.label)}" data-fallback-sub="Feastify Menu" loading="lazy" />
            </div>
            <div class="category-tile-body">
              <div>
                <h3>${escapeHTML(cat.label)}</h3>
                <p>${escapeHTML(cat.summary)}</p>
              </div>
              <span class="category-link">Browse ${escapeHTML(cat.label)} &rarr;</span>
            </div>
          </a>
        `
        )
        .join('');
    }

    const featuredGrid = document.getElementById('featuredMenuGrid');
    if (featuredGrid) {
      const featured = DATA.menuItems.filter((item) => item.featured).slice(0, 6);
      featuredGrid.innerHTML = featured.map(renderDishCard).join('');
    }

    const testimonialsGrid = document.getElementById('testimonialsGrid');
    if (testimonialsGrid) {
      testimonialsGrid.innerHTML = DATA.testimonials
        .map(
          (t) => `
          <article class="testimonial-card">
            <div class="stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <blockquote>&ldquo;${escapeHTML(t.quote)}&rdquo;</blockquote>
            <div class="testimonial-author">${escapeHTML(t.author)}</div>
            <div class="testimonial-role">${escapeHTML(t.role)}</div>
          </article>
        `
        )
        .join('');
    }
  }

  /* ------------------------------------------------------------------------
     Category Pages (desi-handi, fast-food, sweets, breads-drinks)
     ------------------------------------------------------------------------ */

  function initCategoryPage() {
    const categoryId = document.body.dataset.category;
    const grid = document.getElementById('categoryMenuGrid');
    if (!categoryId || !grid) return;

    const categoryItems = DATA.menuItems.filter(
      (item) => item.category === categoryId
    );
    const subcategories = [
      'All',
      ...Array.from(new Set(categoryItems.map((item) => item.subcategory)))
    ];

    const filterContainer = document.getElementById('subcategoryFilters');
    const searchInput = document.getElementById('categorySearch');
    const emptyState = document.getElementById('categoryEmpty');
    const resetBtn = document.getElementById('resetCategoryBtn');

    function renderSubcategoryPills() {
      if (!filterContainer) return;
      filterContainer.innerHTML = subcategories
        .map(
          (sub) => `
          <button
            type="button"
            class="filter-pill ${sub === state.activeSubcategory ? 'active' : ''}"
            data-subcategory="${escapeHTML(sub)}"
          >
            ${escapeHTML(sub)}
          </button>
        `
        )
        .join('');
    }

    function renderCategoryGrid() {
      const query = state.searchQuery.trim().toLowerCase();
      const filtered = categoryItems.filter((item) => {
        const matchesSub =
          state.activeSubcategory === 'All' ||
          item.subcategory === state.activeSubcategory;
        if (!matchesSub) return false;
        if (!query) return true;
        return [item.name, item.subcategory, item.description, item.tag]
          .join(' ')
          .toLowerCase()
          .includes(query);
      });

      if (filtered.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.hidden = false;
        return;
      }

      if (emptyState) emptyState.hidden = true;
      grid.innerHTML = filtered.map(renderDishCard).join('');
    }

    renderSubcategoryPills();
    renderCategoryGrid();

    if (filterContainer) {
      filterContainer.addEventListener('click', (event) => {
        const pill = event.target.closest('[data-subcategory]');
        if (!pill) return;
        state.activeSubcategory = pill.dataset.subcategory;
        renderSubcategoryPills();
        renderCategoryGrid();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (event) => {
        state.searchQuery = event.target.value;
        renderCategoryGrid();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.activeSubcategory = 'All';
        state.searchQuery = '';
        if (searchInput) searchInput.value = '';
        renderSubcategoryPills();
        renderCategoryGrid();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Checkout, Distance Rules & Manual Owner Verification (checkout.html)
     ------------------------------------------------------------------------ */

  function renderPaymentAccountDetails(method) {
    const container = document.getElementById('paymentAccountDetails');
    if (!container) return;

    const info = PAYMENT_ACCOUNTS[method] || PAYMENT_ACCOUNTS.Easypaisa;
    container.innerHTML = `
      <h3>${escapeHTML(info.title)}</h3>
      <div class="account-details-list">
        ${info.fields
          .map(
            (field) => `
            <div class="account-detail-item">
              <strong>${escapeHTML(field.label)}</strong>
              <span>${escapeHTML(field.value)}</span>
            </div>
          `
          )
          .join('')}
      </div>
    `;
  }

  function compressImageToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.onload = () => {
        const rawDataUrl = reader.result;
        const img = new Image();
        img.onerror = () => resolve(rawDataUrl);
        img.onload = () => {
          try {
            const maxDim = 900;
            let width = img.width;
            let height = img.height;
            if (width > maxDim || height > maxDim) {
              const scale = Math.min(maxDim / width, maxDim / height);
              width = Math.round(width * scale);
              height = Math.round(height * scale);
            }
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
              resolve(rawDataUrl);
              return;
            }
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', 0.78));
          } catch (err) {
            resolve(rawDataUrl);
          }
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderOrderConfirmationPanel() {
    const confirmationBox = document.getElementById('paymentConfirmation');
    if (!confirmationBox) return;

    const order = state.activeOrder;
    if (!order) {
      confirmationBox.hidden = true;
      confirmationBox.innerHTML = '';
      return;
    }

    const isVerified = Boolean(order.paymentVerified);
    const itemsSummary = (order.items || [])
      .map((i) => `${escapeHTML(i.name)} &times; ${i.qty}`)
      .join(', ');

    const receiptHTML = order.screenshotDataUrl
      ? `
        <div class="owner-receipt-box">
          <strong>Customer Payment Confirmation Screenshot (${escapeHTML(order.screenshotName || 'Receipt')})</strong>
          <img
            src="${escapeHTML(order.screenshotDataUrl)}"
            alt="Uploaded payment confirmation screenshot for order ${escapeHTML(order.orderId)}"
            class="screenshot-preview-img"
          />
        </div>
      `
      : '';

    confirmationBox.innerHTML = `
      <span class="status-pill ${isVerified ? 'verified' : 'pending'}">
        ${isVerified ? '&#10003; Payment Verified' : '&#9203; Pending Payment Verification'}
      </span>
      <h2>${
        isVerified
          ? 'Payment Verified &amp; Order Dispatched'
          : 'Advance Payment Submitted'
      }</h2>
      <p>
        ${
          isVerified
            ? 'Thank you, ' +
              escapeHTML(order.customerName) +
              '. Our owner has verified receipt of your advance payment and handed your order to the rider.'
            : 'Thank you, ' +
              escapeHTML(order.customerName) +
              '. Your payment confirmation screenshot has been submitted and is awaiting owner verification before order dispatch.'
        }
      </p>

      ${
        isVerified
          ? `<div class="rider-dispatch-banner" role="status">Rider is on the way</div>`
          : ''
      }

      <div class="confirmation-meta">
        <div><strong>Order ID:</strong> ${escapeHTML(order.orderId)}</div>
        <div><strong>Order Status:</strong> ${escapeHTML(order.status)}</div>
        <div><strong>Advance Payment:</strong> ${formatPKR(order.total)}</div>
        <div><strong>Delivery Distance:</strong> ${escapeHTML(order.distanceKm)} km (${escapeHTML(order.tierLabel)})</div>
        <div><strong>Payment Method:</strong> ${escapeHTML(order.paymentMethod)}</div>
        <div><strong>Reference / TID:</strong> ${escapeHTML(order.paymentReference || 'Attached via Screenshot')}</div>
        <div class="full"><strong>Items:</strong> ${itemsSummary}</div>
        <div class="full"><strong>Delivery Address:</strong> ${escapeHTML(order.deliveryAddress)} (${escapeHTML(order.customerPhone)})</div>
      </div>

      <div class="confirmation-notice" role="alert">
        Important Notice: ${escapeHTML(NO_RETURN_NOTICE)}
      </div>

      <div class="owner-verification-panel" aria-label="Owner Payment Verification Control">
        <h3>Owner / Admin Payment Verification</h3>
        <p>
          ${
            isVerified
              ? 'Payment receipt has been manually confirmed by the owner. Dispatch status is live.'
              : 'Owner check: Inspect the customer payment confirmation screenshot below and confirm that payment has arrived before releasing the rider.'
          }
        </p>
        ${receiptHTML}
        <div class="owner-actions">
          ${
            isVerified
              ? ''
              : `<button type="button" class="btn btn-primary btn-sm" id="ownerVerifyBtn">
                  Confirm Payment Received (Owner)
                </button>`
          }
          <button type="button" class="btn btn-outline btn-sm" id="newOrderBtn">
            Start New Order
          </button>
        </div>
      </div>
    `;

    confirmationBox.hidden = false;
  }

  function renderCheckoutPage() {
    const itemsList = document.getElementById('checkoutItemsList');
    if (!itemsList) return;

    const emptyBox = document.getElementById('checkoutEmpty');
    const layoutGrid = document.getElementById('checkoutLayout');
    const confirmationBox = document.getElementById('paymentConfirmation');
    const distanceInput = document.getElementById('deliveryDistance');
    const checkoutBanner = document.getElementById('checkoutDeliveryBanner');
    const summarySubtotal = document.getElementById('summarySubtotal');
    const summaryDelivery = document.getElementById('summaryDelivery');
    const summaryTier = document.getElementById('summaryDistanceTier');
    const summaryTotal = document.getElementById('summaryTotal');
    const payBtn = document.getElementById('payNowBtn');

    if (distanceInput && document.activeElement !== distanceInput) {
      distanceInput.value = String(state.distanceKm);
    }

    const { itemCount, subtotal, deliveryFee, total, delivery } = getCartTotals();

    // Show active order confirmation/verification panel if an order is active and cart is empty
    if (state.activeOrder && itemCount === 0) {
      renderOrderConfirmationPanel();
      if (layoutGrid) layoutGrid.hidden = true;
      if (emptyBox) emptyBox.hidden = true;
      return;
    }

    if (confirmationBox) {
      confirmationBox.hidden = true;
    }

    if (itemCount === 0) {
      if (layoutGrid) layoutGrid.hidden = true;
      if (emptyBox) emptyBox.hidden = false;
      return;
    }

    if (layoutGrid) layoutGrid.hidden = false;
    if (emptyBox) emptyBox.hidden = true;

    itemsList.innerHTML = state.cart
      .map((entry) => {
        const item = findMenuItem(entry.id);
        return item ? buildCartItemHTML(item, entry.qty) : '';
      })
      .join('');

    if (summarySubtotal) summarySubtotal.textContent = formatPKR(subtotal);
    if (summaryTier) {
      summaryTier.textContent = `${state.distanceKm >= 0 ? state.distanceKm : 0} km (${delivery.tierLabel})`;
    }
    if (summaryDelivery) {
      summaryDelivery.textContent = delivery.isBlocked
        ? 'Unavailable'
        : delivery.isFreeDelivery
          ? 'Rs. 0 (Free Delivery)'
          : formatPKR(deliveryFee);
    }
    if (summaryTotal) {
      summaryTotal.textContent = delivery.isBlocked
        ? 'Delivery Unavailable'
        : formatPKR(total);
    }

    renderDeliveryStatusBanner(checkoutBanner, itemCount, delivery);

    if (payBtn) {
      payBtn.disabled = delivery.isBlocked;
      payBtn.textContent = delivery.isBlocked
        ? 'Delivery Unavailable Beyond 30 km'
        : `Submit Advance Payment (${formatPKR(total)})`;
    }
  }

  function initCheckoutPage() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    const distanceInput = document.getElementById('deliveryDistance');
    const confirmationBox = document.getElementById('paymentConfirmation');
    const paymentMethodGroup = document.getElementById('paymentMethodGroup');
    const screenshotInput = document.getElementById('paymentScreenshot');
    const screenshotPreviewWrap = document.getElementById('screenshotPreviewWrap');
    const screenshotPreviewImg = document.getElementById('screenshotPreviewImg');
    const screenshotStatus = document.getElementById('screenshotStatus');
    const screenshotError = document.getElementById('screenshotError');

    function resetScreenshotUI() {
      state.uploadedScreenshot = null;
      if (screenshotInput) screenshotInput.value = '';
      if (screenshotPreviewWrap) screenshotPreviewWrap.hidden = true;
      if (screenshotPreviewImg) screenshotPreviewImg.src = '';
      if (screenshotStatus) {
        screenshotStatus.textContent =
          'Required: Attach your payment receipt screenshot before submitting your order.';
      }
      if (screenshotError) {
        screenshotError.hidden = true;
        screenshotError.textContent = '';
      }
    }

    const initialChecked = form.querySelector('input[name="paymentMethod"]:checked');
    renderPaymentAccountDetails(initialChecked ? initialChecked.value : 'Easypaisa');

    if (paymentMethodGroup) {
      paymentMethodGroup.addEventListener('change', (event) => {
        const radio = event.target.closest('input[name="paymentMethod"]');
        if (radio) {
          renderPaymentAccountDetails(radio.value);
        }
      });
    }

    if (screenshotInput) {
      screenshotInput.addEventListener('change', async (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) {
          resetScreenshotUI();
          return;
        }
        if (!file.type.startsWith('image/')) {
          resetScreenshotUI();
          if (screenshotError) {
            screenshotError.textContent =
              'Please select a valid image file (PNG, JPG, WebP) for your payment confirmation screenshot.';
            screenshotError.hidden = false;
          }
          return;
        }

        try {
          const dataUrl = await compressImageToDataUrl(file);
          state.uploadedScreenshot = {
            name: file.name,
            dataUrl
          };
          if (screenshotPreviewImg) screenshotPreviewImg.src = dataUrl;
          if (screenshotPreviewWrap) screenshotPreviewWrap.hidden = false;
          if (screenshotStatus) {
            screenshotStatus.textContent = `Screenshot attached: ${file.name}`;
          }
          if (screenshotError) {
            screenshotError.hidden = true;
            screenshotError.textContent = '';
          }
        } catch (err) {
          resetScreenshotUI();
          if (screenshotError) {
            screenshotError.textContent =
              'Could not read the selected image. Please try another screenshot.';
            screenshotError.hidden = false;
          }
        }
      });
    }

    if (distanceInput) {
      distanceInput.value = String(state.distanceKm);
      distanceInput.addEventListener('input', (event) => {
        handleDistanceUpdate(event.target.value);
      });
    }

    if (confirmationBox) {
      confirmationBox.addEventListener('click', (event) => {
        if (event.target.closest('#ownerVerifyBtn')) {
          if (!state.activeOrder) return;
          state.activeOrder.paymentVerified = true;
          state.activeOrder.status = 'Rider is on the way';
          saveActiveOrder(state.activeOrder);
          renderOrderConfirmationPanel();
          showToast('Payment verified! Rider is on the way');
        } else if (event.target.closest('#newOrderBtn')) {
          saveActiveOrder(null);
          renderCheckoutPage();
          showToast('Ready for a new Feastify order');
        }
      });
    }

    renderCheckoutPage();

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const { itemCount, subtotal, deliveryFee, total, delivery } =
        getCartTotals();

      if (itemCount === 0) return;

      if (delivery.isBlocked) {
        showToast('Delivery beyond 30 km is not available');
        renderCheckoutPage();
        return;
      }

      if (!state.uploadedScreenshot || !state.uploadedScreenshot.dataUrl) {
        if (screenshotError) {
          screenshotError.textContent =
            'Payment confirmation screenshot is required before submitting your order.';
          screenshotError.hidden = false;
        }
        showToast('Please upload your payment confirmation screenshot');
        if (screenshotInput) screenshotInput.focus();
        return;
      }

      const customerName =
        document.getElementById('customerName')?.value.trim() || 'Guest';
      const customerPhone =
        document.getElementById('customerPhone')?.value.trim() || '';
      const deliveryAddress =
        document.getElementById('deliveryAddress')?.value.trim() || '';
      const paymentReference =
        document.getElementById('paymentReference')?.value.trim() || '';
      const paymentMethod =
        form.querySelector('input[name="paymentMethod"]:checked')?.value ||
        'Easypaisa';

      const snapshotItems = state.cart
        .map((entry) => {
          const item = findMenuItem(entry.id);
          return item
            ? { id: item.id, name: item.name, qty: entry.qty, price: item.price }
            : null;
        })
        .filter(Boolean);

      const newOrder = {
        orderId: 'FST-' + Math.floor(10000 + Math.random() * 90000),
        customerName,
        customerPhone,
        deliveryAddress,
        distanceKm: state.distanceKm,
        tierLabel: delivery.tierLabel,
        paymentMethod,
        paymentReference,
        screenshotName: state.uploadedScreenshot.name,
        screenshotDataUrl: state.uploadedScreenshot.dataUrl,
        items: snapshotItems,
        subtotal,
        deliveryFee,
        total,
        status: 'Pending Payment Verification',
        paymentVerified: false
      };

      saveActiveOrder(newOrder);
      state.cart = [];
      saveCart();
      resetScreenshotUI();
      form.reset();
      renderPaymentAccountDetails('Easypaisa');
      syncAllCartViews();
      showToast(`Advance payment submitted (${newOrder.orderId})`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation
     ------------------------------------------------------------------------ */

  function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const links = document.getElementById('navLinks');
    if (!btn || !links) return;

    btn.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });

    links.addEventListener('click', (event) => {
      if (event.target.tagName === 'A') {
        links.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  document.addEventListener('DOMContentLoaded', () => {
    initImageFallbacks();
    initMobileMenu();
    initCartControls();
    initHomePage();
    initCategoryPage();
    initCheckoutPage();
    renderCartDrawer();
  });
})();
