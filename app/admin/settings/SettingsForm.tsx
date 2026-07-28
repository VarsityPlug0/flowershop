"use client";

import { useState } from "react";
import type { SiteSettings } from "@/lib/data";

export default function SettingsForm({ initial }: { initial: SiteSettings }) {
  const [settings, setSettings] = useState<SiteSettings>(initial);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const set = (k: keyof SiteSettings) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const val = e.target.type === "number" ? parseFloat(e.target.value) : e.target.value;
      setSettings((s) => ({ ...s, [k]: val }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <Section title="Store Identity">
        <Row label="Store Name"><Input value={settings.storeName} onChange={set("storeName")} placeholder="Bloom & Co" /></Row>
        <Row label="Tagline"><Input value={settings.storeTagline} onChange={set("storeTagline")} /></Row>
      </Section>

      <Section title="Hero Section">
        <Row label="Tag Line"><Input value={settings.heroTag} onChange={set("heroTag")} /></Row>
        <Row label="Headline">
          <textarea value={settings.heroTitle} onChange={set("heroTitle")} rows={3}
            className={inputClass + " resize-none"} placeholder={"Flowers that\nspeak from\nthe heart"} />
        </Row>
        <Row label="Subtitle"><Input value={settings.heroSubtitle} onChange={set("heroSubtitle")} /></Row>
        <Row label="Primary Button"><Input value={settings.heroPrimaryBtn} onChange={set("heroPrimaryBtn")} /></Row>
        <Row label="Secondary Button"><Input value={settings.heroSecondaryBtn} onChange={set("heroSecondaryBtn")} /></Row>
        <Row label="Hero Image URL"><Input value={settings.heroImage} onChange={set("heroImage")} type="url" /></Row>
      </Section>

      <Section title="Promo Banner">
        <Row label="Banner Title"><Input value={settings.bannerTitle} onChange={set("bannerTitle")} /></Row>
        <Row label="Banner Subtitle"><Input value={settings.bannerSubtitle} onChange={set("bannerSubtitle")} /></Row>
        <Row label="Banner Button"><Input value={settings.bannerBtn} onChange={set("bannerBtn")} /></Row>
      </Section>

      <Section title="Delivery">
        <Row label="Free Delivery Threshold ($)"><Input value={settings.freeDeliveryThreshold} onChange={set("freeDeliveryThreshold")} type="number" min={0} step={1} /></Row>
        <Row label="Delivery Fee ($)"><Input value={settings.deliveryFee} onChange={set("deliveryFee")} type="number" min={0} step={0.01} /></Row>
      </Section>

      <div className="flex items-center gap-4 pt-2">
        <button type="submit" disabled={saving}
          className="bg-rose-500 hover:bg-rose-600 disabled:bg-rose-300 text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-colors">
          {saving ? "Saving..." : "Save Settings"}
        </button>
        {saved && <span className="text-green-500 text-sm font-medium">Saved!</span>}
      </div>
    </form>
  );
}

const inputClass = "w-full border border-stone-200 rounded-lg px-3 py-2.5 text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent bg-white";

function Input({ value, onChange, placeholder, type = "text", min, step }: {
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string; type?: string; min?: number; step?: number;
}) {
  return <input type={type} value={value} onChange={onChange} placeholder={placeholder} min={min} step={step} className={inputClass} />;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-6 space-y-4">
      <h2 className="font-semibold text-stone-900 text-base border-b border-stone-100 pb-3 -mt-1">{title}</h2>
      {children}
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-stone-500 mb-1.5">{label}</label>
      {children}
    </div>
  );
}
