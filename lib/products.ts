export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  category: string;
  image: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Red Rose Bouquet",
    slug: "red-rose-bouquet",
    price: 49.99,
    description: "A classic bouquet of 12 fresh red roses, perfect for romance and special occasions. Hand-tied with premium ribbon.",
    category: "Roses",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&q=80",
    badge: "Bestseller",
  },
  {
    id: "2",
    name: "Sunflower Delight",
    slug: "sunflower-delight",
    price: 34.99,
    description: "Bright and cheerful sunflowers to light up any room. A stunning arrangement of 10 fresh sunflowers.",
    category: "Sunflowers",
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&q=80",
  },
  {
    id: "3",
    name: "White Lily Elegance",
    slug: "white-lily-elegance",
    price: 44.99,
    description: "Graceful white lilies symbolizing purity and elegance. Ideal for weddings, condolences, or simply to impress.",
    category: "Lilies",
    image: "https://images.unsplash.com/photo-1490750967868-88df5691cc57?w=600&q=80",
    badge: "Popular",
  },
  {
    id: "4",
    name: "Spring Mix",
    slug: "spring-mix",
    price: 39.99,
    description: "A vibrant seasonal mix of tulips, daisies, and wildflowers. A burst of spring color in every stem.",
    category: "Mixed",
    image: "https://images.unsplash.com/photo-1487530811015-780c1d06c5ef?w=600&q=80",
  },
  {
    id: "5",
    name: "Pink Peony Bliss",
    slug: "pink-peony-bliss",
    price: 59.99,
    description: "Lush, fragrant pink peonies that make any space feel luxurious. Limited seasonal availability.",
    category: "Peonies",
    image: "https://images.unsplash.com/photo-1510662145379-13537db782dc?w=600&q=80",
    badge: "Limited",
  },
  {
    id: "6",
    name: "Purple Lavender Bundle",
    slug: "purple-lavender-bundle",
    price: 24.99,
    description: "Dried lavender bundles with a calming scent. Perfect for home decor, gifts, or aromatherapy.",
    category: "Dried",
    image: "https://images.unsplash.com/photo-1455793547670-dcd7e56b4073?w=600&q=80",
  },
  {
    id: "7",
    name: "Tropical Paradise",
    slug: "tropical-paradise",
    price: 64.99,
    description: "Exotic birds of paradise, heliconias, and tropical foliage. A bold statement arrangement.",
    category: "Tropical",
    image: "https://images.unsplash.com/photo-1470509037663-253d2d33576e?w=600&q=80",
  },
  {
    id: "8",
    name: "Wedding White Bouquet",
    slug: "wedding-white-bouquet",
    price: 89.99,
    description: "An elegant all-white bridal bouquet featuring roses, stephanotis, and baby's breath.",
    category: "Roses",
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&q=80",
    badge: "Premium",
  },
];

export const categories = ["All", "Roses", "Sunflowers", "Lilies", "Mixed", "Peonies", "Dried", "Tropical"];
