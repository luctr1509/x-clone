import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        port: "",
      },
      {
        protocol: "http",
        hostname: "img.clerk.com",
        port: "",
      },
    ],
  },
};

export default nextConfig;