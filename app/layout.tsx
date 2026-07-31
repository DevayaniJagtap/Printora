import type { Metadata } from "next";
import "./globals.css";
import React from "react";

export const metadata: Metadata = {
  title: "Printora | Custom Print Hub",
  description:
    "Premium custom printing for stationery, apparel, signage and gifting. Fast delivery, low minimums.",
  icons: {
    icon: "/logo/printora-icon.png",
    shortcut: "/logo/printora-icon.png",
    apple: "/logo/printora-icon.png",
  },
};

/**
 * Shared root — only <html>/<body>. Printora's customer chrome (header,
 * footer, providers) lives in app/(customer)/layout.tsx and the admin
 * dashboard chrome lives in app/admin/(protected)/layout.tsx, so neither
 * section leaks into the other.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="min-h-screen bg-white text-[#0F172A] antialiased overflow-x-hidden"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
