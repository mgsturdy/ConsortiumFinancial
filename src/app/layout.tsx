import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Studio 1299 — Consortium Financial",
  description: "Brand and web development proposal for Consortium Financial",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="font-[family-name:var(--font-dm-sans)] bg-[#F5F0EA] text-[#1C1917] antialiased">
        {children}
      </body>
    </html>
  );
}
