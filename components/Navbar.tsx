"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { Search, User, ShoppingBag } from "lucide-react";

export default function Navbar() {
  const count = useCartStore((s) => s.count());

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-center shrink-0 gap-0.5">
          <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
            <path
              d="M16 1C16 1 11 5.5 11 10C11 12.8 13 14.5 16 15C19 14.5 21 12.8 21 10C21 5.5 16 1 16 1Z"
              fill="#f43f5e"
              opacity="0.9"
            />
            <path
              d="M8 6C4.5 6 2 9.5 2 12.5C3.5 14.2 7 14.8 9.5 13C11.2 11.5 11 8.5 9.5 6.5C9 6.2 8.5 6 8 6Z"
              fill="#f43f5e"
              opacity="0.7"
            />
            <path
              d="M24 6C27.5 6 30 9.5 30 12.5C28.5 14.2 25 14.8 22.5 13C20.8 11.5 21 8.5 22.5 6.5C23 6.2 23.5 6 24 6Z"
              fill="#f43f5e"
              opacity="0.7"
            />
            <path
              d="M4.5 12C2 15.5 3 20 6.5 21.5C9 20.5 10.5 17.5 9.5 14.5C8.5 12.8 6 12 4.5 12Z"
              fill="#f43f5e"
              opacity="0.5"
            />
            <path
              d="M27.5 12C30 15.5 29 20 25.5 21.5C23 20.5 21.5 17.5 22.5 14.5C23.5 12.8 26 12 27.5 12Z"
              fill="#f43f5e"
              opacity="0.5"
            />
            <ellipse cx="16" cy="13" rx="3" ry="3" fill="#f43f5e" />
          </svg>
          <span className="font-bold text-[15px] tracking-tight text-stone-900 leading-none">
            Bloom &amp; Blossom
          </span>
          <span className="text-[8px] tracking-[0.22em] text-stone-400 uppercase">
            Flowers With Love
          </span>
        </Link>

        {/* Nav Links */}
        <nav className="hidden lg:flex items-center gap-5 text-[13px] text-stone-600 font-medium flex-1 justify-center">
          <Link href="/" className="text-rose-500 border-b-2 border-rose-500 pb-0.5 leading-none">
            Home
          </Link>
          <span className="flex items-center gap-0.5 cursor-pointer hover:text-rose-500 transition-colors">
            <Link href="/shop">Shop</Link>
            <span className="text-[9px] mt-0.5">▾</span>
          </span>
          <Link href="/shop" className="hover:text-rose-500 transition-colors whitespace-nowrap">
            Build Your Bouquet
          </Link>
          <span className="flex items-center gap-0.5 cursor-pointer hover:text-rose-500 transition-colors">
            <span className="whitespace-nowrap">Occasions</span>
            <span className="text-[9px] mt-0.5">▾</span>
          </span>
          <Link href="/shop" className="hover:text-rose-500 transition-colors whitespace-nowrap">
            About Us
          </Link>
          <Link href="/shop" className="hover:text-rose-500 transition-colors whitespace-nowrap">
            Track Order
          </Link>
          <Link href="/shop" className="hover:text-rose-500 transition-colors">
            Contact
          </Link>
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-2 shrink-0">
          <button className="p-2 hover:text-rose-500 transition-colors text-stone-500">
            <Search size={19} />
          </button>
          <button className="p-2 hover:text-rose-500 transition-colors text-stone-500">
            <User size={19} />
          </button>
          <Link
            href="/cart"
            className="relative p-2 hover:text-rose-500 transition-colors text-stone-500"
          >
            <ShoppingBag size={19} />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] min-w-[17px] h-[17px] rounded-full flex items-center justify-center font-semibold leading-none px-0.5">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
