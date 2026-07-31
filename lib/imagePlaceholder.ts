/* ─────────────────────────────────────────────────────────────
   Printora – Shimmer placeholder for next/image
   next/image can only auto-generate a blurDataURL for statically
   imported local files. Every product image on the homepage is a
   dynamic/remote URL (MongoDB imageUrl, Pexels, Cloudinary), so we
   supply a tiny hand-built shimmer SVG as the blurDataURL instead —
   works identically regardless of the real image's source.
   ───────────────────────────────────────────────────────────── */

function shimmerSvg(w: number, h: number): string {
  return `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g">
      <stop stop-color="#eef2f6" offset="20%" />
      <stop stop-color="#e2e8f0" offset="50%" />
      <stop stop-color="#eef2f6" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="#eef2f6" />
  <rect width="${w}" height="${h}" fill="url(#g)" />
</svg>`;
}

function toBase64(str: string): string {
  if (typeof Buffer !== 'undefined') return Buffer.from(str, 'utf-8').toString('base64');
  return btoa(str);
}

/** A universal shimmer blurDataURL, usable as next/image's placeholder for any src. */
export function shimmerBlurDataURL(w = 32, h = 32): string {
  return `data:image/svg+xml;base64,${toBase64(shimmerSvg(w, h))}`;
}
