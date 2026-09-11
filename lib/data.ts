import { createClient } from "./supabase-server";
import type { Product } from "./products";

export type SiteSettings = {
  heroTag: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryBtn: string;
  heroSecondaryBtn: string;
  heroImage: string;
  bannerTitle: string;
  bannerSubtitle: string;
  bannerBtn: string;
  freeDeliveryThreshold: number;
  deliveryFee: number;
  storeName: string;
  storeTagline: string;
};

const DEFAULT_SETTINGS: SiteSettings = {
  heroTag: "Fresh & Beautiful",
  heroTitle: "Flowers that\nspeak from\nthe heart",
  heroSubtitle:
    "Hand-crafted bouquets and arrangements delivered fresh to your door, for every occasion.",
  heroPrimaryBtn: "Shop Now",
  heroSecondaryBtn: "View All",
  heroImage:
    "https://images.unsplash.com/photo-1487530811015-780c1d06c5ef?w=700&q=80",
  bannerTitle: "Send flowers today",
  bannerSubtitle: "Free delivery on orders over $60",
  bannerBtn: "Shop the Collection",
  freeDeliveryThreshold: 60,
  deliveryFee: 9.99,
  storeName: "Bloom & Co",
  storeTagline: "Fresh Flowers Delivered",
};

export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return data as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .single();
  return (data as Product) ?? null;
}

export async function getSettings(): Promise<SiteSettings> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("settings")
    .select("data")
    .eq("id", 1)
    .single();
  if (!data?.data) return DEFAULT_SETTINGS;
  return data.data as SiteSettings;
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}
