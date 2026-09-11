import Link from "next/link";
import Image from "next/image";
import { getProducts } from "@/lib/data";
import { Plus } from "lucide-react";
import DeleteButton from "./DeleteButton";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Products</h1>
          <p className="text-stone-400 text-sm">{products.length} flowers in store</p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <Plus size={16} /> Add Flower
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 border-b border-stone-100">
            <tr>
              <th className="text-left px-5 py-3 text-stone-500 font-medium">Product</th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Category</th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Price</th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Badge</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-50">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-stone-50 transition-colors">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
                      <Image src={p.image} alt={p.name} fill className="object-cover" sizes="40px" />
                    </div>
                    <div>
                      <p className="font-medium text-stone-900">{p.name}</p>
                      <p className="text-xs text-stone-400">{p.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-stone-600">{p.category}</td>
                <td className="px-4 py-3 text-stone-900 font-medium">${p.price.toFixed(2)}</td>
                <td className="px-4 py-3">
                  {p.badge ? (
                    <span className="bg-rose-100 text-rose-600 text-xs px-2 py-0.5 rounded-full font-medium">{p.badge}</span>
                  ) : (
                    <span className="text-stone-300">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2 justify-end">
                    <Link
                      href={`/admin/products/${p.id}/edit`}
                      className="p-1.5 text-stone-400 hover:text-rose-500 hover:bg-rose-50 rounded transition-colors"
                      title="Edit"
                    >
                      ✏
                    </Link>
                    <DeleteButton id={p.id} name={p.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <p className="text-center text-stone-400 py-12">No products yet.</p>
        )}
      </div>
    </div>
  );
}
