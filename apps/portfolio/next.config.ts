import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // UI-pakken publiseres som TypeScript-kildekode og må transpileres av Next
  transpilePackages: ["@workspace/ui"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
}

export default nextConfig
