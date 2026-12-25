// Zero-reupload Cloudinary CDN optimization helpers for videos, instant Frame-0 posters, and images

const CLOUDINARY_HOST = "res.cloudinary.com";

function isCloudinaryUrl(url) {
  return typeof url === "string" && url.includes(CLOUDINARY_HOST);
}

/**
 * Inserts Cloudinary transformation flags immediately after `/video/upload/` or `/image/upload/`
 * without duplicating transforms if already present.
 */
function injectCloudinaryTransform(url, resourceType, transform) {
  if (!isCloudinaryUrl(url)) return url;
  const marker = `/${resourceType}/upload/`;
  const idx = url.indexOf(marker);
  if (idx === -1) return url;

  const prefix = url.slice(0, idx + marker.length);
  const rest = url.slice(idx + marker.length);

  // Skip if caller URL already carries an explicit f_auto or q_auto transform segment
  const firstSegment = rest.split("/")[0] || "";
  if (
    firstSegment.includes("f_auto") ||
    firstSegment.includes("q_auto") ||
    firstSegment.includes("so_0")
  ) {
    return url;
  }

  return `${prefix}${transform}/${rest}`;
}

/**
 * Optimizes a Cloudinary video URL on-the-fly:
 * - "capsule": crisp muted hero portal (720px max, good quality, stripped audio)
 * - "preview": sharp looping muted cards/curtains (1600px max, good quality, stripped audio)
 * - "showcase": master-grade full case-study player with audio (1920px max, best quality, modern codec)
 */
export function getOptimizedCloudinaryVideo(url, { tier = "preview" } = {}) {
  if (!isCloudinaryUrl(url)) return url;

  const transforms = {
    capsule: "f_auto:video,q_auto:good,vc_auto,ac_none,w_720,c_limit",
    preview: "f_auto:video,q_auto:good,vc_auto,ac_none,w_1600,c_limit",
    showcase: "f_auto:video,q_auto:best,vc_auto,w_1920,c_limit",
  };

  const t = transforms[tier] || transforms.preview;
  return injectCloudinaryTransform(url, "video", t);
}

/**
 * Derives an instant, lightweight Frame-0 still image (.jpg with f_auto WebP/AVIF)
 * from any Cloudinary video URL so players never flash a blank black box before buffering.
 */
export function getCloudinaryVideoPoster(url, { width = 960 } = {}) {
  if (!isCloudinaryUrl(url)) return undefined;
  if (!url.includes("/video/upload/")) return undefined;

  const transformed = injectCloudinaryTransform(
    url,
    "video",
    `so_0,f_auto,q_auto:good,w_${width},c_limit`
  );

  // Swap video file extension (.mp4/.mov/.webm) for .jpg so Cloudinary serves an image frame
  return transformed.replace(/\.(mp4|mov|webm|mkv)(\?.*)?$/i, ".jpg$2");
}

/**
 * Optimizes a Cloudinary image URL directly from Cloudinary's CDN (f_auto WebP/AVIF + responsive width),
 * ideal when using `unoptimized` on next/image to avoid local proxy overhead.
 */
export function getOptimizedCloudinaryImage(url, { width = 1440 } = {}) {
  if (!isCloudinaryUrl(url)) return url;
  if (!url.includes("/image/upload/")) return url;

  return injectCloudinaryTransform(
    url,
    "image",
    `f_auto,q_auto:good,w_${width},c_limit`
  );
}
