# Feastify Cloud Kitchen

A responsive delivery-only static website for **Feastify Cloud Kitchen**, styled in deep crimson (`#8b1526`), warm gold (`#d99b26`), and warm cream (`#fbf8f1`). Feastify operates strictly as a cloud kitchen (no dine-in, no hotel rooms/suites, and no room service).

## Pages & Categories

- **`index.html`** — Cloud Kitchen home with category cards, quick-order featured dishes, delivery & payment promise, and customer reviews.
- **`ramzan.html`** — Ramzan (Iftar & Sehri) menu featuring `Samosa`, `Pakora`, `Dahi Bhallay / Dahi Baray`, `Chana Chaat`, `Fruit Chaat`, `Mixed Vegetable Pakoray`, `Spring Rolls`, `Rooh Afza / Sharbat`, `Paratha`, and `Lassi`.
- **`desi-handi.html`** — Desi & Handi menu featuring Handi, Karahi, Nihari, Paye, Korma, Biryani, Pulao, Daal Mash, Seekh Kabab, Chapli Kabab, Shami Kabab, Chicken Tikka, Malai Boti, and Sajji.
- **`fast-food.html`** — Fast Food menu featuring Zinger Burgers, `Karachi Anda Shami Bun Kabab`, `Crispy Lahori Gol Gappay`, and Fries.
- **`sweets.html`** — Sweets menu featuring `Desi Ghee Gajar ka Halwa`, `Warm Khoya Gulab Jamun`, `Crispy Desi Ghee Jalebi`, `Zafrani Matka Kheer`, `Pistachio Royal Ras Malai`, and `Shahi Lab-e-Shireen`.
- **`breads-drinks.html`** — Breads & Drinks menu featuring `Classic Tandoori Naan`, `Roghni Naan`, `Garlic Butter Naan`, `Khamiri Tandoori Roti`, and chilled `Cold Drink` options.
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
├── ramzan.html         # Ramzan Iftar & Sehri specials
├── desi-handi.html     # Handi, Karahi, Nihari, Paye, Korma, Biryani, Pulao, BBQ & Daal Mash
├── fast-food.html      # Zinger Burgers, Bun Kabab, Gol Gappay & Fries
├── sweets.html         # Gajar ka Halwa, Gulab Jamun, Jalebi, Kheer, Ras Malai & Lab-e-Shireen
├── breads-drinks.html  # Breads & Cold Drinks
├── checkout.html       # Cart summary, distance rules, payment & screenshot verification
├── css/
│   └── styles.css      # Theme variables, responsive layout & payment card UI
├── js/
│   ├── data.js         # Food catalog & delivery reviews
│   └── app.js          # localStorage cart, distance rules, account switcher & receipt verification
├── images/             # Brand logo, dish photos & local food visual assets
└── README.md
```
