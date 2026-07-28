"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCartStore } from "@/lib/store";
import type { Product } from "@/lib/products";
import { ShoppingBag, Check } from "lucide-react";

export default function ProductDetail({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <Link href="/shop" className="text-sm text-stone-400 hover:text-rose-500 transition-colors mb-8 inline-block">
        ← Back to shop
      </Link>
      <div className="grid md:grid-cols-2 gap-10 mt-4">
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          {product.badge && (
            <span className="absolute top-4 left-4 bg-rose-500 text-white text-sm font-medium px-3 py-1 rounded-full">
              {product.badge}
            </span>
          )}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-rose-500 text-sm font-medium uppercase tracking-widest mb-2">{product.category}</p>
          <h1 className="text-3xl font-bold text-stone-900 mb-4">{product.name}</h1>
          <p className="text-stone-500 text-base leading-relaxed mb-8">{product.description}</p>
          <span className="text-3xl font-bold text-stone-900 mb-8 block">${product.price.toFixed(2)}</span>
          <button
            onClick={handleAdd}
            className={`flex items-center justify-center gap-2 w-full py-4 rounded-full font-semibold text-base transition-all ${
              added ? "bg-green-500 text-white" : "bg-rose-500 hover:bg-rose-600 text-white"
            }`}
          >
            {added ? <><Check size={20} /> Added to Cart</> : <><ShoppingBag size={20} /> Add to Cart</>}
          </button>
          <div className="mt-8 space-y-3 text-sm text-stone-500">
            <div className="flex items-center gap-2"><span className="text-green-500">✓</span> Same-day delivery available</div>
            <div className="flex items-center gap-2"><span className="text-green-500">✓</span> Freshness guaranteed</div>
            <div className="flex items-center gap-2"><span className="text-green-500">✓</span> Hand-crafted by expert florists</div>
          </div>
        </div>
      </div>
    </div>
  );
}
