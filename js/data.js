/**
 * Feastify Cloud Kitchen — Food Catalog & Delivery Reviews
 */
window.FEASTIFY_DATA = {
  categories: [
    {
      id: 'ramzan',
      label: 'Ramzan',
      page: 'ramzan.html',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Iftari.JPG?width=800',
      summary: 'Iftar & Sehri specials: Samosa, Pakora, Dahi Bhallay, Chana & Fruit Chaat, Spring Rolls, Rooh Afza, Paratha, and Lassi.'
    },
    {
      id: 'desi-handi',
      label: 'Desi & Handi',
      page: 'desi-handi.html',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nihari_and_Korma_with_Khamiri_Roti.jpg?width=800',
      summary: 'Mutton Handi, Karahi, Nihari, Paye, Korma, Biryani, Pulao, Daal Mash, Seekh Kabab, Chapal Kabab, Shami Kabab, Tikka, Malai Boti & Sajji.'
    },
    {
      id: 'fast-food',
      label: 'Fast Food',
      page: 'fast-food.html',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fast_Food_Fried_Chicken_Sandwiches.jpg?width=800',
      summary: 'Crunch & Fiery Zinger Burgers, Anda Shami Burger, Crispy Gol Gappay, Golden Masala Fries, and Loaded Cheese Fries.'
    },
    {
      id: 'sweets',
      label: 'Sweets',
      page: 'sweets.html',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gulab_Jamuns.jpg?width=800',
      summary: 'Desi Ghee Gajar ka Halwa, Gulab Jamun, Zafrani Kheer, Ras Malai, Jalebi, and chilled Lab-e-Shireen.'
    },
    {
      id: 'breads',
      label: 'Breads',
      page: 'breads.html',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Butter_Naan.jpg?width=800',
      summary: 'Fresh charcoal-tandoor Classic Naan, Roghni Naan, Garlic Butter Naan, and Khamiri Tandoori Roti packed warm in foil.'
    },
    {
      id: 'beverages',
      label: 'Beverages',
      page: 'beverages.html',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cola_tonic_and_lemonade.jpg?width=800',
      summary: 'Chilled Pepsi, Coca-Cola, Cola Next, Sprite, Fanta, 7UP, and Mineral Water Bottles delivered cold with your meal.'
    }
  ],

  menuItems: [
    // Ramzan (Iftar & Sehri)
    {
      id: 'ramzan-samosa',
      name: 'Crispy Aloo & Keema Samosa',
      category: 'ramzan',
      categoryLabel: 'Ramzan',
      subcategory: 'Iftar Snacks',
      price: 360,
      unit: '4 Pieces + Chutneys',
      spice: 'Savory Crisp',
      tag: 'Iftar Favorite',
      featured: true,
      image: 'images/dishes/samosa.jpg',
      description:
        'Golden flaky triangular pastry pockets stuffed with spiced potatoes, peas, and roasted cumin, delivered hot with mint and tamarind chutneys.'
    },
    {
      id: 'ramzan-pakora',
      name: 'Classic Aloo Besan Pakora',
      category: 'ramzan',
      categoryLabel: 'Ramzan',
      subcategory: 'Iftar Snacks',
      price: 320,
      unit: '250g Iftar Box',
      spice: 'Crispy Mild',
      tag: 'Iftar Classic',
      featured: false,
      image: 'images/dishes/pakora.jpg',
      description:
        'Thinly sliced potatoes and red onions dipped in seasoned chickpea gram-flour batter, fried crisp for Iftar with cool mint raita.'
    },
    {
      id: 'ramzan-dahi-bhallay',
      name: 'Lahori Dahi Bhallay / Dahi Baray',
      category: 'ramzan',
      categoryLabel: 'Ramzan',
      subcategory: 'Chaat',
      price: 450,
      unit: 'Chilled Bowl',
      spice: 'Tangy & Creamy',
      tag: 'Ramzan Hit',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dahi_vada_special.jpg?width=800',
      description:
        'Pillow-soft lentil dumplings soaked in whipped sweetened yogurt, finished with tamarind glaze, green chutney, chaat masala, and crisp papri.'
    },
    {
      id: 'ramzan-chana-chaat',
      name: 'Lahori Iftar Chana Chaat',
      category: 'ramzan',
      categoryLabel: 'Ramzan',
      subcategory: 'Chaat',
      price: 380,
      unit: 'Sealed Bowl',
      spice: 'Zesty Tangy',
      tag: 'Iftar Special',
      featured: false,
      image: 'images/dishes/chana-chaat.jpg',
      description:
        'Tender chickpeas tossed with diced potatoes, onions, tomatoes, roasted cumin, tamarind pulp, yogurt drizzle, and crunchy papri.'
    },
    {
      id: 'ramzan-fruit-chaat',
      name: 'Creamy Iftar Fruit Chaat',
      category: 'ramzan',
      categoryLabel: 'Ramzan',
      subcategory: 'Chaat',
      price: 490,
      unit: 'Chilled Bowl',
      spice: 'Sweet & Spiced',
      tag: 'Fresh Iftar',
      featured: false,
      image: 'images/dishes/fruit-chaat.jpg',
      description:
        'Freshly diced apples, bananas, grapes, strawberries, and pomegranate folded in lightly spiced sweet cream and citrus chaat dressing.'
    },
    {
      id: 'ramzan-mixed-pakora',
      name: 'Mixed Vegetable Pakoray',
      category: 'ramzan',
      categoryLabel: 'Ramzan',
      subcategory: 'Iftar Snacks',
      price: 390,
      unit: '300g Sharing Box',
      spice: 'Crisp Herb',
      tag: 'Iftar Platter',
      featured: false,
      image: 'images/dishes/mixed-pakora.jpg',
      description:
        'Assorted crispy spinach palak, onion ring, cauliflower, and green chili fritters seasoned with crushed coriander seeds and ajwain.'
    },
    {
      id: 'ramzan-spring-rolls',
      name: 'Crispy Chicken Spring Rolls',
      category: 'ramzan',
      categoryLabel: 'Ramzan',
      subcategory: 'Iftar Snacks',
      price: 480,
      unit: '4 Rolls + Dip',
      spice: 'Savory Crunch',
      tag: 'Crunchy',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Deep_Fried_Spring_Roll.jpg?width=800',
      description:
        'Golden shatter-crisp pastry rolls filled with shredded pepper chicken, cabbage, carrots, and toasted sesame, served with sweet chili dip.'
    },
    {
      id: 'ramzan-rooh-afza',
      name: 'Chilled Rooh Afza / Sharbat',
      category: 'ramzan',
      categoryLabel: 'Ramzan',
      subcategory: 'Iftar Drinks',
      price: 220,
      unit: '500ml Sealed Bottle',
      spice: 'Ice Cold Rose',
      tag: 'Iftar Thirst Quencher',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rooh_afza.jpg?width=800',
      description:
        'Classic chilled ruby rose and herbal sharbat served over ice with soaked basil seeds (tukhm-e-malanga) and fresh mint.'
    },
    {
      id: 'ramzan-paratha',
      name: 'Flaky Sehri Lachha Paratha',
      category: 'ramzan',
      categoryLabel: 'Ramzan',
      subcategory: 'Sehri Specials',
      price: 160,
      unit: 'Hot Foil-Wrapped',
      spice: 'Buttery Flaky',
      tag: 'Sehri Classic',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lachha-paratha.jpg?width=800',
      description:
        'Hand-layered whole-wheat griddle paratha brushed with pure desi ghee until crisp and golden—crafted fresh for Sehri curries and kababs.'
    },
    {
      id: 'ramzan-lassi',
      name: 'Traditional Sehri Sweet Lassi',
      category: 'ramzan',
      categoryLabel: 'Ramzan',
      subcategory: 'Sehri Specials',
      price: 290,
      unit: '450ml Chilled Bottle',
      spice: 'Cool & Creamy',
      tag: 'Sehri Favorite',
      featured: false,
      image: 'images/dishes/lassi.jpg',
      description:
        'Thick whipped yogurt churned with chilled milk, a hint of cardamom, and topped with rich malai cream for lasting Sehri freshness.'
    },

    // Desi & Handi
    {
      id: 'mutton-handi',
      name: 'Shahi Mutton Handi',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Handi & Karahi',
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
      subcategory: 'Handi & Karahi',
      price: 2650,
      unit: '1 Kg Delivery Box',
      spice: 'Savory Spice',
      tag: 'Chef Special',
      featured: false,
      image: 'images/dishes/mutton-karahi.jpg',
      description:
        'Fresh prime mutton cuts wok-seared over high flame with vine-ripened tomatoes, crushed black pepper, and aromatic desi ghee.'
    },
    {
      id: 'nawab-nihari',
      name: 'Nawab Special Nihari',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Nihari & Paye',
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
      id: 'lahori-paye',
      name: 'Lahori Mutton Paye',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Nihari & Paye',
      price: 1750,
      unit: '2 Trotters Bowl',
      spice: 'Rich & Spiced',
      tag: 'Slow Simmered',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gosht_Paya_Nihari.jpg?width=800',
      description:
        'Traditional overnight-simmered mutton trotters in gelatin-rich spiced broth, garnished with fresh cilantro, ginger, and lemon.'
    },
    {
      id: 'badami-korma',
      name: 'Shahi Badami Mutton Korma',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Korma & Daal',
      price: 2150,
      unit: 'Sealed Handi Box',
      spice: 'Mild Aromatic',
      tag: 'Royal Curry',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mutton_Korma_(Indian).jpg?width=800',
      description:
        'Succulent mutton braised in caramelized onion, whipped yogurt, cardamom, and toasted almond korma gravy.'
    },
    {
      id: 'shahi-daal-mash',
      name: 'Shahi Daal Mash',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Korma & Daal',
      price: 780,
      unit: 'Sealed Bowl',
      spice: 'Mild & Buttery',
      tag: 'Vegetarian',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Urad_daal_with_assorted_indian_bread_and_salad.jpg?width=800',
      description:
        'Creamy split urad lentils slow-cooked with garlic and topped with a sizzling desi ghee, roasted cumin, and red chili tarka.'
    },
    {
      id: 'royal-dum-biryani',
      name: 'Royal Dum Biryani',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Biryani & Pulao',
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
      subcategory: 'Biryani & Pulao',
      price: 1350,
      unit: 'Full Box + Raita',
      spice: 'Zesty & Bold',
      tag: 'House Favorite',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mutton_Biryani.jpg?width=800',
      description:
        'Traditional Sindhi-style spiced basmati steamed with tender mutton, golden potatoes, dried plums, and green herbs.'
    },
    {
      id: 'shahi-yakhni-pulao',
      name: 'Yakhni Mutton Pulao',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'Biryani & Pulao',
      price: 1250,
      unit: 'Full Box + Raita',
      spice: 'Savory Broth',
      tag: 'Aromatic',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sindhi_Pulao.jpg?width=800',
      description:
        'Long-grain basmati simmered in slow-extracted mutton yakhni stock with whole black cardamom, fennel, and caramelized onions.'
    },
    {
      id: 'seekh-kabab',
      name: 'Charcoal Beef Seekh Kabab',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'BBQ & Kababs',
      price: 920,
      unit: '4 Skewers + Chutney',
      spice: 'Smoky Medium',
      tag: 'Coal Grilled',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mutton_Seekh_Kebab_getting_grilled.jpg?width=800',
      description:
        'Juicy hand-minced beef skewers seasoned with fresh green chilies, coriander, and roasted garam masala grilled over glowing charcoal.'
    },
    {
      id: 'chapli-kabab',
      name: 'Peshawari Chapal Kabab',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'BBQ & Kababs',
      price: 890,
      unit: '2 Large Kababs',
      spice: 'Bold & Zesty',
      tag: 'Peshawari',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Peshawari_Chapli_Kabab_by_Chef_Nina.jpg?width=800',
      description:
        'Crisp-edged traditional flat beef patties studded with crushed coriander seeds, anardana pomegranate, green chilies, and fresh tomato.'
    },
    {
      id: 'shami-kabab',
      name: 'Resha Beef Shami Kabab',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'BBQ & Kababs',
      price: 690,
      unit: '4 Patties + Raita',
      spice: 'Warm & Savory',
      tag: 'Homemade Style',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Shami_kebab.jpg?width=800',
      description:
        'Shredded beef and chana daal patties pan-seared in egg wash until golden brown—ideal alongside Biryani, Pulao, or Paratha.'
    },
    {
      id: 'chicken-tikka',
      name: 'Smoky Lahori Chicken Tikka',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'BBQ & Kababs',
      price: 620,
      unit: 'Quarter Piece + Chutney',
      spice: 'Charred Spice',
      tag: 'BBQ Classic',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_Tikka.jpg?width=800',
      description:
        'Bone-in chicken quarter marinated overnight in yogurt, Kashmiri chili, and lemon juice, flame-charred over live coals and basted with butter.'
    },
    {
      id: 'malai-boti',
      name: 'Creamy Chicken Malai Boti',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'BBQ & Kababs',
      price: 1080,
      unit: '10 Boneless Cubes',
      spice: 'Mild & Creamy',
      tag: 'Tender Melt',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_Malai_Boti.JPG?width=800',
      description:
        'Velvety boneless chicken cubes marinated in fresh cream, cheddar, white pepper, and green papaya, grilled tender over charcoal.'
    },
    {
      id: 'balochi-sajji',
      name: 'Balochi Charcoal Chicken Sajji',
      category: 'desi-handi',
      categoryLabel: 'Desi & Handi',
      subcategory: 'BBQ & Kababs',
      price: 1890,
      unit: 'Full Bird + Masala',
      spice: 'Tangy Roasted',
      tag: 'Feast Special',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sajji.JPG?width=800',
      description:
        'Whole tender chicken slow-roasted over wood charcoal with sea salt, stuffed with fragrant rice, and finished with zesty amchoor masala.'
    },

    // Fast Food
    {
      id: 'crunch-zinger-burger',
      name: 'Feastify Crunch Zinger Burger',
      category: 'fast-food',
      categoryLabel: 'Fast Food',
      subcategory: 'Burgers',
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
      id: 'anda-shami-burger',
      name: 'Anda Shami Burger',
      category: 'fast-food',
      categoryLabel: 'Fast Food',
      subcategory: 'Burgers',
      price: 520,
      unit: 'Toasted Bun + Chutney',
      spice: 'Tangy Street',
      tag: 'Street Legend',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kebab_bun_01.jpg?width=800',
      description:
        'Spiced shami kabab patty topped with fluffy fried egg, crunchy red onions, slaw, and signature green tamarind chutney in a buttered bun.'
    },
    {
      id: 'fiery-zinger-burger',
      name: 'Royal Fiery Zinger Burger',
      category: 'fast-food',
      categoryLabel: 'Fast Food',
      subcategory: 'Burgers',
      price: 860,
      unit: 'Brioche Burger',
      spice: 'Hot & Tangy',
      tag: 'Spicy Hit',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fried_chicken_burger_.jpg?width=800',
      description:
        'Extra-crispy zinger glazed with spiced chili honey, pickled jalapeños, pepper jack cheese, and roasted garlic aioli.'
    },
    {
      id: 'lahori-gol-gappay',
      name: 'Crispy Lahori Gol Gappay',
      category: 'fast-food',
      categoryLabel: 'Fast Food',
      subcategory: 'Street Specials',
      price: 490,
      unit: '12 Puris + Khatta',
      spice: 'Tangy & Spicy',
      tag: 'Crunchy Kit',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gol_gapay_or_pani_puri.jpg?width=800',
      description:
        'Crisp hollow semolina puris packed separately with spiced chickpeas, potatoes, sweet tamarind meetha, and chilled mint-tamarind khatta.'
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
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/French_Fries.JPG?width=800',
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
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cheese_Fries.jpg?width=800',
      description:
        'Crisp golden fries topped with warm cheddar fondue, crispy chopped zinger tenders, jalapeños, and smoky chipotle drizzle.'
    },

    // Sweets
    {
      id: 'gajar-ka-halwa',
      name: 'Desi Ghee Gajar ka Halwa',
      category: 'sweets',
      categoryLabel: 'Sweets',
      subcategory: 'Warm Halwa & Mithai',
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
      id: 'gulab-jamun',
      name: 'Warm Khoya Gulab Jamun',
      category: 'sweets',
      categoryLabel: 'Sweets',
      subcategory: 'Warm Halwa & Mithai',
      price: 480,
      unit: '4 Pieces in Syrup',
      spice: 'Rose & Cardamom',
      tag: 'Most Loved',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gulab_Jamun.jpg?width=800',
      description:
        'Melt-in-mouth caramelized khoya dumplings steeped in warm saffron-cardamom rose syrup and garnished with crushed pistachios.'
    },
    {
      id: 'desi-ghee-jalebi',
      name: 'Crispy Desi Ghee Jalebi',
      category: 'sweets',
      categoryLabel: 'Sweets',
      subcategory: 'Warm Halwa & Mithai',
      price: 450,
      unit: '250g Hot Box',
      spice: 'Crisp Saffron',
      tag: 'Freshly Fried',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jalebi_-_Served_in_a_Plate.JPG?width=800',
      description:
        'Golden crunchy fermented spirals fried in pure desi ghee and dipped in fragrant saffron-infused sugar syrup.'
    },
    {
      id: 'zafrani-kheer',
      name: 'Zafrani Matka Kheer',
      category: 'sweets',
      categoryLabel: 'Sweets',
      subcategory: 'Chilled Desserts',
      price: 520,
      unit: 'Chilled Clay Bowl',
      spice: 'Saffron Cream',
      tag: 'Traditional',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kheer.jpg?width=800',
      description:
        'Slow-reduced milk and crushed basmati rice simmered with saffron strands, green cardamom, and topped with slivered almonds.'
    },
    {
      id: 'ras-malai',
      name: 'Pistachio Royal Ras Malai',
      category: 'sweets',
      categoryLabel: 'Sweets',
      subcategory: 'Chilled Desserts',
      price: 620,
      unit: '3 Discs in Rabri',
      spice: 'Velvety Sweet',
      tag: 'Chef Choice',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rasmalai_-_the_King_of_Indian_Sweets.JPG?width=800',
      description:
        'Delicate house-made cottage cheese patties chilled in thickened saffron-cardamom rabri milk and crowned with pistachios.'
    },
    {
      id: 'lab-e-shireen',
      name: 'Shahi Lab-e-Shireen',
      category: 'sweets',
      categoryLabel: 'Sweets',
      subcategory: 'Chilled Desserts',
      price: 590,
      unit: 'Chilled Dessert Cup',
      spice: 'Cool & Creamy',
      tag: 'Royal Sweet',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lab-e-Shireen.JPG?width=800',
      description:
        'Silky chilled vermicelli milk custard folded with whipped cream, seasonal fruits, ruby jelly cubes, and toasted almonds.'
    },

    // Breads (Breads only)
    {
      id: 'roghni-naan',
      name: 'Roghni Naan',
      category: 'breads',
      categoryLabel: 'Breads',
      subcategory: 'Naan',
      price: 140,
      unit: 'Fresh Tandoor Piece',
      spice: 'Butter & Sesame',
      tag: 'Tandoor Fresh',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Roghni_Naan.jpg?width=800',
      description:
        'Soft, blistered clay-oven flatbread brushed generously with melted butter and toasted white sesame seeds, wrapped in foil.'
    },
    {
      id: 'plain-naan',
      name: 'Classic Naan',
      category: 'breads',
      categoryLabel: 'Breads',
      subcategory: 'Naan',
      price: 100,
      unit: 'Fresh Tandoor Piece',
      spice: 'Soft Clay Oven',
      tag: 'Everyday Essential',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Naan_baked_in_Tandoor.jpg?width=800',
      description:
        'Fluffy leavened white-flour naan slapped fresh onto blazing charcoal tandoor walls for a light char and pillowy crumb.'
    },
    {
      id: 'garlic-butter-naan',
      name: 'Garlic Butter Naan',
      category: 'breads',
      categoryLabel: 'Breads',
      subcategory: 'Naan',
      price: 170,
      unit: 'Fresh Tandoor Piece',
      spice: 'Herbed Garlic',
      tag: 'Popular',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Garlic_Naan.JPG?width=800',
      description:
        'Hand-stretched tandoori naan finished with roasted crushed garlic, fresh cilantro, and warm clarified butter.'
    },
    {
      id: 'tandoori-roti',
      name: 'Khamiri Tandoori Roti',
      category: 'breads',
      categoryLabel: 'Breads',
      subcategory: 'Roti',
      price: 70,
      unit: 'Single Roti',
      spice: 'Whole Wheat',
      tag: 'Classic',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tandoori_Roti.JPG?width=800',
      description:
        'Traditional whole-wheat flatbread baked crisp on the blazing walls of our charcoal tandoor.'
    },

    // Beverages
    {
      id: 'beverage-pepsi',
      name: 'Pepsi',
      category: 'beverages',
      categoryLabel: 'Beverages',
      subcategory: 'Cola & Sodas',
      price: 180,
      unit: 'Chilled Can / Bottle',
      spice: 'Ice Cold',
      tag: 'Chilled',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pepsi_Can.jpg?width=800',
      description:
        'Crisp, ice-cold Pepsi delivered chilled alongside your piping-hot Feastify handi, biryani, or burger order.'
    },
    {
      id: 'beverage-coca-cola',
      name: 'Coca-Cola',
      category: 'beverages',
      categoryLabel: 'Beverages',
      subcategory: 'Cola & Sodas',
      price: 180,
      unit: 'Chilled Bottle',
      spice: 'Ice Cold',
      tag: 'Classic Fizz',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coca-cola_bottle.jpg?width=800',
      description:
        'Refreshing ice-cold Coca-Cola served straight from our cold storage hub for crisp meal pairing.'
    },
    {
      id: 'beverage-cola-next',
      name: 'Cola Next',
      category: 'beverages',
      categoryLabel: 'Beverages',
      subcategory: 'Cola & Sodas',
      price: 160,
      unit: '500ml Chilled Bottle',
      spice: 'Ice Cold',
      tag: 'Local Favorite',
      featured: false,
      image: 'images/dishes/cola-next.svg',
      description:
        'Chilled Pakistani Cola Next with bold caramelized cola fizz, packed cold in insulated drink sleeves.'
    },
    {
      id: 'beverage-sprite',
      name: 'Sprite',
      category: 'beverages',
      categoryLabel: 'Beverages',
      subcategory: 'Citrus & Fruit',
      price: 180,
      unit: 'Chilled Bottle',
      spice: 'Lemon-Lime Cold',
      tag: 'Crisp Citrus',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sprite_bottle.JPG?width=800',
      description:
        'Clean, caffeine-free lemon-lime Sprite delivered chilled to balance rich spiced karahi and BBQ platters.'
    },
    {
      id: 'beverage-fanta',
      name: 'Fanta',
      category: 'beverages',
      categoryLabel: 'Beverages',
      subcategory: 'Citrus & Fruit',
      price: 180,
      unit: 'Chilled Bottle',
      spice: 'Orange Fizz',
      tag: 'Fruity Chill',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fanta_1500ml.jpg?width=800',
      description:
        'Vibrant sparkling orange Fanta served ice-cold for Zinger burgers, fries, and family feasts.'
    },
    {
      id: 'beverage-7up',
      name: '7UP',
      category: 'beverages',
      categoryLabel: 'Beverages',
      subcategory: 'Citrus & Fruit',
      price: 180,
      unit: 'Chilled Bottle',
      spice: 'Lemon-Lime Cold',
      tag: 'Refreshing',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/7UP_Bottle.jpg?width=800',
      description:
        'Zesty chilled 7UP lemon-lime soda delivered cold—a timeless match for Biryani, Nihari, and Iftar snacks.'
    },
    {
      id: 'beverage-water',
      name: 'Water Bottle (Mineral Water)',
      category: 'beverages',
      categoryLabel: 'Beverages',
      subcategory: 'Water',
      price: 90,
      unit: '500ml Sealed Bottle',
      spice: 'Chilled Pure',
      tag: 'Essential',
      featured: false,
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Plastic_Water_Bottle.jpg?width=800',
      description:
        'Sealed chilled mineral water bottle purified and packed cold for every doorstep delivery.'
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
        'Ordered Iftar Samosas, Dahi Bhallay, Rooh Afza, and Gajar ka Halwa for our family gathering. Everything arrived crisp, chilled, and on time.',
      author: 'Bilal Siddiqui',
      role: 'Ramzan & Weekend Patron'
    },
    {
      quote:
        'Best late-night Biryani, Seekh Kabab, and Roghni Naan with chilled Cola Next delivery in town. Quick checkout and zero packaging leaks.',
      author: 'Sana Farooq',
      role: 'Repeat Cloud Kitchen Guest'
    }
  ]
};
