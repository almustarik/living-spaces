import type { Metadata } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { ReducedMotionProvider } from "@/components/animation/ReducedMotionProvider";
import { SmoothScroll } from "@/components/animation/SmoothScroll";
import { Cursor } from "@/components/animation/Cursor";
import "./globals.css";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "MOSS & MORTAR — Garden Design Services in Dhaka",
  description:
    "Rooftop gardening, balcony gardening and interior plant design services in Dhaka—from site assessment and planting plans to sourcing, installation and care.",
  keywords: [
    "rooftop garden",
    "balcony garden",
    "biophilic interior",
    "indoor plant design",
    "garden design service Dhaka",
    "balcony gardening service",
    "interior gardening service",
    "Dhaka landscape design",
    "urban gardening",
  ],
  openGraph: {
    title: "MOSS & MORTAR",
    description: "Rooftop, balcony and interior gardening services across Dhaka.",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1536,
        height: 864,
        alt: "Moss & Mortar — Empty spaces are waiting to breathe.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MOSS & MORTAR",
    description: "Rooftop, balcony and interior gardening services across Dhaka.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${instrument.variable} ${manrope.variable}`}>
        <ReducedMotionProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <Cursor />
        </ReducedMotionProvider>
      </body>
    </html>
  );
}
