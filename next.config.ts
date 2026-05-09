import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /* Unsplash の画像を Next.js Image コンポーネントで使用するための設定 */
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
