export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: string[];
  colors: string[];
  sizes: number[];
  stock: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  rating: number;
  reviews: number;
  description: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "AERO X-1 'NEON'",
    price: 240,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    ],
    colors: ["#000000", "#39FF14"],
    sizes: [7, 8, 9, 10, 11, 12],
    stock: 4,
    isNew: true,
    rating: 4.9,
    reviews: 128,
    description: "The future of streetwear. Featuring adaptive cushioning and a sleek, aerodynamic silhouette with neon accents."
  },
  {
    id: "2",
    name: "NIGHTFALL V2",
    price: 180,
    originalPrice: 220,
    category: "Unisex",
    images: [
      "https://images.unsplash.com/photo-1552346154-21d32810baa3?w=800&q=80",
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800&q=80",
    ],
    colors: ["#1A1A1A", "#4A4A4A"],
    sizes: [6, 7, 8, 9, 10, 11],
    stock: 12,
    isBestSeller: true,
    rating: 4.8,
    reviews: 342,
    description: "Stealth mode engaged. The Nightfall V2 brings premium suede and reflective details for the ultimate urban explorer."
  },
  {
    id: "3",
    name: "ECLIPSE RUNNER",
    price: 160,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80",
    ],
    colors: ["#FFFFFF", "#E0E0E0"],
    sizes: [5, 6, 7, 8, 9],
    stock: 0,
    rating: 4.7,
    reviews: 89,
    description: "Lightweight, breathable, and designed for motion. The Eclipse Runner is your daily driver for both gym and street."
  },
  {
    id: "4",
    name: "QUANTUM HIGH",
    price: 290,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80",
    ],
    colors: ["#0000FF", "#FFFFFF"],
    sizes: [8, 9, 10, 11, 12, 13],
    stock: 2,
    isNew: true,
    rating: 5.0,
    reviews: 45,
    description: "High-top perfection. Premium leather meets futuristic design lines in our most exclusive drop this season."
  },
  {
    id: "5",
    name: "VELOCITY 'CRIMSON'",
    price: 210,
    category: "Unisex",
    images: [
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&q=80",
      "https://images.unsplash.com/photo-1584735174965-48c48d7edce7?w=800&q=80",
    ],
    colors: ["#FF0000", "#000000"],
    sizes: [6, 7, 8, 9, 10, 11, 12],
    stock: 8,
    isBestSeller: true,
    rating: 4.6,
    reviews: 210,
    description: "Make a statement. The Velocity in Crimson Red features our signature impact-absorbing sole and breathable mesh upper."
  },
  {
    id: "6",
    name: "LUNA LOW",
    price: 140,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80",
      "https://images.unsplash.com/photo-1534653299134-96a171b61581?w=800&q=80",
    ],
    colors: ["#F5F5DC", "#D2B48C"],
    sizes: [5, 6, 7, 8, 9, 10],
    stock: 15,
    rating: 4.5,
    reviews: 156,
    description: "Minimalist design, maximum comfort. The Luna Low is the essential everyday sneaker crafted from sustainable materials."
  }
];
