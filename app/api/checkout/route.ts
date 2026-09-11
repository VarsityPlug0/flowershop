import { createClient } from "@/lib/supabase-server";
import Stripe from "stripe";
import { NextRequest } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  const { items, customer } = await req.json();

  if (!items?.length || !customer?.name?.trim() || !customer?.email?.trim()) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Always fetch prices from DB — never trust client-sent prices
  const supabase = await createClient();
  const ids = items.map((i: { id: string }) => i.id);

  const { data: products, error } = await supabase
    .from("products")
    .select("id, name, price, image")
    .in("id", ids);

  if (error || !products?.length) {
    return Response.json({ error: "Products not found" }, { status: 400 });
  }

  // Fetch delivery settings from DB
  const { data: settingsRow } = await supabase
    .from("settings")
    .select("data")
    .eq("id", 1)
    .single();

  const settings = settingsRow?.data as {
    freeDeliveryThreshold: number;
    deliveryFee: number;
  } | null;
  const threshold = settings?.freeDeliveryThreshold ?? 60;
  const deliveryFee = settings?.deliveryFee ?? 9.99;

  // Build verified line items
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  let subtotal = 0;

  for (const item of items as { id: string; quantity: number }[]) {
    const product = products.find((p) => p.id === item.id);
    if (!product) {
      return Response.json(
        { error: `Product ${item.id} not found` },
        { status: 400 }
      );
    }
    subtotal += product.price * item.quantity;
    lineItems.push({
      price_data: {
        currency: "usd",
        product_data: {
          name: product.name,
          images: product.image ? [product.image] : [],
        },
        unit_amount: Math.round(product.price * 100),
      },
      quantity: item.quantity,
    });
  }

  const shipping = subtotal >= threshold ? 0 : deliveryFee;
  if (shipping > 0) {
    lineItems.push({
      price_data: {
        currency: "usd",
        product_data: { name: "Delivery" },
        unit_amount: Math.round(shipping * 100),
      },
      quantity: 1,
    });
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: lineItems,
    mode: "payment",
    customer_email: customer.email.trim(),
    metadata: {
      customerName: customer.name.trim(),
      customerAddress: customer.address ?? "",
      customerCity: customer.city ?? "",
      customerPostcode: customer.postcode ?? "",
    },
    success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/checkout`,
  });

  return Response.json({ url: session.url });
}
