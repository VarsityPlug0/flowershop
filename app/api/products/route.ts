import { createClient } from "@/lib/supabase-server";
import { slugify } from "@/lib/data";
import { NextRequest } from "next/server";

export async function GET() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data);
}

export async function POST(req: NextRequest) {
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
    .insert({
      name: name.trim(),
      slug: slugify(name),
      price: parseFloat(price),
      description: description.trim(),
      category,
      image: image.trim(),
      badge: badge || "",
    })
    .select()
    .single();

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data, { status: 201 });
}
