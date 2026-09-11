import { createClient } from "@/lib/supabase-server";
import { NextRequest } from "next/server";

export async function GET() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("settings")
    .select("data")
    .eq("id", 1)
    .single();
  return Response.json(data?.data ?? {});
}

export async function PUT(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const updated = {
    ...body,
    freeDeliveryThreshold: parseFloat(body.freeDeliveryThreshold ?? 60),
    deliveryFee: parseFloat(body.deliveryFee ?? 9.99),
  };

  const { data, error } = await supabase
    .from("settings")
    .update({ data: updated })
    .eq("id", 1)
    .select("data")
    .single();

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data?.data);
}
