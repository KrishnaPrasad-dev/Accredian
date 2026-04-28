import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;

// Force SWC for dev, Turbopack for production
if (process.env.NODE_ENV !== "production") {
  delete (nextConfig as any).turbopack;
}
