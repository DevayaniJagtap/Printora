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
      {
        // Google account profile photos, shown in the header once a user
        // signs in with "Continue with Google".
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
    // Serve AVIF where supported (smaller than WebP), falling back to WebP,
    // then the original format — cuts the bytes the homepage's product
    // images ship without any visible quality loss.
    formats: ['image/avif', 'image/webp'],
    // Product/catalog imagery rarely changes; caching optimized variants
    // for a week (vs. the 4-hour default) means repeat homepage visits
    // reuse the already-optimized file instead of re-deriving it.
    minimumCacheTTL: 604800,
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
