import { getSettings } from "@/lib/data";
import SettingsForm from "./SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-stone-900 mb-1">Site Settings</h1>
      <p className="text-stone-400 text-sm mb-8">Control the content shown across your store.</p>
      <SettingsForm initial={settings} />
    </div>
  );
}
