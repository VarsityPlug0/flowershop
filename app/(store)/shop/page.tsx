import { getProducts } from "@/lib/data";
import ShopClient from "./ShopClient";

export const dynamic = "force-dynamic";

export default function ShopPage() {
  const products = getProducts();
  return <ShopClient products={products} />;
}
