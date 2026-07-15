import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { ReducedMotionProvider } from "@/components/animation/ReducedMotionProvider";
import { SmoothScroll } from "@/components/animation/SmoothScroll";
import { Cursor } from "@/components/animation/Cursor";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MOSS & MORTAR — Biophilic Interiors & Urban Gardens",
  description:
    "We turn forgotten spaces into living environments. Rooftop gardens, balcony gardens, vertical green walls and botanical interiors in Dhaka.",
  openGraph: {
    title: "MOSS & MORTAR",
    description: "We turn forgotten spaces into living environments.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${inter.variable}`}>
        <ReducedMotionProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <Cursor />
        </ReducedMotionProvider>
      </body>
    </html>
  );
}
