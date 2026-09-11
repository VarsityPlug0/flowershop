import Link from "next/link";
import { getProducts, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);

  const totalValue = products.reduce((s, p) => s + p.price, 0);
  const categories = new Set(products.map((p) => p.category)).size;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-stone-900 mb-1">Dashboard</h1>
      <p className="text-stone-400 text-sm mb-8">Overview of {settings.storeName}</p>

      <div className="grid grid-cols-3 gap-5 mb-10">
        <StatCard label="Total Products" value={products.length} />
        <StatCard label="Categories" value={categories} />
        <StatCard label="Avg. Price" value={`$${products.length ? (totalValue / products.length).toFixed(2) : "0.00"}`} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-stone-900">Recent Products</h2>
            <Link href="/admin/products" className="text-xs text-rose-500 hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {products.slice(-5).reverse().map((p) => (
              <div key={p.id} className="flex items-center justify-between text-sm">
                <span className="text-stone-700 truncate mr-2">{p.name}</span>
                <span className="text-stone-400 flex-shrink-0">${p.price.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-6">
          <h2 className="font-semibold text-stone-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link href="/admin/products/new" className="flex items-center gap-3 p-3 rounded-lg border border-stone-100 hover:border-rose-200 hover:bg-rose-50 transition-colors text-sm text-stone-700">
              <span className="text-lg">🌸</span>
              <span>Add new flower</span>
            </Link>
            <Link href="/admin/settings" className="flex items-center gap-3 p-3 rounded-lg border border-stone-100 hover:border-rose-200 hover:bg-rose-50 transition-colors text-sm text-stone-700">
              <span className="text-lg">⚙</span>
              <span>Edit site settings</span>
            </Link>
            <Link href="/" target="_blank" className="flex items-center gap-3 p-3 rounded-lg border border-stone-100 hover:border-rose-200 hover:bg-rose-50 transition-colors text-sm text-stone-700">
              <span className="text-lg">🔗</span>
              <span>Preview store</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-6">
      <p className="text-sm text-stone-400 mb-1">{label}</p>
      <p className="text-3xl font-bold text-stone-900">{value}</p>
    </div>
  );
}
