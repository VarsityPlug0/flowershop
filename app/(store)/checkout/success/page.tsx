import Link from "next/link";
import Stripe from "stripe";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  let customerName = "";
  if (session_id) {
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
      const session = await stripe.checkout.sessions.retrieve(session_id);
      customerName = (session.metadata?.customerName ?? "").split(" ")[0];
    } catch {}
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <div className="text-6xl mb-6">🌸</div>
      <h1 className="text-3xl font-bold text-stone-900 mb-3">
        Order Confirmed{customerName ? `, ${customerName}` : ""}!
      </h1>
      <p className="text-stone-500 text-lg mb-8">
        Thank you for your order. Your flowers will be delivered fresh to your
        door.
      </p>
      <Link
        href="/shop"
        className="inline-block bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full font-semibold transition-colors"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
