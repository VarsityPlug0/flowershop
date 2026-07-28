import Link from "next/link";
import ProductForm from "../ProductForm";

export default function NewProductPage() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <Link href="/admin/products" className="text-sm text-stone-400 hover:text-rose-500 transition-colors">
          ← Back to products
        </Link>
        <h1 className="text-2xl font-bold text-stone-900 mt-2">Add Flower</h1>
      </div>
      <ProductForm mode="create" />
    </div>
  );
}
