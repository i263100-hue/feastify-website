/**
 * Feastify Restaurant & Hotel — Interactive Application Logic
 * Handles shared navigation, localStorage cart persistence, menu filtering/search,
 * featured home sections, and table/suite reservations.
 */
(function () {
  'use strict';

  const STORAGE_CART_KEY = 'feastify_cart_v1';
  const STORAGE_MODE_KEY = 'feastify_order_mode_v1';
  const DATA = window.FEASTIFY_DATA || {
    categories: [],
    menuItems: [],
    hotelSuites: [],
    testimonials: []
  };

  const state = {
    cart: loadCart(),
    orderMode: loadOrderMode(),
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'featured'
  };

  /* ------------------------------------------------------------------------
     Storage & Formatting Helpers
     ------------------------------------------------------------------------ */

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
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

  function loadOrderMode() {
    try {
      return localStorage.getItem(STORAGE_MODE_KEY) || 'Delivery';
    } catch (err) {
      return 'Delivery';
    }
  }

  function saveOrderMode(mode) {
    state.orderMode = mode;
    try {
      localStorage.setItem(STORAGE_MODE_KEY, mode);
    } catch (err) {
      // Ignore storage errors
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
     Cart State Mutations & Rendering
     ------------------------------------------------------------------------ */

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
    renderCart();
    hideCheckoutMessage();
    showToast(`Added "${item.name}" to your order`);
  }

  function updateItemQty(itemId, delta) {
    const idx = state.cart.findIndex((entry) => entry.id === itemId);
    if (idx === -1) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }

    saveCart();
    renderCart();
  }

  function removeFromCart(itemId) {
    state.cart = state.cart.filter((entry) => entry.id !== itemId);
    saveCart();
    renderCart();
  }

  function clearCart() {
    state.cart = [];
    saveCart();
    renderCart();
    hideCheckoutMessage();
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

    const deliveryFee =
      subtotal === 0 || state.orderMode !== 'Delivery' || subtotal >= 3500 ? 0 : 150;
    const total = subtotal + deliveryFee;

    return { itemCount, subtotal, deliveryFee, total };
  }

  function hideCheckoutMessage() {
    const msg = document.getElementById('checkoutConfirmation');
    if (msg) {
      msg.classList.remove('show');
      msg.textContent = '';
    }
  }

  function renderCart() {
    const badge = document.getElementById('cartBadge');
    const body = document.getElementById('cartBody');
    const subtotalEl = document.getElementById('cartSubtotal');
    const feeEl = document.getElementById('cartFee');
    const totalEl = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const clearBtn = document.getElementById('clearCartBtn');

    const { itemCount, subtotal, deliveryFee, total } = getCartTotals();

    if (badge) {
      badge.textContent = String(itemCount);
    }

    if (subtotalEl) subtotalEl.textContent = formatPKR(subtotal);
    if (feeEl) {
      feeEl.textContent =
        deliveryFee === 0
          ? state.orderMode === 'Delivery' && subtotal >= 3500
            ? 'Free (Rs. 3,500+)'
            : 'Rs. 0'
          : formatPKR(deliveryFee);
    }
    if (totalEl) totalEl.textContent = formatPKR(total);

    if (checkoutBtn) checkoutBtn.disabled = itemCount === 0;
    if (clearBtn) clearBtn.disabled = itemCount === 0;

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.orderMode);
    });

    if (!body) return;

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <h3>Your order tray is empty</h3>
          <p>Explore our Desi &amp; Handi classics, crisp Fast Food, Royal Sweets, and fresh Tandoor Breads.</p>
          <a href="menu.html" class="btn btn-outline btn-sm">Browse Full Menu</a>
        </div>
      `;
      return;
    }

    body.innerHTML = state.cart
      .map((entry) => {
        const item = findMenuItem(entry.id);
        if (!item) return '';
        return `
          <div class="cart-item" data-id="${escapeHTML(item.id)}">
            <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" />
            <div>
              <div class="cart-item-title">${escapeHTML(item.name)}</div>
              <div class="cart-item-price">${formatPKR(item.price)} &times; ${entry.qty} = <strong>${formatPKR(item.price * entry.qty)}</strong></div>
              <div class="qty-controls">
                <button type="button" class="qty-btn" data-action="dec" data-id="${escapeHTML(item.id)}" aria-label="Decrease quantity of ${escapeHTML(item.name)}">&minus;</button>
                <span class="qty-val">${entry.qty}</span>
                <button type="button" class="qty-btn" data-action="inc" data-id="${escapeHTML(item.id)}" aria-label="Increase quantity of ${escapeHTML(item.name)}">+</button>
              </div>
            </div>
            <button type="button" class="remove-btn" data-action="remove" data-id="${escapeHTML(item.id)}">Remove</button>
          </div>
        `;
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
    const body = document.getElementById('cartBody');
    const clearBtn = document.getElementById('clearCartBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (trigger) trigger.addEventListener('click', openCartDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
    if (backdrop) backdrop.addEventListener('click', closeCartDrawer);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeCartDrawer();
    });

    if (body) {
      body.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-action]');
        if (!btn) return;
        const { action, id } = btn.dataset;
        if (action === 'inc') updateItemQty(id, 1);
        if (action === 'dec') updateItemQty(id, -1);
        if (action === 'remove') removeFromCart(id);
      });
    }

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        saveOrderMode(btn.dataset.mode);
        renderCart();
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        clearCart();
        showToast('Order cleared');
      });
    }

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        const { itemCount, total } = getCartTotals();
        if (itemCount === 0) return;

        const orderCode = 'FST-' + Math.floor(1000 + Math.random() * 9000);
        const mode = state.orderMode;
        clearCart();

        const msg = document.getElementById('checkoutConfirmation');
        if (msg) {
          msg.textContent = `Order ${orderCode} confirmed for ${mode}! Total: ${formatPKR(total)}. Our Feastify kitchen is preparing your meal fresh.`;
          msg.classList.add('show');
        }
        showToast(`Order ${orderCode} placed!`);
      });
    }

    // Delegate "Add to Order" buttons anywhere on the page
    document.addEventListener('click', (event) => {
      const addBtn = event.target.closest('[data-add-to-cart]');
      if (!addBtn) return;
      addToCart(addBtn.dataset.addToCart);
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
              + Add to Order
            </button>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     Home Page Initialization
     ------------------------------------------------------------------------ */

  function initHomePage() {
    const featuredGrid = document.getElementById('featuredMenuGrid');
    if (featuredGrid) {
      const featured = DATA.menuItems.filter((item) => item.featured).slice(0, 6);
      featuredGrid.innerHTML = featured.map(renderDishCard).join('');
    }

    const suitesGrid = document.getElementById('suitesGrid');
    if (suitesGrid) {
      suitesGrid.innerHTML = DATA.hotelSuites
        .map(
          (suite) => `
          <article class="suite-card">
            <div>
              <h3>${escapeHTML(suite.name)}</h3>
              <div class="suite-rate">${escapeHTML(suite.rate)}</div>
              <p>${escapeHTML(suite.description)}</p>
              <div class="suite-perks">
                ${suite.perks.map((perk) => `<span>${escapeHTML(perk)}</span>`).join('')}
              </div>
            </div>
            <a href="#reservations" class="btn btn-outline btn-sm" data-book-suite="${escapeHTML(suite.name)}">
              Reserve This Suite
            </a>
          </article>
        `
        )
        .join('');

      suitesGrid.addEventListener('click', (event) => {
        const bookBtn = event.target.closest('[data-book-suite]');
        if (!bookBtn) return;
        const typeSelect = document.getElementById('resType');
        const notesInput = document.getElementById('resNotes');
        if (typeSelect) typeSelect.value = 'Hotel Suite Stay';
        if (notesInput) {
          notesInput.value = `Interested in ${bookBtn.dataset.bookSuite}.`;
        }
      });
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

    const resForm = document.getElementById('reservationForm');
    if (resForm) {
      const dateInput = document.getElementById('resDate');
      if (dateInput && !dateInput.value) {
        dateInput.value = new Date().toISOString().split('T')[0];
      }

      resForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = document.getElementById('resName')?.value.trim() || 'Guest';
        const type = document.getElementById('resType')?.value || 'Table Reservation';
        const guests = document.getElementById('resGuests')?.value || '2';
        const date = document.getElementById('resDate')?.value || '';
        const feedback = document.getElementById('resFeedback');

        if (feedback) {
          feedback.textContent = `Thank you, ${name}! Your ${type} request for ${guests} guest(s) on ${date} has been received. Our Feastify concierge will confirm shortly.`;
          feedback.classList.add('show');
        }
        showToast('Reservation request submitted');
        resForm.reset();
        if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
      });
    }
  }

  /* ------------------------------------------------------------------------
     Menu Page Initialization (Filters, Search & Sort)
     ------------------------------------------------------------------------ */

  function getFilteredMenuItems() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = DATA.menuItems.filter((item) => {
      const matchesCat =
        state.activeCategory === 'all' || item.category === state.activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;

      const haystack = [
        item.name,
        item.categoryLabel,
        item.subcategory,
        item.description,
        item.tag
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });

    const sorted = [...filtered];
    if (state.sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return sorted;
  }

  function renderMenuPageGrid() {
    const grid = document.getElementById('menuGrid');
    const countEl = document.getElementById('menuCount');
    const emptyEl = document.getElementById('menuEmpty');
    if (!grid) return;

    const items = getFilteredMenuItems();

    if (countEl) {
      countEl.textContent = `Showing ${items.length} of ${DATA.menuItems.length} dishes`;
    }

    if (items.length === 0) {
      grid.innerHTML = '';
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    grid.innerHTML = items.map(renderDishCard).join('');
  }

  function renderCategoryFilters() {
    const container = document.getElementById('categoryFilters');
    if (!container) return;

    container.innerHTML = DATA.categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-pill ${cat.id === state.activeCategory ? 'active' : ''}"
          data-category="${escapeHTML(cat.id)}"
        >
          ${escapeHTML(cat.label)}
        </button>
      `
      )
      .join('');
  }

  function initMenuPage() {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;

    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get('category');
    if (initialCat && DATA.categories.some((c) => c.id === initialCat)) {
      state.activeCategory = initialCat;
    }

    renderCategoryFilters();
    renderMenuPageGrid();

    const filterContainer = document.getElementById('categoryFilters');
    const searchInput = document.getElementById('menuSearch');
    const sortSelect = document.getElementById('menuSort');
    const resetBtn = document.getElementById('resetFiltersBtn');

    if (filterContainer) {
      filterContainer.addEventListener('click', (event) => {
        const pill = event.target.closest('[data-category]');
        if (!pill) return;
        state.activeCategory = pill.dataset.category;
        renderCategoryFilters();
        renderMenuPageGrid();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (event) => {
        state.searchQuery = event.target.value;
        renderMenuPageGrid();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (event) => {
        state.sortBy = event.target.value;
        renderMenuPageGrid();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.activeCategory = 'all';
        state.searchQuery = '';
        state.sortBy = 'featured';
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'featured';
        renderCategoryFilters();
        renderMenuPageGrid();
      });
    }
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
    renderCart();
    initHomePage();
    initMenuPage();
  });
})();
