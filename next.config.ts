import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
    qualities: [75, 100],
  },
  experimental: {
    // @ts-ignore
    turbo: {
      fs: {
        allow: ['.'],
      },
    },
  },
};

export default nextConfig;
