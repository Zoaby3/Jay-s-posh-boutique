import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jay's Posh Boutique — Nairobi fashion boutique",
  description: "Discover the collection at Jay's Posh Boutique in Nairobi. Visit us for a personal welcome and a thoughtful selection of fashion.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
