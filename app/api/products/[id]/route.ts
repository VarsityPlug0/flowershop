import { getProducts, saveProducts, slugify } from "@/lib/data";
import { NextRequest } from "next/server";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProducts().find((p) => p.id === id);
  if (!product) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(product);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const products = getProducts();
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return Response.json({ error: "Not found" }, { status: 404 });

  products[idx] = {
    ...products[idx],
    name: body.name,
    slug: slugify(body.name),
    price: parseFloat(body.price),
    description: body.description,
    category: body.category,
    image: body.image,
    badge: body.badge || "",
  };

  saveProducts(products);
  return Response.json(products[idx]);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const products = getProducts();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  saveProducts(filtered);
  return Response.json({ success: true });
}
