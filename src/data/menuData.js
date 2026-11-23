// Menu data for Raheem Burger
// High-definition, mouthwatering food photography from reliable Unsplash CDN

export const CATEGORIES = [
  { id: "all", label: "All Items" },
  { id: "burgers", label: "Gourmet Burgers" },
  { id: "sides", label: "Sides & Starters" },
  { id: "drinks", label: "Cold Drinks" },
  { id: "deals", label: "Special Deals" },
];

export const POPULAR_MENU = [
  {
    id: "zinger-burger",
    name: "Zinger Burger",
    category: "burgers",
    price: 480,
    rating: 4.9,
    badge: "Bestseller",
    spicy: true,
    description: "Crispy ultra-crunchy chicken fillet seasoned with 11 secret herbs, fresh iceberg lettuce, and creamy garlic-chili mayo on a toasted brioche bun.",
    image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80",
    tags: ["Crispy Chicken", "Spicy Mayo", "Brioche Bun"]
  },
  {
    id: "chicken-burger",
    name: "Chicken Burger",
    category: "burgers",
    price: 420,
    rating: 4.8,
    badge: "Classic",
    spicy: false,
    description: "Tender flame-grilled minced chicken patty infused with smoky garlic rub, melted cheddar cheese, crisp lettuce, red onions, and house special sauce.",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80",
    tags: ["Grilled Chicken", "Cheddar Melt", "Fresh Veggies"]
  },
  {
    id: "beef-burger",
    name: "Beef Burger",
    category: "burgers",
    price: 580,
    rating: 4.9,
    badge: "Chef's Choice",
    spicy: false,
    description: "100% prime Pakistani beef patty smashed to caramelized perfection, smoky BBQ glaze, grilled caramelized onions, crisp pickles, and smoked gouda.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    tags: ["100% Halal Beef", "Smoky BBQ", "Caramelized Onions"]
  },
  {
    id: "cheese-burger",
    name: "Cheese Burger",
    category: "burgers",
    price: 490,
    rating: 4.8,
    badge: "Must Try",
    spicy: false,
    description: "Juicy beef & chicken blend patty drenched in double melted American cheddar, crispy pickled gherkins, yellow mustard, and our legendary secret burger relish.",
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=800&q=80",
    tags: ["Double Cheese", "Secret Sauce", "Pickles"]
  },
  {
    id: "double-patty-burger",
    name: "Double Patty Burger",
    category: "burgers",
    price: 750,
    rating: 5.0,
    badge: "Mega Feast",
    spicy: true,
    description: "Twin heavyweight beef patties stacked with double melted cheddar, crispy turkey strips, jalapeño rings, tomato slice, and fiery volcano sauce.",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80",
    tags: ["Double Patty", "Jalapenos", "Volcano Sauce"]
  },
  {
    id: "french-fries",
    name: "Crispy Peri Fries",
    category: "sides",
    price: 220,
    rating: 4.7,
    badge: "Crispy",
    spicy: true,
    description: "Golden farm potatoes cut fresh, double fried to golden perfection, generously dusted with fiery Peri-Peri seasoning, served with garlic mayo dip.",
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80",
    tags: ["Fresh Potatoes", "Peri-Peri", "Dip Included"]
  },
  {
    id: "chicken-nuggets",
    name: "Chicken Nuggets (6 Pcs)",
    category: "sides",
    price: 350,
    rating: 4.8,
    badge: "Kid's Favorite",
    spicy: false,
    description: "Succulent, 100% breast meat chicken bites coated in tempura-style golden breading, fried to crisp perfection with honey mustard and BBQ sauce.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
    tags: ["100% Breast Meat", "Crispy Breading", "2 Dips"]
  },
  {
    id: "cold-drinks",
    name: "Cold Drinks (330ml Can)",
    category: "drinks",
    price: 120,
    rating: 4.6,
    badge: "Chilled",
    spicy: false,
    description: "Ice-cold refreshing soda can of your choice: Coca-Cola, Sprite, Fanta, Diet Coke, or Dew. Served super chilled to quench your thirst.",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
    tags: ["Chilled Can", "Coca-Cola / Sprite", "Instant Refresh"]
  },
  {
    id: "loaded-cheese-fries",
    name: "Loaded Beast Fries",
    category: "sides",
    price: 450,
    rating: 4.9,
    badge: "Customer Top Pick",
    spicy: true,
    description: "Crispy fries smothered in hot liquid cheddar cheese, chopped grilled chicken bites, sliced jalapeños, and drizzled with chipotle ranch.",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80",
    tags: ["Loaded Fries", "Liquid Cheddar", "Chipotle Ranch"]
  }
];

export const SPECIAL_OFFERS = [
  {
    id: "deal-bogo",
    title: "Buy 1 Get 1 Free",
    tagline: "Double the Crunch",
    badge: "Limited Time Offer",
    category: "deals",
    price: 650,
    originalPrice: 960,
    savings: "Save Rs. 310",
    description: "Order 1 Gourmet Zinger Supreme Burger and receive a second Crispy Zinger Burger 100% FREE! Valid for both dine-in and online delivery.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    features: [
      "2x Crispy Zinger Burgers",
      "Signature Garlic Mayo Dips",
      "Hot & Fresh Delivery"
    ]
  },
  {
    id: "deal-combo",
    title: "Burger + Fries + Drink Deal",
    tagline: "The Solo King Feast",
    badge: "Top Seller",
    category: "deals",
    price: 699,
    originalPrice: 820,
    savings: "Save Rs. 121",
    description: "The complete individual combo! Choose between our Classic Cheese Burger or Zinger Burger + 1 Regular Golden Fries + 1 Chilled 330ml Drink.",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80",
    features: [
      "1x Classic Cheese or Zinger Burger",
      "1x Seasoned Fries",
      "1x Chilled Soda Can (330ml)"
    ]
  },
  {
    id: "deal-family",
    title: "Family Special Deal",
    tagline: "Ultimate Feast for 4-5 Persons",
    badge: "Best Value",
    category: "deals",
    price: 2199,
    originalPrice: 2850,
    savings: "Save Rs. 651",
    description: "Loaded mega deal for family and friends! 4 Delicious Burgers of choice, 2 Large Peri-Peri Fries, 10 Pcs Crispy Nuggets, and 4 Cold Drinks.",
    image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80",
    features: [
      "4x Gourmet Burgers (Zinger/Beef/Chicken)",
      "2x Large Peri-Peri Fries",
      "10x Golden Chicken Nuggets",
      "4x Chilled Cold Drinks"
    ]
  }
];
