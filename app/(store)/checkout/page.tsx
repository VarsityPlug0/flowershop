"use client";

import { useState } from "react";
import { useCartStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCartStore();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", postcode: "", card: "", expiry: "", cvc: "" });

  const subtotal = total();
  const shipping = subtotal >= 60 ? 0 : 9.99;
  const orderTotal = subtotal + shipping;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    clearCart();
    router.push("/checkout/success");
  };

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-stone-900 mb-4">Nothing to checkout</h1>
        <Link href="/shop" className="text-rose-500 hover:underline">Browse our flowers</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-stone-900 mb-8">Checkout</h1>
      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white rounded-xl p-6 border border-stone-100 shadow-sm">
            <h2 className="font-semibold text-stone-900 mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Full Name" name="name" value={form.name} onChange={handleChange} placeholder="Jane Smith" required />
              <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="jane@example.com" required />
            </div>
          </section>
          <section className="bg-white rounded-xl p-6 border border-stone-100 shadow-sm">
            <h2 className="font-semibold text-stone-900 mb-4">Delivery Address</h2>
            <div className="space-y-4">
              <Field label="Street Address" name="address" value={form.address} onChange={handleChange} placeholder="123 Rose Lane" required />
              <div className="grid grid-cols-2 gap-4">
                <Field label="City" name="city" value={form.city} onChange={handleChange} placeholder="London" required />
                <Field label="Postcode" name="postcode" value={form.postcode} onChange={handleChange} placeholder="SW1A 1AA" required />
              </div>
            </div>
          </section>
          <section className="bg-white rounded-xl p-6 border border-stone-100 shadow-sm">
            <h2 className="font-semibold text-stone-900 mb-1">Payment</h2>
            <p className="text-xs text-stone-400 mb-4">This is a demo — no real charges are made.</p>
            <div className="space-y-4">
              <Field label="Card Number" name="card" value={form.card} onChange={handleChange} placeholder="4242 4242 4242 4242" required />
              <div className="grid grid-cols-2 gap-4">
                <Field label="Expiry" name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" required />
                <Field label="CVC" name="cvc" value={form.cvc} onChange={handleChange} placeholder="123" required />
              </div>
            </div>
          </section>
        </div>
        <div className="bg-white rounded-xl p-6 border border-stone-100 shadow-sm h-fit">
          <h2 className="font-semibold text-stone-900 mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm text-stone-600">
                <span className="truncate mr-2">{item.name} ×{item.quantity}</span>
                <span className="flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-stone-100 pt-3 space-y-2 text-sm">
            <div className="flex justify-between text-stone-500"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-stone-500">
              <span>Delivery</span>
              <span>{shipping === 0 ? <span className="text-green-500">Free</span> : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between font-semibold text-stone-900 text-base pt-2 border-t border-stone-100">
              <span>Total</span><span>${orderTotal.toFixed(2)}</span>
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full mt-6 bg-rose-500 hover:bg-rose-600 disabled:bg-rose-300 text-white py-3.5 rounded-full font-semibold transition-colors">
            {loading ? "Processing..." : `Pay $${orderTotal.toFixed(2)}`}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, name, value, onChange, placeholder, type = "text", required }: {
  label: string; name: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string; type?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm text-stone-600 mb-1.5 font-medium">{label}</label>
      <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder} required={required}
        className="w-full border border-stone-200 rounded-lg px-3 py-2.5 text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent" />
    </div>
  );
}
