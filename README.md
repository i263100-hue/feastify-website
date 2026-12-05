# Feastify Cloud Kitchen

A responsive delivery-only static website for **Feastify Cloud Kitchen**, styled in deep crimson (`#8b1526`), warm gold (`#d99b26`), and warm cream (`#fbf8f1`). Feastify operates strictly as a cloud kitchen (no dine-in, no hotel rooms/suites, and no room service).

## Pages & Categories

- **`index.html`** — Cloud Kitchen home with category cards, quick-order featured dishes, delivery & payment promise, and customer reviews.
- **`desi-handi.html`** — Desi & Handi menu featuring Mutton (`Shahi Mutton Handi`, `Peshawari Mutton Karahi`), Nihari (`Nawab Special Nihari`, `Maghaz Mutton Nihari`), Biryani (`Royal Dum Biryani`, `Sindhi Mutton Biryani`), and Daal Mash (`Shahi Daal Mash Tarka`).
- **`fast-food.html`** — Fast Food menu featuring Zinger Burgers (`Feastify Crunch Zinger Burger`, `Royal Fiery Zinger Burger`) and Fries (`Golden Masala Fries`, `Loaded Cheese & Zinger Fries`).
- **`sweets.html`** — Sweets menu featuring `Desi Ghee Gajar ka Halwa` and `Shahi Lab-e-Shireen`.
- **`breads-drinks.html`** — Breads & Drinks menu featuring `Roghni Naan`, `Garlic Butter Naan`, `Khamiri Tandoori Roti`, and chilled `Cold Drink` options.
- **`checkout.html`** — Cart summary, distance-based delivery calculator, advance payment selection (`Easypaisa`, `JazzCash`, `Bank Account Transfer`), payment confirmation screenshot upload, and Owner/Admin Payment Verification.

## Delivery Distance & Free Delivery Rules (PKR)

- **0 – 10 km**: Free above Rs. 2,500 (otherwise Rs. 150)
- **10 – 20 km**: Free on Rs. 5,000+ (otherwise Rs. 300)
- **20 – 30 km**: Free on Rs. 5,000+ (otherwise Rs. 500)
- **Over 30 km**: Delivery not available (order placement is blocked with a clear notice)

## Advance Payment, Screenshot Upload & Owner Verification

- Customers choose one of **Easypaisa**, **JazzCash**, or **Bank Account Transfer** to view the corresponding Feastify payment account details.
- A required **Upload Payment Confirmation Screenshot** (`<input type="file" accept="image/*">`) with instant image preview blocks order submission until a receipt image is attached.
- Upon submission, the order and screenshot preview are saved in `localStorage` (`feastify_active_order_v1`) with status **`Pending Payment Verification`** and the policy notice: **`Food cannot be returned after payment.`**
- The **Owner / Admin Payment Verification** panel displays the customer's uploaded receipt screenshot so the owner can verify payment received, updating the status to **`Rider is on the way`**.

## Project Structure

```text
feastify-website/
├── index.html          # Cloud Kitchen home & category overview
├── desi-handi.html     # Mutton, Nihari, Biryani & Daal Mash
├── fast-food.html      # Zinger Burgers & Fries
├── sweets.html         # Gajar ka Halwa & Lab-e-Shireen
├── breads-drinks.html  # Breads & Cold Drinks
├── checkout.html       # Cart summary, distance rules, payment & screenshot verification
├── css/
│   └── styles.css      # Theme variables, responsive layout & payment card UI
├── js/
│   ├── data.js         # Food catalog & delivery reviews
│   └── app.js          # localStorage cart, distance rules, account switcher & receipt verification
├── images/             # Food visual assets
└── README.md
```
