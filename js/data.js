/**
 * Feastify Cloud Kitchen — Food Catalog & Delivery Reviews
 */
window.FEASTIFY_DATA = {
  categories: [
    {
      id: 'desi-handi',
      label: 'Desi & Handi',
      page: 'desi-handi.html',
      image: 'images/mutton-handi.jpg',
      summary: 'Mutton Handi & Karahi, Nawab Nihari, Royal Biryani, and Shahi Daal Mash.'
    },
    {
      id: 'fast-food',
      label: 'Fast Food',
      page: 'fast-food.html',
      image: 'images/zinger-fries.jpg',
      summary: 'Double-crunch Zinger Burgers, Golden Masala Fries, and Loaded Cheese Fries.'
    },
    {
      id: 'sweets',
      label: 'Sweets',
      page: 'sweets.html',
      image: 'images/sweets.jpg',
      summary: 'Warm Desi Ghee Gajar ka Halwa and chilled Royal Lab-e-Shireen.'
    },
    {
      id: 'breads-drinks',
      label: 'Breads & Drinks',
      page: 'breads-drinks.html',
      image: 'images/breads-drinks.jpg',
      summary: 'Tandoor-baked Roghni & Garlic Naan, Tandoori Roti, and ice-cold Cold Drinks.'
    }
  ],

  menuItems: [
    // Desi & Handi
    {
      id: 'mutton-handi',
      name: 'Shahi Mutton Handi',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Mutton',
      price: 2450,
      unit: 'Sealed Delivery Handi',
      spice: 'Medium-Rich',
      tag: 'Best Seller',
      featured: true,
      image: 'images/mutton-handi.jpg',
      description:
        'Boneless tender mutton slow-simmered in a traditional handi with roasted coriander, cream, green chilies, and fresh ginger, packed piping hot.'
    },
    {
      id: 'peshawari-mutton-karahi',
      name: 'Peshawari Mutton Karahi',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Mutton',
      price: 2650,
      unit: '1 Kg Delivery Box',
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
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Nihari',
      price: 1650,
      unit: 'Single Royal Bowl',
      spice: 'Aromatic Warm',
      tag: 'Signature',
      featured: true,
      image: 'images/nihari.jpg',
      description:
        'Overnight slow-braised shank in rich bone-marrow gravy infused with long pepper and fennel, delivered with fresh ginger, lemon, and green chilies.'
    },
    {
      id: 'maghaz-nihari',
      name: 'Maghaz Mutton Nihari',
      category: 'desi-handi',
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
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Biryani',
      price: 980,
      unit: 'Full Box + Raita',
      spice: 'Fragrant Spice',
      tag: 'Popular',
      featured: true,
      image: 'images/biryani.jpg',
      description:
        'Aged saffron basmati rice layered with spiced meat, caramelized shallots, fresh mint, and cool cumin raita.'
    },
    {
      id: 'sindhi-mutton-biryani',
      name: 'Sindhi Mutton Biryani',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Biryani',
      price: 1350,
      unit: 'Full Box + Raita',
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
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Daal Mash',
      price: 780,
      unit: 'Sealed Bowl',
      spice: 'Mild & Buttery',
      tag: 'Vegetarian',
      featured: false,
      image: 'images/daal-mash.svg',
      description:
        'Creamy split urad lentils slow-cooked with garlic and topped with a sizzling desi ghee, roasted cumin, and red chili tarka.'
    },

    // Fast Food
    {
      id: 'crunch-zinger-burger',
      name: 'Feastify Crunch Zinger Burger',
      category: 'fast-food',
      categoryLabel: 'Fast Food',
      subcategory: 'Zinger Burgers',
      price: 790,
      unit: 'Brioche Burger',
      spice: 'Crispy Mild',
      tag: 'Best Seller',
      featured: true,
      image: 'images/zinger-fries.jpg',
      description:
        'Double-crunch marinated chicken thigh fillet, melted aged cheddar, crisp iceberg lettuce, and smoky house sauce in a toasted brioche bun.'
    },
    {
      id: 'fiery-zinger-burger',
      name: 'Royal Fiery Zinger Burger',
      category: 'fast-food',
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
      category: 'fast-food',
      categoryLabel: 'Fast Food',
      subcategory: 'Fries',
      price: 420,
      unit: 'Crispy Carton',
      spice: 'Tangy Chaat',
      tag: 'Crispy',
      featured: false,
      image: 'images/zinger-fries.jpg',
      description:
        'Hand-cut double-fried potatoes dusted in Feastify signature chaat spice blend and packed with mint-garlic dip.'
    },
    {
      id: 'loaded-cheese-fries',
      name: 'Loaded Cheese & Zinger Fries',
      category: 'fast-food',
      categoryLabel: 'Fast Food',
      subcategory: 'Fries',
      price: 680,
      unit: 'Sharing Box',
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
      unit: '250g Warm Box',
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

    // Breads & Drinks
    {
      id: 'roghni-naan',
      name: 'Roghni Naan',
      category: 'breads-drinks',
      categoryLabel: 'Breads & Drinks',
      subcategory: 'Breads',
      price: 140,
      unit: 'Fresh Tandoor Piece',
      spice: 'Butter & Sesame',
      tag: 'Tandoor Fresh',
      featured: true,
      image: 'images/breads-drinks.jpg',
      description:
        'Soft, blistered clay-oven flatbread brushed generously with melted butter and toasted white sesame seeds, wrapped in foil.'
    },
    {
      id: 'garlic-butter-naan',
      name: 'Garlic Butter Naan',
      category: 'breads-drinks',
      categoryLabel: 'Breads & Drinks',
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
      category: 'breads-drinks',
      categoryLabel: 'Breads & Drinks',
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
      name: 'Chilled Cold Drink (500ml)',
      category: 'breads-drinks',
      categoryLabel: 'Breads & Drinks',
      subcategory: 'Cold Drink',
      price: 180,
      unit: '500ml Bottle',
      spice: 'Ice Cold',
      tag: 'Refreshing',
      featured: false,
      image: 'images/breads-drinks.jpg',
      description:
        'Sparkling chilled cola, lemon-lime, or orange soft drink delivered cold alongside your meal.'
    },
    {
      id: 'fresh-mint-margarita',
      name: 'Chilled Cold Drink & Lime Cooler (1.5L)',
      category: 'breads-drinks',
      categoryLabel: 'Breads & Drinks',
      subcategory: 'Cold Drink',
      price: 360,
      unit: '1.5L Family Bottle',
      spice: 'Ice Cold',
      tag: 'Family Pack',
      featured: false,
      image: 'images/breads-drinks.jpg',
      description:
        'Large chilled family bottle of sparkling cold drink ideal for group handi and biryani deliveries.'
    }
  ],

  testimonials: [
    {
      quote:
        'The Shahi Mutton Handi and Nawab Nihari arrived piping hot in spill-proof containers—tasted straight off the stove!',
      author: 'Ayesha Mahmood',
      role: 'Verified Delivery Customer'
    },
    {
      quote:
        'Ordered Zinger Burgers, Masala Fries, and Gajar ka Halwa for our family movie night. Everything stayed crisp and warm.',
      author: 'Bilal Siddiqui',
      role: 'Weekend Order Patron'
    },
    {
      quote:
        'Best late-night Biryani and Roghni Naan delivery in town. Quick checkout and zero packaging leaks.',
      author: 'Sana Farooq',
      role: 'Repeat Cloud Kitchen Guest'
    }
  ]
};
