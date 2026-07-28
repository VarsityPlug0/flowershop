import fs from "fs";
import path from "path";
import type { Product } from "./products";

const productsPath = path.join(process.cwd(), "data", "products.json");
const settingsPath = path.join(process.cwd(), "data", "settings.json");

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

export function getProducts(): Product[] {
  const raw = fs.readFileSync(productsPath, "utf-8");
  return JSON.parse(raw);
}

export function saveProducts(products: Product[]): void {
  fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));
}

export function getSettings(): SiteSettings {
  const raw = fs.readFileSync(settingsPath, "utf-8");
  return JSON.parse(raw);
}

export function saveSettings(settings: SiteSettings): void {
  fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2));
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}
