# Feastify Cloud Kitchen

A responsive delivery-only static website for **Feastify Cloud Kitchen**, styled in deep crimson (`#8b1526`), warm gold (`#d99b26`), and warm cream (`#fbf8f1`). Feastify operates strictly as a cloud kitchen (no dine-in, no hotel rooms/suites, and no room service).

## Pages & Categories

- **`index.html`** — Cloud Kitchen home with category cards, quick-order featured dishes, delivery & payment promise, and customer reviews.
- **`desi-handi.html`** — Desi & Handi menu featuring Mutton (`Shahi Mutton Handi`, `Peshawari Mutton Karahi`), Nihari (`Nawab Special Nihari`, `Maghaz Mutton Nihari`), Biryani (`Royal Dum Biryani`, `Sindhi Mutton Biryani`), and Daal Mash (`Shahi Daal Mash Tarka`).
- **`fast-food.html`** — Fast Food menu featuring Zinger Burgers (`Feastify Crunch Zinger Burger`, `Royal Fiery Zinger Burger`) and Fries (`Golden Masala Fries`, `Loaded Cheese & Zinger Fries`).
- **`sweets.html`** — Sweets menu featuring `Desi Ghee Gajar ka Halwa` and `Shahi Lab-e-Shireen`.
- **`breads-drinks.html`** — Breads & Drinks menu featuring `Roghni Naan`, `Garlic Butter Naan`, `Khamiri Tandoori Roti`, and chilled `Cold Drink` options.
- **`checkout.html`** — Cart summary, distance-based delivery calculator, advance payment submission, and manual Owner/Admin Payment Verification control.

## Delivery Distance & Free Delivery Rules (PKR)

- **0 – 10 km**: Free Delivery when food subtotal is **above Rs. 2,500** (`> Rs. 2,500`); otherwise **Rs. 150**.
- **10.1 – 20 km**: Free Delivery when food subtotal is **Rs. 5,000 or more** (`>= Rs. 5,000`); otherwise **Rs. 300**.
- **20.1 – 30 km**: Free Delivery when food subtotal is **Rs. 5,000 or more** (`>= Rs. 5,000`); otherwise **Rs. 500**.
- **Over 30 km**: Delivery is unavailable and checkout/order placement is blocked with a clear notice.

## Advance Payment & Manual Owner Verification

- Orders require **advance payment** (`Bank Transfer (IBFT)`, `JazzCash / Easypaisa`, or `Credit / Debit Card`) with a payment reference / transaction ID.
- Submitting payment sets the order status in `localStorage` (`feastify_active_order_v1`) to **`Pending Payment Verification`** (not immediately dispatched) and displays the policy notice: **`Food cannot be returned after payment.`**
- An **Owner / Admin Payment Verification** control lets the owner manually confirm that payment has been received, which updates the status and displays: **`Rider is on the way`**.

## Project Structure

```text
feastify-website/
├── index.html          # Cloud Kitchen home & category overview
├── desi-handi.html     # Mutton, Nihari, Biryani & Daal Mash
├── fast-food.html      # Zinger Burgers & Fries
├── sweets.html         # Gajar ka Halwa & Lab-e-Shireen
├── breads-drinks.html  # Breads & Cold Drinks
├── checkout.html       # Cart summary, distance rules, payment & owner verification
├── css/
│   └── styles.css      # Theme variables, responsive layout & verification UI
├── js/
│   ├── data.js         # Food catalog & delivery reviews
│   └── app.js          # localStorage cart, distance rules, advance payment & verification
├── images/             # Food visual assets
└── README.md
```
