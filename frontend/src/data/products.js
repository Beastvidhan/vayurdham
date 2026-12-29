
const products = [
  {
    id: 1,
    name: "VAYURDHAM Premium Salted Pistachios",
    category: "Dry Fruits & Immunity Booster",
    description:
      "VAYURDHAM Premium Salted Pistachios, naturally flavorful, hygienically packed, and perfect for everyday snacking or gifting.",
    image: "/product-images/premium-salted-pistachios.webp",
    variants: [
      { weight: "250g", mrp: 554, price: 410 },
      { weight: "500g", mrp: 1024, price: 820 },
      { weight: "1kg", mrp: 2012, price: 1630 },
    ],
  },
  {
    id: 2,
    name: "Vayurdham Ragi Millet",
    category: "Whole Millets",
    description:
      "Vayurdham Ragi Millet, also known as Finger Millet, is a naturally nutritious traditional grain valued for its versatility and earthy flavour. Carefully selected and processed, ragi is a wonderful ingredient for preparing a variety of everyday dishes. Use it to make porridge, dosa, idli, roti, malt, cookies and other delicious recipes. Bring the goodness of traditional millets and natural flavour to your daily meals with Vayurdham Ragi Millet.",
    image: "/product-images/ragi-millet.webp",
    variants: [
      { weight: "500g", mrp: 60, price: 40 },
      { weight: "1kg", mrp: 120, price: 80 },
    ],
  },
  {
    id: 3,
    name: "Vayurdham Coffee Powder",
    category: "Coffee & Beverages",
    description:
      "Vayurdham Coffee Powder brings you a rich aroma and delightful coffee flavour in every cup. Carefully selected coffee beans are processed to deliver a distinctive taste, inviting fragrance and satisfying coffee experience. Perfect for preparing hot or cold coffee, cappuccino, filter coffee and your favourite coffee beverages. Enjoy a refreshing coffee moment with the rich taste and aroma of Vayurdham.",
    image: "/product-images/coffee-powder.webp",
    variants: [
      { weight: "50g", mrp: 145, price: 125 },
      { weight: "100g", mrp: 290, price: 145 },
    ],
  },
  {
    id: 4,
    name: "Vayurdham Lemongrass",
    category: "Tea & Herbal Infusions",
    description:
      "Vayurdham Lemongrass is carefully selected to preserve its refreshing citrus-like aroma and natural herbal character. Its pleasant fragrance and mild lemony flavour make it a wonderful ingredient for herbal tea, infused water, kadha and other refreshing beverages. It can also be used in selected culinary preparations to add a fresh, aromatic touch. Enjoy the refreshing aroma and natural flavour of lemongrass with Vayurdham.",
    image: "/product-images/lemongrass.webp",
    variants: [
      { weight: "100g", mrp: 190, price: 145 },
      { weight: "200g", mrp: 365, price: 285 },
    ],
  },
  {
    id: 5,
    name: "Vayurdham Olive Oil (Kachi Ghani)",
    category: "Oils & Ghee",
    description:
      "Vayurdham Olive Oil is made from carefully selected olives, offering a distinctive natural flavour and a delicate fruity aroma. Its smooth texture and versatile character make it a popular choice for salad dressings, sautéing, light cooking and a variety of Mediterranean-inspired dishes. Prepared with a focus on quality and purity, Vayurdham Olive Oil brings the natural character of olives and a touch of culinary elegance to your kitchen.",
    image: "/product-images/olive-oil.webp",
    variants: [
      { weight: "500ml", mrp: 899, price: 593 },
      { weight: "1 litre", mrp: 1690, price: 1155 },
    ],
  },
  {
    id: 6,
    name: "Vayurdham Groundnut Oil (Kachi Ghani)",
    category: "Oils & Ghee",
    description:
      "Vayurdham Groundnut Kachi Ghani Oil is made from carefully selected groundnuts using the traditional Kachi Ghani extraction process. It offers a rich, natural nutty aroma and a distinctive flavour that enhances the taste of everyday meals. It is suitable for preparing vegetables, curries, snacks and a variety of traditional Indian dishes. Prepared with care and attention to quality, Vayurdham Groundnut Oil brings authentic taste and traditional goodness to your kitchen.",
    image: "/product-images/groundnut-oil.webp",
    variants: [
      { weight: "500ml", mrp: 395, price: 295 },
      { weight: "1 litre", mrp: 795, price: 595 },
    ],
  },
  {
    id: 7,
    name: "Vayurdham Coconut Oil (Kachi Ghani)",
    category: "Oils & Ghee",
    description:
      "Vayurdham Coconut Oil is made from carefully selected coconuts using a traditional extraction process. It has a naturally pleasant coconut aroma and a smooth texture, making it a versatile choice for everyday personal care and suitable culinary applications. Prepared with care and a focus on quality, Vayurdham Coconut Oil brings the natural goodness and traditional essence of coconut to your home.",
    image: "/product-images/coconut-oil.webp",
    variants: [
      { weight: "500ml", mrp: 495, price: 399 },
      { weight: "1 litre", mrp: 985, price: 799 },
    ],
  },
  {
    id: 8,
    name: "Vayurdham Walnut Oil (Kachi Ghani)",
    category: "Oils & Ghee",
    description:
      "Vayurdham Walnut Oil is made from carefully selected walnuts using a traditional cold-press extraction process. It has a delicate nutty aroma, a light texture and a distinctive natural flavour. Traditionally valued for its versatile uses, walnut oil can be included in salad dressings, dips and suitable culinary preparations, depending on the product's food-grade specification. Prepared with care and a focus on quality, Vayurdham Walnut Oil brings the natural character of walnuts to your everyday routine.",
    image: "/product-images/walnut-oil.webp",
    variants: [{ weight: "100ml", mrp: 399, price: 295 }],
  },
  {
    id: 9,
    name: "Vayurdham Almond Oil (Kachi Ghani)",
    category: "Oils & Ghee",
    description:
      "Vayurdham Almond Oil is made from carefully selected almonds to bring you the natural richness and characteristic aroma of almonds. With its mild texture and gentle nutty fragrance, it is a versatile oil traditionally used for personal care, massage and other suitable applications. Prepared with care and a focus on quality, Vayurdham Almond Oil brings the goodness of almonds into your everyday routine.",
    image: "/product-images/almond-oil.webp",
    variants: [{ weight: "100ml", mrp: 429, price: 375 }],
  },
  {
    id: 10,
    name: "Vayurdham White Sesame Oil (Kachi Ghani)",
    category: "Oils & Ghee",
    description:
      "Vayurdham White Sesame Kachi Ghani Oil is made from carefully selected white sesame seeds using the traditional Kachi Ghani extraction process. It has a mild, nutty aroma and a distinctive natural flavour, making it a versatile choice for traditional cooking and everyday culinary preparations.",
    image: "/product-images/white-sesame-oil.webp",
    variants: [
      { weight: "500ml", mrp: 399, price: 249 },
      { weight: "1 litre", mrp: 799, price: 499 },
    ],
  },
  {
    id: 11,
    name: "Vayurdham Black Sesame Oil (Kachi Ghani)",
    category: "Oils & Ghee",
    description:
      "Vayurdham Black Sesame Kachi Ghani Oil is made from carefully selected black sesame seeds using a traditional cold-press extraction process. It offers a rich, distinctive aroma and characteristic nutty flavour, making it a versatile choice for traditional cooking and everyday culinary use. Prepared with care to retain the natural character of black sesame seeds, this oil brings traditional taste and quality to your kitchen.",
    image: "/product-images/black-sesame-oil.webp",
    variants: [
      { weight: "500ml", mrp: 399, price: 249 },
      { weight: "1 litre", mrp: 799, price: 499 },
    ],
  },
  {
    id: 12,
    name: "Vayurdham Black Mustard Oil (Kachi Ghani)",
    category: "Oils & Ghee",
    description:
      "Vayurdham Black Mustard Kachi Ghani Oil is traditionally extracted from carefully selected black mustard seeds using the Kachi Ghani method. It offers a distinctive pungent aroma and bold mustard flavour that brings an authentic traditional touch to Indian cooking. Ideal for preparing vegetables, curries, pickles, marinades and regional delicacies. Experience the rich aroma and traditional taste of black mustard oil with Vayurdham.",
    image: "/product-images/black-mustard-oil.webp",
    variants: [
      { weight: "500ml", mrp: 199, price: 169 },
      { weight: "1 litre", mrp: 399, price: 339 },
    ],
  },
  {
    id: 13,
    name: "Vayurdham Yellow Mustard Oil (Kachi Ghani)",
    category: "Oils & Ghee",
    description:
      "Vayurdham Yellow Mustard Kachi Ghani Oil is traditionally extracted from carefully selected yellow mustard seeds using the Kachi Ghani method. It offers a distinctive mustard aroma and a characteristic flavour that adds a traditional touch to Indian cooking. Ideal for preparing vegetables, curries, pickles, marinades and a variety of regional recipes. Bring the authentic taste of traditional Indian kitchens to your home with Vayurdham Yellow Mustard Oil.",
    image: "/product-images/yellow-mustard-oil.webp",
    variants: [
      { weight: "500ml", mrp: 199, price: 169 },
      { weight: "1 litre", mrp: 399, price: 339 },
    ],
  },
  {
    id: 14,
    name: "Vayurdham Sunflower Kachi Ghani Oil",
    category: "Oils & Ghee",
    description:
      "Vayurdham Sunflower Kachi Ghani Oil is presented as a carefully prepared cooking oil made from selected sunflower seeds. It is designed for everyday cooking, offering a mild taste and versatile use in a variety of dishes. Suitable for sautéing, light frying, preparing vegetables, curries and other everyday recipes. Bring convenience and quality to your kitchen with Vayurdham Sunflower Oil.",
    image: "/product-images/sunflower-oil.webp",
    variants: [
      { weight: "500ml", mrp: 249, price: 199 },
      { weight: "1 litre", mrp: 599, price: 399 },
    ],
  },
  {
    id: 15,
    name: "Vayurdham Khapli Wheat Flour",
    category: "Flour",
    description:
      "Vayurdham Khapli Wheat Flour is made from carefully selected Khapli Wheat, also known as Emmer Wheat, an ancient traditional variety of wheat. It offers a distinctive earthy flavour and natural goodness, making it a wonderful choice for everyday cooking. Its wholesome texture is ideal for preparing soft rotis, chapatis, parathas, dalia and other traditional recipes. Bring the goodness of ancient grains and traditional food culture to your kitchen with Vayurdham Khapli Wheat Flour.",
    image: "/product-images/khapli-wheat-flour.webp",
    variants: [{ weight: "1kg", mrp: 140, price: 100 }],
  },
  {
    id: 16,
    name: "Vayurdham Khapli Wheat",
    category: "Whole Grains",
    description:
      "Vayurdham Khapli Wheat, also known as Emmer Wheat, is a traditional ancient wheat variety valued for its distinctive earthy flavour and natural nutritional qualities. Carefully selected and processed, khapli wheat is a wonderful grain for preparing wholesome everyday meals. It can be used to make fresh wheat flour, chapatis, rotis, porridge, dalia and other traditional recipes. Bring the goodness of traditional grains and authentic taste to your kitchen with Vayurdham Khapli Wheat.",
    image: "/product-images/khapli-wheat.webp",
    variants: [{ weight: "1kg", mrp: 105, price: 90 }],
  },
  {
    id: 17,
    name: "Vayurdham Barnyard Millet",
    category: "Whole Millets",
    description:
      "Vayurdham Barnyard Millet, commonly known as Sanwa or Samak, is a traditional whole grain valued for its mild flavour, light texture and natural nutritional goodness. Carefully selected and processed, barnyard millet is a versatile ingredient for preparing a variety of delicious meals. It can be used to make khichdi, pulao, porridge, upma, dosa and other traditional recipes. It is also a popular choice for preparing special fasting meals. Bring the goodness of traditional millets to your everyday cooking with Vayurdham Barnyard Millet.",
    image: "/product-images/barnyard-millet.webp",
    variants: [
      { weight: "500g", mrp: 47, price: 40 },
      { weight: "1kg", mrp: 95, price: 85 },
    ],
  },
  {
    id: 18,
    name: "Vayurdham Little Millet",
    category: "Whole Millets",
    description:
      "Vayurdham Little Millet, commonly known as Kutki, is a traditional whole grain valued for its mild flavour, light texture and natural nutritional goodness. Carefully selected and processed, little millet is a versatile ingredient for preparing a variety of delicious everyday meals. It can be used to make khichdi, pulao, porridge, upma, dosa, idli and other traditional recipes. Bring the goodness of traditional millets to your everyday meals with Vayurdham Little Millet.",
    image: "/product-images/little-millet.webp",
    variants: [
      { weight: "500g", mrp: 43, price: 39 },
      { weight: "1kg", mrp: 87, price: 78 },
    ],
  },
  {
    id: 19,
    name: "Vayurdham Browntop Millet Flour",
    category: "Millets Flour",
    description:
      "Vayurdham Browntop Millet is a traditional whole grain valued for its natural goodness, mild earthy flavour and versatility in everyday cooking. Carefully selected and processed, browntop millet is a wonderful ingredient for preparing a variety of delicious meals. It can be used to make khichdi, pulao, porridge, upma, dosa and other traditional recipes. Bring the goodness of traditional millets and natural flavour to your everyday meals with Vayurdham Browntop Millet.",
    image: "/product-images/browntop-millet-flour.webp",
    variants: [
      { weight: "500g", mrp: 50, price: 45 },
      { weight: "1kg", mrp: 97, price: 90 },
    ],
  },
  {
    id: 20,
    name: "Vayurdham Foxtail Millet",
    category: "Whole Millets",
    description:
      "Vayurdham Foxtail Millet is a traditional whole grain known for its mild flavour, delicate texture and natural nutritional value. Carefully selected and processed, foxtail millet is a versatile ingredient for preparing a variety of healthy and delicious meals. It can be used to make khichdi, pulao, porridge, upma, dosa, idli and other traditional recipes. Add the goodness of traditional millets to your everyday diet with Vayurdham Foxtail Millet.",
    image: "/product-images/foxtail-millet.webp",
    variants: [
      { weight: "500g", mrp: 50, price: 45 },
      { weight: "1kg", mrp: 98, price: 90 },
    ],
  },
  {
    id: 21,
    name: "Vayurdham Pearl Millet (Bajra)",
    category: "Whole Millets",
    description:
      "Vayurdham Pearl Millet, commonly known as Bajra, is a traditional whole grain valued for its rich nutritional profile, earthy flavour and versatility in everyday cooking. Carefully selected and processed, bajra is a wonderful ingredient for preparing a variety of traditional and modern dishes. It can be used to make bajra roti, khichdi, porridge, dosa, upma and other delicious recipes. Bring the natural goodness of traditional millets to your daily meals with Vayurdham Pearl Millet.",
    image: "/product-images/pearl-millet.webp",
    variants: [
      { weight: "500g", mrp: 45, price: 35 },
      { weight: "1kg", mrp: 90, price: 70 },
    ],
  },
  {
    id: 22,
    name: "Vayurdham Sorghum Millet (Jowar)",
    category: "Whole Millets",
    description:
      "Vayurdham Sorghum Millet, commonly known as Jowar, is a traditional whole grain valued for its natural goodness, mild earthy flavour and versatility. Carefully selected and processed, jowar is a wonderful ingredient for preparing a variety of delicious everyday meals. It can be used to make traditional bhakri, roti, porridge, khichdi, dosa, upma and other recipes. Bring the goodness of traditional millets to your kitchen with Vayurdham Sorghum Millet.",
    image: "/product-images/sorghum-millet.webp",
    variants: [
      { weight: "500g", mrp: 45, price: 35 },
      { weight: "1kg", mrp: 90, price: 70 },
    ],
  },
  {
    id: 23,
    name: "Vayurdham Proso Millet",
    category: "Whole Millets",
    description:
      "Vayurdham Proso Millet is a traditional whole grain known for its mild flavour, light texture and versatility in everyday cooking. Carefully selected and processed, proso millet is a wonderful ingredient for preparing a variety of nutritious and delicious meals. It can be used to make khichdi, pulao, porridge, upma, dosa and other traditional recipes. Bring the goodness of traditional millets and natural taste to your everyday meals with Vayurdham Proso Millet.",
    image: "/product-images/proso-millet.webp",
    variants: [
      { weight: "500g", mrp: 50, price: 45 },
      { weight: "1kg", mrp: 98, price: 87 },
    ],
  },
  {
    id: 24,
    name: "Vayurdham Kodo Millet",
    category: "Whole Millets",
    description:
      "Vayurdham Kodo Millet is a traditional whole grain known for its mild earthy flavour, natural texture and versatility in everyday cooking. Carefully selected and processed, kodo millet is a wonderful alternative to regular grains and can be used to prepare a variety of delicious meals. Perfect for making khichdi, pulao, porridge, upma, dosa and other traditional recipes. Bring the goodness of traditional millets to your daily meals with Vayurdham Kodo Millet.",
    image: "/product-images/kodo-millet.webp",
    variants: [
      { weight: "500g", mrp: 45, price: 40 },
      { weight: "1kg", mrp: 90, price: 80 },
    ],
  },
  {
    id: 25,
    name: "Vayurdham Elaichi Tea",
    category: "Tea & Beverages",
    description:
      "Vayurdham Elaichi Tea brings together the refreshing taste of quality tea with the delightful aroma of cardamom. Its rich flavour and soothing fragrance create a refreshing tea experience in every cup. Perfect for your morning routine, evening tea breaks and special moments with family and friends. Enjoy the traditional taste and aromatic charm of cardamom tea with Vayurdham.",
    image: "/product-images/elaichi-tea.webp",
    variants: [
      { weight: "250g", mrp: 87, price: 75 },
      { weight: "500g", mrp: 173, price: 150 },
      { weight: "1kg", mrp: 351, price: 310 },
    ],
  },
  {
    id: 26,
    name: "Vayurdham Triphala Powder",
    category: "Dry Fruits & Immunity Booster",
    description:
      "Vayurdham Triphala Powder is a traditional Ayurvedic herbal blend made from three well-known fruits: Amla (Indian Gooseberry), Harad (Haritaki) and Baheda (Bibhitaki). Carefully processed into a fine powder, it is valued in traditional Indian wellness practices and can be used as part of traditional preparations. Its natural herbal character makes it a popular choice among those who appreciate traditional Ayurvedic ingredients.",
    image: "/product-images/triphala-powder.webp",
    variants: [
      { weight: "50g", mrp: 45, price: 35 },
      { weight: "100g", mrp: 90, price: 70 },
    ],
  },
  {
    id: 27,
    name: "Vayurdham Gond Katira",
    category: "Dry Fruits & Immunity Booster",
    description:
      "Vayurdham Gond Katira is a carefully selected natural edible gum, traditionally used in Indian summer beverages and refreshing dessert preparations. When soaked in water, it absorbs moisture and develops a soft, jelly-like texture. It is commonly added to falooda, milkshakes, sherbets, thandai and other traditional recipes. Enjoy its unique texture and versatility in your favourite homemade drinks and desserts with Vayurdham Gond Katira.",
    image: "/product-images/gond-katira.webp",
    variants: [
      { weight: "100g", mrp: 150, price: 110 },
      { weight: "200g", mrp: 290, price: 210 },
    ],
  },
  {
    id: 28,
    name: "Vayurdham Dry Tulsi Leaves",
    category: "Dry Fruits & Immunity Booster",
    description:
      "Vayurdham Tulsi Leaves are carefully selected and dried to preserve their natural aroma and traditional flavour. Known for their distinctive fragrance, tulsi leaves are a popular ingredient in herbal teas, kadha and traditional Indian preparations. They can also be used to add a refreshing herbal touch to everyday beverages. Enjoy the natural aroma and traditional goodness of tulsi with Vayurdham.",
    image: "/product-images/dry-tulsi-leaves.webp",
    variants: [
      { weight: "50g", mrp: 55, price: 48 },
      { weight: "100g", mrp: 110, price: 95 },
      { weight: "200g", mrp: 220, price: 185 },
    ],
  },
  {
    id: 29,
    name: "Vayurdham Egg Curry Masala Powder",
    category: "Blend Spices",
    description:
      "Vayurdham Egg Curry Masala Powder is a delicious blend of selected aromatic spices, specially prepared to enhance the taste and aroma of egg-based dishes. Its rich fragrance and balanced spicy flavour add depth and authentic Indian taste to your egg curry and gravy preparations. Perfect for preparing spicy egg curry, masala eggs, egg gravy and other delicious recipes. Bring restaurant-style flavour to your homemade egg dishes with Vayurdham.",
    image: "/product-images/egg-curry-masala.webp",
    variants: [
      { weight: "50g", mrp: 54, price: 49 },
      { weight: "100g", mrp: 107, price: 95 },
    ],
  },
  {
    id: 30,
    name: "Vayurdham Fish Curry Masala Powder",
    category: "Blend Spices",
    description:
      "Vayurdham Fish Curry Masala Powder is a flavourful blend of selected aromatic spices, specially prepared to bring rich aroma and authentic Indian taste to your fish curry. Its balanced spicy and tangy flavour enhances the taste of fish preparations and creates a delicious, traditional-style curry. Perfect for preparing fish curry, fish gravy, spicy fish masala and other seafood dishes. Make every fish preparation more flavourful with Vayurdham Fish Curry Masala.",
    image: "/product-images/fish-curry-masala.webp",
    variants: [
      { weight: "50g", mrp: 55, price: 50 },
      { weight: "100g", mrp: 110, price: 95 },
    ],
  },
  {
    id: 31,
    name: "Vayurdham Kitchen King Masala Powder",
    category: "Blend Spices",
    description:
      "Vayurdham Kitchen King Masala Powder is a delicious blend of selected aromatic spices, specially prepared to enhance the taste and aroma of a wide variety of Indian dishes. Its rich fragrance and balanced flavour bring a delightful combination of spices to vegetables, paneer, curries, dals and gravies. A versatile kitchen essential, it adds a special touch to everyday cooking and makes homemade meals more flavourful and enjoyable.",
    image: "/product-images/kitchen-king-masala.webp",
    variants: [
      { weight: "50g", mrp: 52, price: 48 },
      { weight: "100g", mrp: 104, price: 85 },
    ],
  },
  {
    id: 32,
    name: "Vayurdham Pav Bhaji Masala Powder",
    category: "Blend Spices",
    description:
      "Vayurdham Pav Bhaji Masala Powder is a delicious blend of selected aromatic spices, specially prepared to bring the authentic Mumbai street-food flavour to your kitchen. It adds a rich aroma, tangy notes and balanced spicy taste to your pav bhaji, making every bite more flavourful and satisfying. Perfect for preparing classic pav bhaji, masala pav and other spicy vegetable dishes. Enjoy the irresistible taste of street-style pav bhaji at home with Vayurdham.",
    image: "/product-images/pav-bhaji-masala.webp",
    variants: [
      { weight: "50g", mrp: 51, price: 45 },
      { weight: "100g", mrp: 104, price: 85 },
    ],
  },
  {
    id: 33,
    name: "Vayurdham Panipuri Masala Powder",
    category: "Blend Spices",
    description:
      "Vayurdham Panipuri Masala Powder is a flavourful blend of selected aromatic spices, specially prepared to bring the tangy, spicy and refreshing taste of street-style panipuri to your home. Its balanced flavour adds a delicious kick to pani for golgappa and can also be used to enhance chaats and other savoury snacks. Enjoy the classic taste of panipuri with Vayurdham.",
    image: "/product-images/panipuri-masala.webp",
    variants: [
      { weight: "50g", mrp: 53, price: 40 },
      { weight: "100g", mrp: 105, price: 80 },
    ],
  },
  {
    id: 34,
    name: "Vayurdham Jaljeera Masala Powder",
    category: "Blend Spices",
    description:
      "Vayurdham Jaljeera Masala Powder is a refreshing blend of selected spices that adds a tangy, zesty and flavourful twist to your beverages. Specially suited for preparing traditional Indian jaljeera, it creates a delicious combination of spicy, salty and tangy flavours. Perfect for making refreshing summer drinks, adding flavour to chaas and enhancing fruit chaat and other snacks. Enjoy a refreshing burst of traditional Indian taste with Vayurdham Jaljeera Masala.",
    image: "/product-images/jaljeera-masala.webp",
    variants: [
      { weight: "50g", mrp: 53, price: 45 },
      { weight: "100g", mrp: 105, price: 90 },
    ],
  },
  {
    id: 35,
    name: "Vayurdham Chicken Masala Powder",
    category: "Blend Spices",
    description:
      "Vayurdham Chicken Masala Powder is a flavourful blend of selected aromatic spices, specially prepared to enhance the taste and aroma of chicken dishes. Its rich fragrance and balanced spicy flavour bring depth and a delicious traditional Indian touch to your recipes. Perfect for preparing chicken curry, masala chicken, gravy, roasted chicken and other non-vegetarian delicacies. Make every chicken preparation more flavourful with Vayurdham Chicken Masala.",
    image: "/product-images/chicken-masala.webp",
    variants: [
      { weight: "50g", mrp: 50, price: 46 },
      { weight: "100g", mrp: 100, price: 90 },
    ],
  },
];

// All categories, including categories with products coming soon.
export const categories = [
  "Dry Fruits & Immunity Booster",
  "Whole Millets",
  "Coffee & Beverages",
  "Tea & Herbal Infusions",
  "Oils & Ghee",
  "Flour",
  "Whole Grains",
  "Millets Flour",
  "Tea & Beverages",
  "Blend Spices",

  // New categories requested by the client
  "Snacks",
  "Rice",
  "Grains & Pulses",
  "Sugar, Salt & Jaggery",
  "Worship Essentials",
];

export default products;
