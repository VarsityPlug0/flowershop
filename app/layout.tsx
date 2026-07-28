import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bloom & Co — Fresh Flowers Delivered",
  description: "Premium fresh flowers delivered to your door.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-screen bg-[#fffbf7]">
        {children}
      </body>
    </html>
  );
}
