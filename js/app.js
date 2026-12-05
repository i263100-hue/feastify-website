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

  const DATA = window.FEASTIFY_DATA || {
    categories: [],
    menuItems: [],
    testimonials: []
  };

  const state = {
    cart: loadCart(),
    distanceKm: loadDistance(),
    activeOrder: loadActiveOrder(),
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
              ? '10.1 - 20 km'
              : '20.1 - 30 km',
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

    // Rule 2: More than 10 km up to 20 km (10.1 - 20 km)
    if (distance <= 20) {
      const isFree = subtotal >= 5000;
      return {
        isValid: true,
        isBlocked: false,
        deliveryFee: isFree ? 0 : 300,
        isFreeDelivery: isFree,
        tierLabel: '10.1 - 20 km',
        freeMessage: isFree
          ? 'Free Delivery Unlocked! (Orders of Rs. 5,000+ for 10.1 - 20 km)'
          : '',
        blockMessage: ''
      };
    }

    // Rule 3: More than 20 km up to 30 km (20.1 - 30 km)
    const isFree = subtotal >= 5000;
    return {
      isValid: true,
      isBlocked: false,
      deliveryFee: isFree ? 0 : 500,
      isFreeDelivery: isFree,
      tierLabel: '20.1 - 30 km',
      freeMessage: isFree
        ? 'Free Delivery Unlocked! (Orders of Rs. 5,000+ for 20.1 - 30 km)'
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
        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" />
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
          <p>Add hot Desi &amp; Handi dishes, Zinger Burgers, Sweets, or fresh Tandoor Breads.</p>
          <a href="desi-handi.html" class="btn btn-outline btn-sm">Explore Desi &amp; Handi</a>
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
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy" />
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
              <img src="${escapeHTML(cat.image)}" alt="${escapeHTML(cat.label)}" loading="lazy" />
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
              '. Your advance payment details have been submitted and are awaiting owner verification before order dispatch.'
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
        <div><strong>Payment Ref / TID:</strong> ${escapeHTML(order.paymentReference)}</div>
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
              : 'Owner check: Verify that the advance payment reference above has settled in the Feastify account before releasing the rider.'
          }
        </p>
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
        'Bank Transfer (IBFT)';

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
      syncAllCartViews();
      form.reset();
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
    initMobileMenu();
    initCartControls();
    initHomePage();
    initCategoryPage();
    initCheckoutPage();
    renderCartDrawer();
  });
})();
