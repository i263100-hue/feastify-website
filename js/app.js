/**
 * Feastify Cloud Kitchen — Interactive Application Logic
 * Handles shared navigation, localStorage cart persistence, category page filtering,
 * home quick preview, and checkout payment confirmation.
 */
(function () {
  'use strict';

  const STORAGE_CART_KEY = 'feastify_cart_v1';
  const DELIVERY_FEE = 150;
  const FREE_DELIVERY_THRESHOLD = 3500;
  const NO_RETURN_NOTICE = 'Food cannot be returned after payment.';

  const DATA = window.FEASTIFY_DATA || {
    categories: [],
    menuItems: [],
    testimonials: []
  };

  const state = {
    cart: loadCart(),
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
      // Ignore storage quota errors gracefully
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

  function getCartTotals() {
    let itemCount = 0;
    let subtotal = 0;

    state.cart.forEach((entry) => {
      const item = findMenuItem(entry.id);
      if (!item) return;
      itemCount += entry.qty;
      subtotal += item.price * entry.qty;
    });

    const deliveryFee =
      subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = subtotal + deliveryFee;

    return { itemCount, subtotal, deliveryFee, total };
  }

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

  function renderCartDrawer() {
    const badge = document.getElementById('cartBadge');
    const body = document.getElementById('cartBody');
    const subtotalEl = document.getElementById('cartSubtotal');
    const feeEl = document.getElementById('cartFee');
    const totalEl = document.getElementById('cartTotal');
    const checkoutLink = document.getElementById('cartCheckoutLink');
    const clearBtn = document.getElementById('clearCartBtn');

    const { itemCount, subtotal, deliveryFee, total } = getCartTotals();

    if (badge) badge.textContent = String(itemCount);
    if (subtotalEl) subtotalEl.textContent = formatPKR(subtotal);
    if (feeEl) {
      feeEl.textContent =
        subtotal >= FREE_DELIVERY_THRESHOLD
          ? 'Free (Rs. 3,500+)'
          : formatPKR(deliveryFee);
    }
    if (totalEl) totalEl.textContent = formatPKR(total);

    if (clearBtn) clearBtn.disabled = itemCount === 0;
    if (checkoutLink) {
      checkoutLink.classList.toggle('disabled', itemCount === 0);
      checkoutLink.setAttribute('aria-disabled', String(itemCount === 0));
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

  function initCartControls() {
    const trigger = document.getElementById('cartTrigger');
    const closeBtn = document.getElementById('cartClose');
    const backdrop = document.getElementById('cartBackdrop');
    const clearBtn = document.getElementById('clearCartBtn');

    if (trigger) trigger.addEventListener('click', openCartDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
    if (backdrop) backdrop.addEventListener('click', closeCartDrawer);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeCartDrawer();
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        clearCart();
        showToast('Cart cleared');
      });
    }

    // Delegate quantity, remove, and add-to-cart buttons globally (drawer + checkout + cards)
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
     Checkout & Payment Page (checkout.html)
     ------------------------------------------------------------------------ */

  function renderCheckoutPage() {
    const itemsList = document.getElementById('checkoutItemsList');
    if (!itemsList) return;

    const emptyBox = document.getElementById('checkoutEmpty');
    const layoutGrid = document.getElementById('checkoutLayout');
    const summarySubtotal = document.getElementById('summarySubtotal');
    const summaryDelivery = document.getElementById('summaryDelivery');
    const summaryTotal = document.getElementById('summaryTotal');
    const payBtn = document.getElementById('payNowBtn');
    const confirmationBox = document.getElementById('paymentConfirmation');

    const isConfirmed = confirmationBox && !confirmationBox.hidden;
    const { itemCount, subtotal, deliveryFee, total } = getCartTotals();

    if (isConfirmed) {
      if (layoutGrid) layoutGrid.hidden = true;
      if (emptyBox) emptyBox.hidden = true;
      return;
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
    if (summaryDelivery) {
      summaryDelivery.textContent =
        subtotal >= FREE_DELIVERY_THRESHOLD
          ? 'Free (Rs. 3,500+)'
          : formatPKR(deliveryFee);
    }
    if (summaryTotal) summaryTotal.textContent = formatPKR(total);
    if (payBtn) payBtn.textContent = `Pay ${formatPKR(total)} & Confirm Order`;
  }

  function initCheckoutPage() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    renderCheckoutPage();

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const { itemCount, total } = getCartTotals();
      if (itemCount === 0) return;

      const customerName =
        document.getElementById('customerName')?.value.trim() || 'Guest';
      const customerPhone =
        document.getElementById('customerPhone')?.value.trim() || '';
      const deliveryAddress =
        document.getElementById('deliveryAddress')?.value.trim() || '';
      const paymentMethod =
        form.querySelector('input[name="paymentMethod"]:checked')?.value ||
        'Credit / Debit Card';

      const orderId = 'FST-' + Math.floor(10000 + Math.random() * 90000);
      const confirmationBox = document.getElementById('paymentConfirmation');
      const layoutGrid = document.getElementById('checkoutLayout');

      if (confirmationBox) {
        confirmationBox.innerHTML = `
          <span class="confirmation-badge">&#10003; Payment Confirmed</span>
          <h2>Thank You, ${escapeHTML(customerName)}!</h2>
          <p>Your Feastify Cloud Kitchen order is now being freshly prepared for delivery.</p>

          <div class="confirmation-meta">
            <div><strong>Order ID:</strong> ${escapeHTML(orderId)}</div>
            <div><strong>Amount Paid:</strong> ${formatPKR(total)}</div>
            <div><strong>Payment Method:</strong> ${escapeHTML(paymentMethod)}</div>
            <div><strong>Phone:</strong> ${escapeHTML(customerPhone)}</div>
            <div class="full"><strong>Delivery Address:</strong> ${escapeHTML(deliveryAddress)}</div>
          </div>

          <div class="confirmation-notice" role="alert">
            Important Notice: ${escapeHTML(NO_RETURN_NOTICE)}
          </div>

          <div class="confirmation-actions">
            <a href="index.html" class="btn btn-primary">Back to Cloud Kitchen Home</a>
            <a href="desi-handi.html" class="btn btn-outline">Browse More Dishes</a>
          </div>
        `;
        confirmationBox.hidden = false;
      }

      if (layoutGrid) layoutGrid.hidden = true;
      clearCart();
      showToast(`Payment confirmed (${orderId})`);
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
