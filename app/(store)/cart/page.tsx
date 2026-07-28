"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { Minus, Plus, Trash2 } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <p className="text-5xl mb-6">🌸</p>
        <h1 className="text-2xl font-bold text-stone-900 mb-3">Your cart is empty</h1>
        <p className="text-stone-500 mb-8">Looks like you haven't added any flowers yet.</p>
        <Link href="/shop" className="inline-block bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full font-medium transition-colors">
          Browse Flowers
        </Link>
      </div>
    );
  }

  const subtotal = total();
  const shipping = subtotal >= 60 ? 0 : 9.99;
  const orderTotal = subtotal + shipping;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-stone-900 mb-8">Your Cart</h1>
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 bg-white rounded-xl p-4 shadow-sm border border-stone-100">
              <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-stone-100">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="96px" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-stone-400 mb-0.5">{item.category}</p>
                <h3 className="font-medium text-stone-900 truncate">{item.name}</h3>
                <p className="text-rose-500 font-semibold mt-1">${item.price.toFixed(2)}</p>
                <div className="flex items-center gap-3 mt-3">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 rounded-full border border-stone-200 flex items-center justify-center hover:border-rose-400 transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-full border border-stone-200 flex items-center justify-center hover:border-rose-400 transition-colors">
                    <Plus size={14} />
                  </button>
                  <button onClick={() => removeItem(item.id)} className="ml-auto text-stone-300 hover:text-red-400 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 h-fit">
          <h2 className="font-semibold text-stone-900 mb-4 text-lg">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-stone-600"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-stone-600">
              <span>Delivery</span>
              <span className={shipping === 0 ? "text-green-500 font-medium" : ""}>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            {shipping > 0 && <p className="text-xs text-stone-400">Add ${(60 - subtotal).toFixed(2)} more for free delivery</p>}
            <div className="border-t border-stone-100 pt-3 flex justify-between font-semibold text-stone-900 text-base">
              <span>Total</span><span>${orderTotal.toFixed(2)}</span>
            </div>
          </div>
          <Link href="/checkout" className="block w-full mt-6 bg-rose-500 hover:bg-rose-600 text-white text-center py-3.5 rounded-full font-semibold transition-colors">
            Proceed to Checkout
          </Link>
          <Link href="/shop" className="block w-full mt-3 text-center text-sm text-stone-400 hover:text-stone-600 transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
