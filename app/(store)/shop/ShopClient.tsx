"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

const ALL = "All";

export default function ShopClient({ products }: { products: Product[] }) {
  const [activeCategory, setActiveCategory] = useState(ALL);

  const categories = [ALL, ...Array.from(new Set(products.map((p) => p.category)))];
  const filtered = activeCategory === ALL ? products : products.filter((p) => p.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Our Collection</h1>
      <p className="text-stone-500 mb-8">Fresh flowers for every occasion, delivered to your door.</p>

      <div className="flex gap-2 flex-wrap mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
              activeCategory === cat
                ? "bg-rose-500 border-rose-500 text-white"
                : "border-stone-200 text-stone-600 hover:border-rose-300 hover:text-rose-500"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-stone-400 py-20">No products in this category.</p>
      )}
    </div>
  );
}
