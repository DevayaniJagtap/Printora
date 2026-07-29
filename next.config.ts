import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'cms.cloudinary.vpsvc.com',
      },
    ],
  },
  experimental: {
    serverActions: {
      // Safety net only — actions/upload.ts is the real fix (images are
      // uploaded separately and never embedded in other Server Action
      // payloads), but this gives the upload action itself headroom for
      // larger source images during development.
      bodySizeLimit: '10mb',
    },
  },
};

export default nextConfig;
