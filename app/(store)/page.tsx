import Link from "next/link";
import Image from "next/image";
import { getProducts } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

const occasions = [
  {
    name: "Roses",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=200&q=80",
  },
  {
    name: "Birthday",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=200&q=80",
  },
  {
    name: "Anniversary",
    image: "https://images.unsplash.com/photo-1534278931827-8a259344abe7?w=200&q=80",
  },
  {
    name: "Love & Romance",
    image: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=200&q=80",
  },
  {
    name: "Sympathy",
    image: "https://images.unsplash.com/photo-1606041011872-596597976b25?w=200&q=80",
  },
  {
    name: "Wedding",
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=200&q=80",
  },
  {
    name: "Graduation",
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=200&q=80",
  },
  {
    name: "All Flowers",
    image: "https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d?w=200&q=80",
  },
];

const instagramPhotos = [
  "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=300&q=80",
  "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=300&q=80",
  "https://images.unsplash.com/photo-1510662145379-13537db782dc?w=300&q=80",
  "https://images.unsplash.com/photo-1606041011872-596597976b25?w=300&q=80",
  "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=300&q=80",
];

export default async function Home() {
  const products = await getProducts();
  const featured = products.slice(0, 5);

  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-[#f9f0eb] overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-stretch min-h-[520px]">
          {/* Left text */}
          <div className="flex-1 flex flex-col justify-center px-10 py-16 pr-8">
            <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-5 flex items-center gap-2">
              FRESH FLOWERS, BEAUTIFUL MOMENTS{" "}
              <span className="text-rose-400 text-base">♡</span>
            </p>
            <h1 className="text-[48px] leading-[1.1] font-bold text-stone-900 mb-1">
              Flowers That Speak From
            </h1>
            <div
              className="text-[54px] leading-[1.15] text-rose-500 mb-5"
              style={{ fontFamily: "var(--font-dancing), cursive", fontStyle: "italic" }}
            >
              The Heart{" "}
              <span className="text-[44px]">♡</span>
            </div>
            <p className="text-stone-500 text-[15px] leading-relaxed mb-8 max-w-sm">
              Stunning bouquets for every occasion.
              <br />
              Handcrafted with love. Delivered with care.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <Link
                href="/shop"
                className="bg-rose-500 hover:bg-rose-600 text-white px-7 py-3.5 text-[13px] font-bold tracking-[0.12em] flex items-center gap-2 transition-colors"
              >
                SHOP NOW &rarr;
              </Link>
              <button className="border-2 border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white px-6 py-3 text-[13px] font-bold tracking-[0.08em] flex items-center gap-2 transition-colors">
                ORDER ON WHATSAPP &#9742;
              </button>
            </div>
          </div>

          {/* Right image — fills entire right half */}
          <div className="flex-1 relative hidden md:block">
            <Image
              src="https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=900&q=80"
              alt="Beautiful flower bouquet"
              fill
              className="object-cover object-center"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── Features Strip ── */}
      <section className="bg-white border-b border-stone-100 py-8">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-rose-400">
                  <path d="M1 3h4l2.68 10.39a2 2 0 0 0 1.94 1.61h8.72a2 2 0 0 0 1.94-1.51L23 6H6" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                </svg>
              ),
              title: "SAME-DAY DELIVERY",
              desc: "Order before 2PM",
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-rose-400">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
              title: "FRESH & PREMIUM FLOWERS",
              desc: "Handpicked daily",
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-rose-400">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" strokeLinecap="round" />
                  <line x1="1" y1="10" x2="23" y2="10" strokeLinecap="round" />
                </svg>
              ),
              title: "SAFE & SECURE PAYMENTS",
              desc: "Pay with confidence",
            },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border-2 border-rose-100 bg-rose-50 flex items-center justify-center shrink-0">
                {f.icon}
              </div>
              <div>
                <div className="text-[11px] font-bold tracking-wider text-stone-700">
                  {f.title}
                </div>
                <div className="text-[12px] text-stone-400 mt-0.5">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Shop by Occasion ── */}
      <section className="py-16 bg-white">
        <div className="text-center mb-10">
          <p className="text-[11px] uppercase tracking-[0.18em] text-rose-500 mb-2 flex items-center justify-center gap-2">
            SHOP BY OCCASION <span className="text-base">♡</span>
          </p>
          <h2 className="text-[32px] font-bold text-stone-900">
            Find The Perfect Flowers
          </h2>
        </div>
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-4 md:grid-cols-8 gap-4">
          {occasions.map((occ) => (
            <Link
              key={occ.name}
              href="/shop"
              className="flex flex-col items-center gap-2.5 group"
            >
              <div className="w-[84px] h-[84px] rounded-full overflow-hidden border-2 border-stone-100 group-hover:border-rose-300 transition-colors shrink-0">
                <Image
                  src={occ.image}
                  alt={occ.name}
                  width={84}
                  height={84}
                  className="object-cover w-full h-full"
                />
              </div>
              <span className="text-[11px] text-stone-700 font-medium text-center leading-tight">
                {occ.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Bouquets ── */}
      <section className="py-16 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-rose-500 mb-1 flex items-center gap-2">
                FEATURED BOUQUETS <span className="text-base">♡</span>
              </p>
              <h2 className="text-[32px] font-bold text-stone-900">
                Our Most Loved Bouquets
              </h2>
            </div>
            <Link
              href="/shop"
              className="border border-stone-300 hover:border-rose-400 hover:text-rose-500 text-stone-700 text-[11px] font-bold tracking-[0.15em] px-5 py-2.5 transition-colors"
            >
              VIEW ALL
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom Features ── */}
      <section className="py-14 bg-white border-t border-stone-100">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7 text-rose-400">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
              title: "HANDCRAFTED",
              desc: "Every bouquet is crafted with love by our florists",
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7 text-rose-400">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              ),
              title: "LOCAL DELIVERY",
              desc: "Delivering happiness across Johannesburg and surrounding areas",
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7 text-rose-400">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeLinecap="round" />
                  <line x1="16" y1="2" x2="16" y2="6" strokeLinecap="round" />
                  <line x1="8" y1="2" x2="8" y2="6" strokeLinecap="round" />
                  <line x1="3" y1="10" x2="21" y2="10" strokeLinecap="round" />
                </svg>
              ),
              title: "SCHEDULE YOUR ORDER",
              desc: "Pick your preferred date and time at checkout",
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7 text-rose-400">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
              title: "WE CARE",
              desc: "We're here to make your experience extra special",
            },
          ].map((f) => (
            <div key={f.title} className="flex flex-col items-center text-center gap-3">
              <div className="w-14 h-14 rounded-full border-2 border-rose-100 bg-rose-50 flex items-center justify-center">
                {f.icon}
              </div>
              <div>
                <div className="text-[11px] font-bold tracking-[0.12em] text-stone-800 mb-1">
                  {f.title}
                </div>
                <div className="text-[12px] text-stone-400 leading-snug">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Instagram Section ── */}
      <section className="py-16 bg-white border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start gap-10">
          {/* Left info */}
          <div className="shrink-0 md:w-56">
            <div className="flex items-center gap-2 mb-3">
              <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#ig-grad)" />
                <defs>
                  <linearGradient id="ig-grad" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#f09433" />
                    <stop offset="0.25" stopColor="#e6683c" />
                    <stop offset="0.5" stopColor="#dc2743" />
                    <stop offset="0.75" stopColor="#cc2366" />
                    <stop offset="1" stopColor="#bc1888" />
                  </linearGradient>
                </defs>
                <circle cx="12" cy="12" r="4.5" stroke="white" strokeWidth="1.8" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="white" />
              </svg>
              <p className="text-[10px] uppercase tracking-[0.15em] text-stone-400 font-semibold">
                FOLLOW US ON INSTAGRAM
              </p>
            </div>
            <h3 className="text-[18px] font-bold text-stone-900 mb-1">
              @bloomandblossom.flowers
            </h3>
            <p className="text-[12px] text-stone-400 mb-5 leading-snug">
              Daily blooms, real moments, happy customers.
            </p>
            <button className="bg-rose-500 hover:bg-rose-600 text-white text-[11px] font-bold tracking-[0.15em] px-6 py-2.5 transition-colors">
              FOLLOW US
            </button>
          </div>

          {/* Photo grid */}
          <div className="flex-1 grid grid-cols-5 gap-2">
            {instagramPhotos.map((src, i) => (
              <div key={i} className="aspect-square relative overflow-hidden">
                <Image
                  src={src}
                  alt={`Instagram post ${i + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                  sizes="20vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
