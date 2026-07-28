"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { ShoppingBag } from "lucide-react";

export default function Navbar() {
  const count = useCartStore((s) => s.count());

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-stone-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight text-rose-600">
          Bloom & Co
        </Link>
        <nav className="hidden md:flex gap-6 text-sm text-stone-600">
          <Link href="/" className="hover:text-rose-500 transition-colors">Home</Link>
          <Link href="/shop" className="hover:text-rose-500 transition-colors">Shop</Link>
        </nav>
        <Link href="/cart" className="relative p-2 hover:text-rose-500 transition-colors">
          <ShoppingBag size={22} />
          {count > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
