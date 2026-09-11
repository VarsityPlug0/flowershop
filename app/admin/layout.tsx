import Link from "next/link";
import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-stone-50 flex">
      <aside className="w-56 bg-white border-r border-stone-200 flex flex-col fixed h-full z-40">
        <div className="p-5 border-b border-stone-100">
          <p className="text-xs text-stone-400 uppercase tracking-widest mb-0.5">
            Admin
          </p>
          <Link href="/" className="text-lg font-semibold text-rose-600">
            Bloom & Co
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1 text-sm">
          <AdminLink href="/admin" label="Dashboard" icon="▦" />
          <AdminLink href="/admin/products" label="Products" icon="🌸" />
          <AdminLink href="/admin/settings" label="Site Settings" icon="⚙" />
        </nav>
        <div className="p-4 border-t border-stone-100 space-y-2">
          <Link
            href="/"
            className="block text-xs text-stone-400 hover:text-rose-500 transition-colors"
          >
            ← View Store
          </Link>
          <form action="/api/auth/logout" method="POST">
            <button
              type="submit"
              className="text-xs text-stone-400 hover:text-red-500 transition-colors"
            >
              Sign Out
            </button>
          </form>
        </div>
      </aside>
      <div className="ml-56 flex-1 flex flex-col">{children}</div>
    </div>
  );
}

function AdminLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-stone-600 hover:bg-rose-50 hover:text-rose-600 transition-colors"
    >
      <span>{icon}</span>
      {label}
    </Link>
  );
}
