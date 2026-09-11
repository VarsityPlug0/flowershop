export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  category: string;
  image: string;
  badge?: string;
  rating?: number;
  reviews?: number;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Blush Rose Bouquet",
    slug: "blush-rose-bouquet",
    price: 250,
    description: "A stunning bouquet of blush pink roses, perfect for romance and special occasions. Hand-tied with premium satin ribbon.",
    category: "Roses",
    image: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=600&q=80",
    badge: "Bestseller",
    rating: 4.5,
    reviews: 128,
  },
  {
    id: "2",
    name: "Classic Red Roses",
    slug: "classic-red-roses",
    price: 280,
    description: "Timeless red roses in elegant wrapping — the ultimate expression of love and passion.",
    category: "Roses",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&q=80",
    badge: "",
    rating: 4.5,
    reviews: 96,
  },
  {
    id: "3",
    name: "Dreamy Mixed Bouquet",
    slug: "dreamy-mixed-bouquet",
    price: 320,
    description: "A dreamy blend of seasonal blooms in soft pinks, whites, and creams. Handcrafted for every occasion.",
    category: "Mixed",
    image: "https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d?w=600&q=80",
    badge: "",
    rating: 4.5,
    reviews: 87,
  },
  {
    id: "4",
    name: "Sunny Sunflowers",
    slug: "sunny-sunflowers",
    price: 240,
    description: "Bright and cheerful sunflowers to light up any room. A stunning arrangement of 10 fresh sunflowers.",
    category: "Sunflowers",
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&q=80",
    badge: "",
    rating: 4.5,
    reviews: 63,
  },
  {
    id: "5",
    name: "Pure White Elegance",
    slug: "pure-white-elegance",
    price: 260,
    description: "Graceful white lilies symbolizing purity and elegance. Ideal for weddings, condolences, or simply to impress.",
    category: "Lilies",
    image: "https://images.unsplash.com/photo-1606041011872-596597976b25?w=600&q=80",
    badge: "",
    rating: 4.5,
    reviews: 52,
  },
  {
    id: "6",
    name: "Pink Peony Bliss",
    slug: "pink-peony-bliss",
    price: 360,
    description: "Lush, fragrant pink peonies that make any space feel luxurious. Limited seasonal availability.",
    category: "Peonies",
    image: "https://images.unsplash.com/photo-1510662145379-13537db782dc?w=600&q=80",
    badge: "Limited",
    rating: 4,
    reviews: 41,
  },
  {
    id: "7",
    name: "Lavender Dreams",
    slug: "lavender-dreams",
    price: 180,
    description: "Dried lavender bundles with a calming scent. Perfect for home decor, gifts, or aromatherapy.",
    category: "Dried",
    image: "https://images.unsplash.com/photo-1550159930-40066082a4fc?w=600&q=80",
    badge: "",
    rating: 4,
    reviews: 35,
  },
  {
    id: "8",
    name: "Tropical Paradise",
    slug: "tropical-paradise",
    price: 380,
    description: "Exotic birds of paradise, heliconias, and tropical foliage. A bold statement arrangement.",
    category: "Tropical",
    image: "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=600&q=80",
    badge: "",
    rating: 4.5,
    reviews: 29,
  },
];

export const categories = ["All", "Roses", "Sunflowers", "Lilies", "Mixed", "Peonies", "Dried", "Tropical"];
