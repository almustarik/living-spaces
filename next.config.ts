import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder art is generated locally as SVG until final photography
    // is dropped in (see README-images.md). SVGs served through next/image
    // need this flag; the CSP keeps them inert.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
