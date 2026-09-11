import { createClient } from "@/lib/supabase-server";
import { slugify } from "@/lib/data";
import { NextRequest } from "next/server";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();
  if (error || !data)
    return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(data);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { name, price, description, category, image, badge } = body;

  if (!name?.trim() || !price || !description?.trim() || !category || !image?.trim()) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("products")
    .update({
      name: name.trim(),
      slug: slugify(name),
      price: parseFloat(price),
      description: description.trim(),
      category,
      image: image.trim(),
      badge: badge || "",
    })
    .eq("id", id)
    .select()
    .single();

  if (error || !data)
    return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(data);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ success: true });
}
