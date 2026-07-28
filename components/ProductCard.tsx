"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-stone-100">
      <Link href={`/shop/${product.slug}`} className="block relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-medium px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
      </Link>
      <div className="p-4">
        <p className="text-xs text-stone-400 mb-1">{product.category}</p>
        <Link href={`/shop/${product.slug}`}>
          <h3 className="font-medium text-stone-800 hover:text-rose-500 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-3">
          <span className="font-semibold text-stone-900">${product.price.toFixed(2)}</span>
          <button
            onClick={() => addItem(product)}
            className="bg-rose-500 hover:bg-rose-600 text-white text-sm px-3 py-1.5 rounded-lg transition-colors"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
