// Image URLs for next/image on a static export.
// On Netlify, photos are resized and converted (AVIF/WebP) by Netlify's Image CDN at /.netlify/images.
// In `next dev`, or with NEXT_PUBLIC_IMAGE_CDN=off (local preview of the exported site), the original file is served.
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_IMAGE_CDN === "off") return `${src}?w=${width}`;
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&q=${quality ?? 75}`;
}
