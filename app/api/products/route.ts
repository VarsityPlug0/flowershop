import { getProducts, saveProducts, slugify } from "@/lib/data";
import { NextRequest } from "next/server";

export async function GET() {
  return Response.json(getProducts());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const products = getProducts();

  const newProduct = {
    id: Date.now().toString(),
    name: body.name,
    slug: slugify(body.name),
    price: parseFloat(body.price),
    description: body.description,
    category: body.category,
    image: body.image,
    badge: body.badge || "",
  };

  products.push(newProduct);
  saveProducts(products);
  return Response.json(newProduct, { status: 201 });
}
