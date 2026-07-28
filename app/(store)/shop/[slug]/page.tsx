import { getProducts } from "@/lib/data";
import { notFound } from "next/navigation";
import ProductDetail from "./ProductDetail";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProducts().find((p) => p.slug === slug);
  if (!product) notFound();

  return <ProductDetail product={product} />;
}
