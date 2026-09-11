import Navbar from "@/components/Navbar";
import type { ReactNode } from "react";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <div className="bg-pink-50 border-b border-pink-100 py-2.5 text-center text-[13px] text-pink-700">
        <span className="mr-1">⏱</span>
        Same-day delivery available in{" "}
        <strong className="underline underline-offset-2">Johannesburg</strong>{" "}
        | Order before 2PM
      </div>

      <Navbar />
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 text-sm py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-3 text-sm tracking-wide">Bloom & Blossom</h4>
              <p className="text-xs leading-relaxed text-stone-400">
                Handcrafted bouquets for every occasion. Fresh flowers, delivered with love across Johannesburg.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3 text-sm tracking-wide">Shop</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="/shop" className="hover:text-rose-400 transition-colors">All Flowers</a></li>
                <li><a href="/shop" className="hover:text-rose-400 transition-colors">Roses</a></li>
                <li><a href="/shop" className="hover:text-rose-400 transition-colors">Bouquets</a></li>
                <li><a href="/shop" className="hover:text-rose-400 transition-colors">Occasions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3 text-sm tracking-wide">Help</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:text-rose-400 transition-colors">Track Order</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors">Delivery Info</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3 text-sm tracking-wide">Contact</h4>
              <p className="text-xs leading-relaxed text-stone-400">
                Johannesburg, South Africa<br />
                WhatsApp: +27 XX XXX XXXX<br />
                hello@bloomandblossom.co.za
              </p>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-6 text-center text-xs text-stone-600">
            © {new Date().getFullYear()} Bloom & Blossom. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
