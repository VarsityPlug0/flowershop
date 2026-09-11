import type { Metadata } from "next";
import { Dancing_Script } from "next/font/google";
import "./globals.css";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bloom & Blossom — Flowers With Love",
  description: "Stunning bouquets for every occasion. Handcrafted with love. Delivered with care.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full antialiased ${dancingScript.variable}`}>
      <body className="min-h-screen bg-white">
        {children}
      </body>
    </html>
  );
}
