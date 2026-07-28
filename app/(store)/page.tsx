import Link from "next/link";
import Image from "next/image";
import { getProducts, getSettings } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default function Home() {
  const products = getProducts();
  const s = getSettings();
  const featured = products.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-rose-50">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <p className="text-rose-500 font-medium text-sm mb-3 uppercase tracking-widest">{s.heroTag}</p>
            <h1 className="text-4xl md:text-6xl font-bold text-stone-900 leading-tight mb-6 whitespace-pre-line">
              {s.heroTitle}
            </h1>
            <p className="text-stone-500 text-lg mb-8 max-w-md mx-auto md:mx-0">{s.heroSubtitle}</p>
            <div className="flex gap-4 justify-center md:justify-start">
              <Link href="/shop" className="bg-rose-500 hover:bg-rose-600 text-white px-7 py-3 rounded-full font-medium transition-colors">
                {s.heroPrimaryBtn}
              </Link>
              <Link href="/shop" className="border border-stone-300 hover:border-rose-400 text-stone-700 px-7 py-3 rounded-full font-medium transition-colors">
                {s.heroSecondaryBtn}
              </Link>
            </div>
          </div>
          <div className="flex-1 relative w-full max-w-sm mx-auto aspect-square rounded-3xl overflow-hidden shadow-xl">
            <Image src={s.heroImage} alt="Hero flower" fill className="object-cover" priority />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-12 border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: "🌸", title: "Fresh Guaranteed", desc: "Every flower is sourced fresh daily" },
            { icon: "🚚", title: "Same-Day Delivery", desc: "Order by noon for same-day delivery" },
            { icon: "💐", title: "Hand-Arranged", desc: "Crafted by expert florists with care" },
          ].map((f) => (
            <div key={f.title} className="flex flex-col items-center gap-2">
              <span className="text-3xl">{f.icon}</span>
              <h3 className="font-semibold text-stone-800">{f.title}</h3>
              <p className="text-sm text-stone-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-stone-900">Featured Flowers</h2>
          <Link href="/shop" className="text-rose-500 hover:text-rose-600 text-sm font-medium">View all →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Banner */}
      <section className="bg-rose-500 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-3">{s.bannerTitle}</h2>
        <p className="text-rose-100 mb-6 text-lg">{s.bannerSubtitle}</p>
        <Link href="/shop" className="inline-block bg-white text-rose-500 hover:bg-rose-50 px-8 py-3 rounded-full font-semibold transition-colors">
          {s.bannerBtn}
        </Link>
      </section>
    </>
  );
}
