# Feastify Restaurant & Hotel

A responsive static website for **Feastify**, a heritage restaurant and boutique hotel featuring a deep crimson (`#8b1526`), warm gold (`#d99b26`), and warm cream (`#fbf8f1`) editorial design.

## Features

- **Home & Boutique Hotel (`index.html`)**: Hero dining showcase, culinary category overview, signature dishes grid, boutique hotel suite tiers, interactive table & suite reservation form, and guest testimonials.
- **Interactive Menu (`menu.html`)**:
  - **Desi & Handi**: Shahi Mutton Handi, Peshawari Mutton Karahi, Nawab Special Nihari, Maghaz Mutton Nihari, Royal Dum Biryani, Sindhi Mutton Biryani, Shahi Daal Mash Tarka.
  - **Fast Food**: Feastify Crunch Zinger Burger, Royal Fiery Zinger Burger, Golden Masala Fries, Loaded Cheese & Zinger Fries.
  - **Sweets**: Desi Ghee Gajar ka Halwa, Shahi Lab-e-Shireen.
  - **Breads & Beverages**: Roghni Naan, Garlic Butter Naan, Khamiri Tandoori Roti, Chilled Cold Drink, Fresh Mint Margarita.
- **Category Filters, Search & Sort**: Instant category pill filtering (including URL query support like `menu.html?category=desi`), live keyword search, and sorting by featured, price, or name.
- **Persistent Order Cart (`localStorage`)**: Slide-over order drawer shared across `index.html` and `menu.html` with quantity controls (`+`/`-`), item removal, fulfillment mode selector (`Delivery`, `Dine-In`, `Room Service`), free delivery threshold calculation (`Rs. 3,500+`), and order confirmation.

## Project Structure

```text
feastify-website/
├── index.html          # Home page, boutique hotel showcase & reservations
├── menu.html           # Full searchable & filterable menu catalog
├── css/
│   └── styles.css      # Theme variables, responsive layout & cart drawer UI
├── js/
│   ├── data.js         # Menu catalog, hotel suites & testimonials data
│   └── app.js          # Cart persistence (localStorage), filtering & UI logic
├── images/             # Food & hotel visual assets
└── README.md
```

## Running Locally

Open `index.html` directly in a modern browser, or serve the folder with any static HTTP server:

```bash
npx serve .
```
