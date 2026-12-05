/**
 * Feastify Restaurant & Hotel — Menu, Suites & Testimonials Catalog
 */
window.FEASTIFY_DATA = {
  categories: [
    { id: 'all', label: 'All Dishes' },
    { id: 'desi', label: 'Desi & Handi' },
    { id: 'fastfood', label: 'Fast Food' },
    { id: 'sweets', label: 'Sweets' },
    { id: 'breads-beverages', label: 'Breads & Beverages' }
  ],

  menuItems: [
    // Desi & Handi
    {
      id: 'mutton-handi',
      name: 'Shahi Mutton Handi',
      category: 'desi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Mutton',
      price: 2450,
      unit: 'Full Clay Handi',
      spice: 'Medium-Rich',
      tag: 'Best Seller',
      featured: true,
      image: 'images/mutton-handi.jpg',
      description:
        'Boneless tender mutton slow-simmered in a traditional clay handi with roasted coriander, cream, green chilies, and fresh ginger.'
    },
    {
      id: 'peshawari-mutton-karahi',
      name: 'Peshawari Mutton Karahi',
      category: 'desi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Mutton',
      price: 2650,
      unit: '1 Kg Wok Serve',
      spice: 'Savory Spice',
      tag: 'Chef Special',
      featured: false,
      image: 'images/mutton-handi.jpg',
      description:
        'Fresh prime mutton cuts wok-seared over high flame with vine-ripened tomatoes, crushed black pepper, and aromatic desi ghee.'
    },
    {
      id: 'nawab-nihari',
      name: 'Nawab Special Nihari',
      category: 'desi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Nihari',
      price: 1650,
      unit: 'Single Royal Bowl',
      spice: 'Aromatic Warm',
      tag: 'Signature',
      featured: true,
      image: 'images/nihari.jpg',
      description:
        'Overnight slow-braised shank in rich bone-marrow gravy infused with long pepper and fennel, garnished with ginger, lemon, and chilies.'
    },
    {
      id: 'maghaz-nihari',
      name: 'Maghaz Mutton Nihari',
      category: 'desi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Nihari',
      price: 1950,
      unit: 'Royal Bowl',
      spice: 'Medium',
      tag: 'Heritage',
      featured: false,
      image: 'images/nihari.jpg',
      description:
        'Velvety mutton nihari finished with butter-poached maghaz and toasted whole spices for deep royal warmth.'
    },
    {
      id: 'royal-dum-biryani',
      name: 'Royal Dum Biryani',
      category: 'desi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Biryani',
      price: 980,
      unit: 'Full Platter + Raita',
      spice: 'Fragrant Spice',
      tag: 'Popular',
      featured: true,
      image: 'images/biryani.jpg',
      description:
        'Aged saffron basmati rice layered with marinated meat, caramelized shallots, fresh mint, and house-whisked cumin raita.'
    },
    {
      id: 'sindhi-mutton-biryani',
      name: 'Sindhi Mutton Biryani',
      category: 'desi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Biryani',
      price: 1350,
      unit: 'Full Platter + Raita',
      spice: 'Zesty & Bold',
      tag: 'House Favorite',
      featured: false,
      image: 'images/biryani.jpg',
      description:
        'Traditional Sindhi-style spiced basmati steamed with tender mutton, golden potatoes, dried plums, and green herbs.'
    },
    {
      id: 'shahi-daal-mash',
      name: 'Shahi Daal Mash Tarka',
      category: 'desi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Daal Mash',
      price: 780,
      unit: 'Handi Bowl',
      spice: 'Mild & Buttery',
      tag: 'Vegetarian',
      featured: true,
      image: 'images/daal-mash.svg',
      description:
        'Creamy split urad lentils slow-cooked with garlic and topped with a sizzling desi ghee, roasted cumin, and red chili tarka.'
    },

    // Fast Food
    {
      id: 'crunch-zinger-burger',
      name: 'Feastify Crunch Zinger Burger',
      category: 'fastfood',
      categoryLabel: 'Fast Food',
      subcategory: 'Zinger Burgers',
      price: 790,
      unit: 'Brioche Burger',
      spice: 'Crispy Mild',
      tag: 'Best Seller',
      featured: true,
      image: 'images/zinger-fries.jpg',
      description:
        'Double-crunch marinated chicken thigh fillet, melted aged cheddar, crisp iceberg lettuce, and smoky house sauce in a buttered brioche bun.'
    },
    {
      id: 'fiery-zinger-burger',
      name: 'Royal Fiery Zinger Burger',
      category: 'fastfood',
      categoryLabel: 'Fast Food',
      subcategory: 'Zinger Burgers',
      price: 860,
      unit: 'Brioche Burger',
      spice: 'Hot & Tangy',
      tag: 'Spicy Hit',
      featured: false,
      image: 'images/zinger-fries.jpg',
      description:
        'Extra-crispy zinger glazed with spiced chili honey, pickled jalapeños, pepper jack cheese, and roasted garlic aioli.'
    },
    {
      id: 'golden-masala-fries',
      name: 'Golden Masala Fries',
      category: 'fastfood',
      categoryLabel: 'Fast Food',
      subcategory: 'Fries',
      price: 420,
      unit: 'Large Basket',
      spice: 'Tangy Chaat',
      tag: 'Crispy',
      featured: false,
      image: 'images/zinger-fries.jpg',
      description:
        'Hand-cut double-fried potatoes dusted in Feastify signature chaat spice blend and served with mint-garlic dip.'
    },
    {
      id: 'loaded-cheese-fries',
      name: 'Loaded Cheese & Zinger Fries',
      category: 'fastfood',
      categoryLabel: 'Fast Food',
      subcategory: 'Fries',
      price: 680,
      unit: 'Sharing Tray',
      spice: 'Savory',
      tag: 'Crowd Pleaser',
      featured: false,
      image: 'images/zinger-fries.jpg',
      description:
        'Crisp golden fries topped with warm cheddar fondue, crispy chopped zinger tenders, jalapeños, and smoky chipotle drizzle.'
    },

    // Sweets
    {
      id: 'gajar-ka-halwa',
      name: 'Desi Ghee Gajar ka Halwa',
      category: 'sweets',
      categoryLabel: 'Sweets',
      subcategory: 'Gajar ka Halwa',
      price: 650,
      unit: '250g Warm Bowl',
      spice: 'Sweet Cardamom',
      tag: 'Winter Classic',
      featured: true,
      image: 'images/sweets.jpg',
      description:
        'Slow-braised red carrots caramelized in pure desi ghee, reduced whole milk, rich khoya, green cardamom, and roasted pistachios.'
    },
    {
      id: 'lab-e-shireen',
      name: 'Shahi Lab-e-Shireen',
      category: 'sweets',
      categoryLabel: 'Sweets',
      subcategory: 'Lab-e-Shireen',
      price: 590,
      unit: 'Chilled Dessert Cup',
      spice: 'Cool & Creamy',
      tag: 'Royal Sweet',
      featured: false,
      image: 'images/sweets.jpg',
      description:
        'Silky chilled vermicelli milk custard folded with whipped cream, seasonal fruits, ruby jelly cubes, and toasted almonds.'
    },

    // Breads & Beverages
    {
      id: 'roghni-naan',
      name: 'Roghni Naan',
      category: 'breads-beverages',
      categoryLabel: 'Breads & Beverages',
      subcategory: 'Breads',
      price: 140,
      unit: 'Fresh Tandoor Piece',
      spice: 'Butter & Sesame',
      tag: 'Tandoor Fresh',
      featured: false,
      image: 'images/breads-drinks.jpg',
      description:
        'Soft, blistered clay-oven flatbread brushed generously with melted butter and toasted white sesame seeds.'
    },
    {
      id: 'garlic-butter-naan',
      name: 'Garlic Butter Naan',
      category: 'breads-beverages',
      categoryLabel: 'Breads & Beverages',
      subcategory: 'Breads',
      price: 170,
      unit: 'Fresh Tandoor Piece',
      spice: 'Herbed Garlic',
      tag: 'Popular',
      featured: false,
      image: 'images/breads-drinks.jpg',
      description:
        'Hand-stretched tandoori naan finished with roasted crushed garlic, fresh cilantro, and warm clarified butter.'
    },
    {
      id: 'tandoori-roti',
      name: 'Khamiri Tandoori Roti',
      category: 'breads-beverages',
      categoryLabel: 'Breads & Beverages',
      subcategory: 'Breads',
      price: 70,
      unit: 'Single Roti',
      spice: 'Whole Wheat',
      tag: 'Classic',
      featured: false,
      image: 'images/breads-drinks.jpg',
      description:
        'Traditional whole-wheat flatbread baked crisp on the blazing walls of our charcoal tandoor.'
    },
    {
      id: 'chilled-cold-drink',
      name: 'Chilled Cold Drink',
      category: 'breads-beverages',
      categoryLabel: 'Breads & Beverages',
      subcategory: 'Cold Drink',
      price: 180,
      unit: '500ml Glass / Bottle',
      spice: 'Ice Cold',
      tag: 'Refreshing',
      featured: false,
      image: 'images/breads-drinks.jpg',
      description:
        'Sparkling chilled cola, lemon-lime, or orange soda served over crystal ice with a wedge of fresh lime.'
    },
    {
      id: 'fresh-mint-margarita',
      name: 'Fresh Mint Margarita',
      category: 'breads-beverages',
      categoryLabel: 'Breads & Beverages',
      subcategory: 'Cold Drink',
      price: 360,
      unit: 'Tall Chilled Glass',
      spice: 'Citrus Mint',
      tag: 'Cooler',
      featured: false,
      image: 'images/breads-drinks.jpg',
      description:
        'Crushed garden mint, freshly squeezed lime, kala namak, and sparkling fizz blended with crushed ice.'
    }
  ],

  hotelSuites: [
    {
      id: 'crimson-royal-suite',
      name: 'Crimson Royal Suite',
      rate: 'Rs. 24,500 / night',
      description:
        'Expansive king bedroom with private dining lounge, deep crimson velvet furnishings, marble rain shower, and skyline terrace.',
      perks: ['King Bed', 'Complimentary Breakfast', '24/7 Room Service', 'Private Lounge']
    },
    {
      id: 'amber-executive-room',
      name: 'Amber Executive Room',
      rate: 'Rs. 16,000 / night',
      description:
        'Refined boutique room designed for business and leisure travelers with artisan wood accents, work alcove, and espresso bar.',
      perks: ['Queen / Twin', 'High-Speed Wi-Fi', 'Breakfast Included', 'Late Checkout']
    },
    {
      id: 'heritage-family-suite',
      name: 'Heritage Family Suite',
      rate: 'Rs. 32,000 / night',
      description:
        'Two interconnecting cream-and-gold suites tailored for families, featuring a shared dining nook and priority restaurant seating.',
      perks: ['2 Bedrooms', 'Airport Transfer', 'Welcome Platter', 'Concierge Care']
    }
  ],

  testimonials: [
    {
      quote:
        'The Shahi Mutton Handi and Nawab Nihari tasted like a royal feast, and checking into the Crimson Suite upstairs made our anniversary effortless.',
      author: 'Ayesha & Tariq Mahmood',
      role: 'Weekend Hotel & Dining Guests'
    },
    {
      quote:
        'From crisp Zinger Burgers for the kids to Gajar ka Halwa and piping hot Roghni Naan for the elders, every single course arrived fresh.',
      author: 'Bilal Siddiqui',
      role: 'Family Dinner Patron'
    },
    {
      quote:
        'Immaculate rooms, warm hospitality, and late-night room service that brings real tandoor-fresh biryani straight to your door.',
      author: 'Sana Farooq',
      role: 'Executive Stay Guest'
    }
  ]
};
