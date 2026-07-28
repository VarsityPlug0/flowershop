import Navbar from "@/components/Navbar";
import type { ReactNode } from "react";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="bg-stone-900 text-stone-400 text-sm text-center py-6">
        © {new Date().getFullYear()} Bloom & Co. All rights reserved.
      </footer>
    </div>
  );
}
