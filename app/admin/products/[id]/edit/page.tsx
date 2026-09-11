import Link from "next/link";
import { getProducts } from "@/lib/data";
import { notFound } from "next/navigation";
import ProductForm from "../../ProductForm";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link href="/admin/products" className="text-sm text-stone-400 hover:text-rose-500 transition-colors">
          ← Back to products
        </Link>
        <h1 className="text-2xl font-bold text-stone-900 mt-2">Edit: {product.name}</h1>
      </div>
      <ProductForm mode="edit" productId={id} initial={product} />
    </div>
  );
}
