# Feastify Cloud Kitchen

A responsive static delivery website for **Feastify Cloud Kitchen**, crafted in a deep crimson (`#8b1526`), warm gold (`#d99b26`), and warm cream (`#fbf8f1`) theme. Feastify operates strictly as a delivery-only cloud kitchen (no dine-in, no hotel rooms/suites, and no room service).

## Pages & Categories

- **`index.html`** — Feastify Cloud Kitchen home page with category cards, quick-order featured dishes, delivery promise, and customer reviews.
- **`desi-handi.html`** — Desi & Handi menu featuring Mutton (`Shahi Mutton Handi`, `Peshawari Mutton Karahi`), Nihari (`Nawab Special Nihari`, `Maghaz Mutton Nihari`), Biryani (`Royal Dum Biryani`, `Sindhi Mutton Biryani`), and Daal Mash (`Shahi Daal Mash Tarka`).
- **`fast-food.html`** — Fast Food menu featuring Zinger Burgers (`Feastify Crunch Zinger Burger`, `Royal Fiery Zinger Burger`) and Fries (`Golden Masala Fries`, `Loaded Cheese & Zinger Fries`).
- **`sweets.html`** — Sweets menu featuring `Desi Ghee Gajar ka Halwa` and `Shahi Lab-e-Shireen`.
- **`breads-drinks.html`** — Breads & Drinks menu featuring `Roghni Naan`, `Garlic Butter Naan`, `Khamiri Tandoori Roti`, and chilled `Cold Drink` options.
- **`checkout.html`** — Full delivery cart summary, quantity controls, delivery & payment form, and Payment Confirmation screen displaying: **"Food cannot be returned after payment."**

## Features

- **Persistent Delivery Cart (`localStorage`)**: Add items from any category or home quick preview, adjust quantities (`+`/`-`), remove items, or clear the cart across pages via `feastify_cart_v1`.
- **Category & Subcategory Filtering**: Each category page includes subcategory filter pills and live keyword search.
- **Checkout & Payment Confirmation**: Calculates subtotal and delivery fee (free delivery on orders of `Rs. 3,500+`), processes order payment details, clears the cart, and shows an itemized confirmation screen with the no-return policy notice.

## Project Structure

```text
feastify-website/
├── index.html          # Cloud Kitchen home & category overview
├── desi-handi.html     # Mutton, Nihari, Biryani & Daal Mash
├── fast-food.html      # Zinger Burgers & Fries
├── sweets.html         # Gajar ka Halwa & Lab-e-Shireen
├── breads-drinks.html  # Breads & Cold Drinks
├── checkout.html       # Cart summary, payment form & confirmation
├── css/
│   └── styles.css      # Theme variables, responsive layout & cart drawer UI
├── js/
│   ├── data.js         # Food catalog & delivery reviews
│   └── app.js          # localStorage cart, filtering & checkout flow
├── images/             # Food visual assets
└── README.md
```

## Running Locally

Open `index.html` directly in any modern browser, or serve the repository with a static file server:

```bash
npx serve .
```
