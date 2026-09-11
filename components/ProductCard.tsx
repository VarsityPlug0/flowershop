"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store";
import type { Product } from "@/lib/products";
import { Heart } from "lucide-react";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex text-yellow-400 text-[13px] leading-none">
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = i <= Math.floor(rating) || (i - 0.5 <= rating && rating % 1 !== 0);
        return (
          <span key={i} className={filled ? "text-yellow-400" : "text-stone-200"}>
            ★
          </span>
        );
      })}
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div className="group bg-white overflow-hidden hover:shadow-lg transition-shadow duration-200">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-stone-50">
        <Link href={`/shop/${product.slug}`} className="block w-full h-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 50vw, 20vw"
          />
        </Link>

        {/* Heart icon */}
        <button
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow hover:text-rose-500 transition-colors text-stone-400"
          onClick={(e) => e.stopPropagation()}
          aria-label="Add to wishlist"
        >
          <Heart size={14} />
        </button>

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-semibold px-2 py-0.5 uppercase tracking-wide">
            {product.badge}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="px-1 pt-3 pb-3">
        <Link href={`/shop/${product.slug}`}>
          <h3 className="text-[13px] font-semibold text-stone-800 hover:text-rose-500 transition-colors line-clamp-1 leading-snug">
            {product.name}
          </h3>
        </Link>
        <p className="text-[13px] text-stone-600 mt-0.5">
          From R{product.price}
        </p>
        {product.rating !== undefined && (
          <div className="flex items-center gap-1.5 mt-1.5">
            <Stars rating={product.rating} />
            {product.reviews !== undefined && (
              <span className="text-[11px] text-stone-400">({product.reviews})</span>
            )}
          </div>
        )}
        <button
          onClick={() => addItem(product)}
          className="mt-3 w-full bg-rose-50 hover:bg-rose-500 text-rose-500 hover:text-white text-[11px] font-semibold py-2 transition-colors border border-rose-200 hover:border-rose-500"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
