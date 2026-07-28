import { getSettings, saveSettings } from "@/lib/data";
import { NextRequest } from "next/server";

export async function GET() {
  return Response.json(getSettings());
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const current = getSettings();
  const updated = {
    ...current,
    ...body,
    freeDeliveryThreshold: parseFloat(body.freeDeliveryThreshold ?? current.freeDeliveryThreshold),
    deliveryFee: parseFloat(body.deliveryFee ?? current.deliveryFee),
  };
  saveSettings(updated);
  return Response.json(updated);
}
