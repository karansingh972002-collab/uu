// Sample product data
export const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 24999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    rating: 4.5,
    reviews: 128,
    description: "High-quality wireless headphones with noise cancellation and premium sound quality.",
    features: ["Active Noise Cancellation", "40-hour battery life", "Premium leather cushions", "Bluetooth 5.0"],
    inStock: true,
    colors: ["Black", "Silver", "Rose Gold"]
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 33299,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    rating: 4.8,
    reviews: 256,
    description: "Advanced smartwatch with fitness tracking and health monitoring features.",
    features: ["Heart rate monitor", "GPS tracking", "Water resistant", "7-day battery"],
    inStock: true,
    colors: ["Black", "White", "Blue"]
  },
  {
    id: 3,
    name: "Designer Sunglasses",
    price: 13299,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop",
    rating: 4.3,
    reviews: 89,
    description: "Stylish designer sunglasses with UV protection and polarized lenses.",
    features: ["UV400 Protection", "Polarized lenses", "Lightweight frame", "Includes case"],
    inStock: true,
    colors: ["Black", "Tortoise", "Gold"]
  },
  {
    id: 4,
    name: "Leather Backpack",
    price: 15799,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    rating: 4.6,
    reviews: 143,
    description: "Premium leather backpack with laptop compartment and multiple pockets.",
    features: ["Genuine leather", "Laptop compartment", "Water resistant", "Adjustable straps"],
    inStock: true,
    colors: ["Brown", "Black", "Tan"]
  },
  {
    id: 5,
    name: "Running Shoes Elite",
    price: 10799,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
    rating: 4.7,
    reviews: 312,
    description: "High-performance running shoes with advanced cushioning and support.",
    features: ["Breathable mesh", "Advanced cushioning", "Lightweight design", "Durable outsole"],
    inStock: true,
    colors: ["Black", "White", "Blue", "Red"]
  },
  {
    id: 6,
    name: "Yoga Mat Pro",
    price: 4149,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
    rating: 4.4,
    reviews: 167,
    description: "Non-slip yoga mat with extra cushioning for comfort during practice.",
    features: ["Non-slip surface", "Extra thick padding", "Eco-friendly material", "Includes strap"],
    inStock: true,
    colors: ["Purple", "Blue", "Pink", "Black"]
  },
  {
    id: 7,
    name: "Coffee Maker Deluxe",
    price: 20799,
    category: "Home",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop",
    rating: 4.5,
    reviews: 201,
    description: "Programmable coffee maker with built-in grinder and thermal carafe.",
    features: ["Built-in grinder", "Programmable timer", "Thermal carafe", "Auto shut-off"],
    inStock: true,
    colors: ["Stainless Steel", "Black"]
  },
  {
    id: 8,
    name: "Air Purifier Smart",
    price: 16629,
    category: "Home",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&h=500&fit=crop",
    rating: 4.6,
    reviews: 178,
    description: "Smart air purifier with HEPA filter and air quality monitoring.",
    features: ["HEPA filtration", "Smart app control", "Air quality sensor", "Quiet operation"],
    inStock: true,
    colors: ["White", "Black"]
  },
  {
    id: 9,
    name: "Desk Lamp LED",
    price: 6649,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop",
    rating: 4.2,
    reviews: 94,
    description: "Adjustable LED desk lamp with multiple brightness levels and color temperatures.",
    features: ["Adjustable arm", "Touch control", "Eye-caring LED", "USB charging port"],
    inStock: true,
    colors: ["White", "Black", "Silver"]
  },
  {
    id: 10,
    name: "Portable Charger",
    price: 4989,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop",
    rating: 4.7,
    reviews: 423,
    description: "High-capacity portable charger with fast charging support.",
    features: ["20000mAh capacity", "Fast charging", "Multiple ports", "LED indicator"],
    inStock: true,
    colors: ["Black", "White", "Blue"]
  },
  {
    id: 11,
    name: "Wireless Mouse",
    price: 3329,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
    rating: 4.4,
    reviews: 267,
    description: "Ergonomic wireless mouse with precision tracking and long battery life.",
    features: ["Ergonomic design", "Precision sensor", "Long battery life", "Silent clicks"],
    inStock: true,
    colors: ["Black", "White", "Gray"]
  },
  {
    id: 12,
    name: "Canvas Tote Bag",
    price: 2909,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&h=500&fit=crop",
    rating: 4.3,
    reviews: 112,
    description: "Stylish canvas tote bag perfect for shopping or everyday use.",
    features: ["Durable canvas", "Spacious interior", "Inner pockets", "Comfortable handles"],
    inStock: true,
    colors: ["Natural", "Black", "Navy"]
  }
];

export const categories = [
  { 
    id: 1, 
    name: "Electronics", 
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    count: 5 
  },
  { 
    id: 2, 
    name: "Fashion", 
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    count: 3 
  },
  { 
    id: 3, 
    name: "Sports", 
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    count: 2 
  },
  { 
    id: 4, 
    name: "Home", 
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    count: 3 
  }
];
