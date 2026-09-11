"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { Product } from "@/lib/products";

const CATEGORIES = ["Roses", "Sunflowers", "Lilies", "Mixed", "Peonies", "Dried", "Tropical", "Other"];
const BADGES = ["", "Bestseller", "Popular", "Limited", "Premium", "New", "Sale"];

type Props = {
  initial?: Partial<Product>;
  mode: "create" | "edit";
  productId?: string;
};

export default function ProductForm({ initial = {}, mode, productId }: Props) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    name: initial.name ?? "",
    price: initial.price?.toString() ?? "",
    description: initial.description ?? "",
    category: initial.category ?? CATEGORIES[0],
    image: initial.image ?? "",
    badge: initial.badge ?? "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data.url) setForm((f) => ({ ...f, image: data.url }));
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const url = mode === "create" ? "/api/products" : `/api/products/${productId}`;
    const method = mode === "create" ? "POST" : "PUT";
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    router.push("/admin/products");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-6 space-y-5">

        <Field label="Flower Name" required>
          <input
            type="text"
            value={form.name}
            onChange={set("name")}
            placeholder="e.g. Red Rose Bouquet"
            required
            className={input}
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Price ($)" required>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={set("price")}
              placeholder="49.99"
              required
              className={input}
            />
          </Field>
          <Field label="Category">
            <select value={form.category} onChange={set("category")} className={input}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
        </div>

        <Field label="Description" required>
          <textarea
            value={form.description}
            onChange={set("description") as React.ChangeEventHandler<HTMLTextAreaElement>}
            placeholder="Describe this flower arrangement..."
            rows={3}
            required
            className={`${input} resize-none`}
          />
        </Field>

        <Field label="Image" required>
          <div className="space-y-2">
            <div className="flex gap-2">
              <input
                type="text"
                value={form.image}
                onChange={set("image")}
                placeholder="https://images.unsplash.com/... or upload below"
                required
                className={input}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="shrink-0 border border-stone-200 text-stone-600 hover:border-rose-300 hover:text-rose-500 px-4 py-2.5 rounded-lg text-sm transition-colors disabled:opacity-50"
              >
                {uploading ? "Uploading..." : "Upload"}
              </button>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        </Field>

        {form.image && (
          <div className="relative w-32 h-32 rounded-lg overflow-hidden bg-stone-100">
            <Image src={form.image} alt="Preview" fill className="object-cover" sizes="128px" />
          </div>
        )}

        <Field label="Badge (optional)">
          <select value={form.badge} onChange={set("badge")} className={input}>
            {BADGES.map((b) => <option key={b} value={b}>{b || "None"}</option>)}
          </select>
        </Field>
      </div>

      <div className="flex gap-3 mt-5">
        <button
          type="submit"
          disabled={saving}
          className="bg-rose-500 hover:bg-rose-600 disabled:bg-rose-300 text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-colors"
        >
          {saving ? "Saving..." : mode === "create" ? "Add Flower" : "Save Changes"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="border border-stone-200 text-stone-600 hover:border-stone-300 px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

const input = "w-full border border-stone-200 rounded-lg px-3 py-2.5 text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent bg-white";

function Field({ label, children, required }: { label: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-medium text-stone-600 mb-1.5">
        {label}{required && <span className="text-rose-400 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}
