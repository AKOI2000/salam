import cloudinary from "./cloudinary";
import { startOfMonth, endOfMonth, format } from "date-fns";

const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST;
const PROJECT_ID = process.env.POSTHOG_PROJECT_ID;
const API_KEY = process.env.POSTHOG_PERSONAL_API_KEY;

const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100MB

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

const ALLOWED_VIDEO_MIME_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

const CLOUDINARY_FOLDER_PREFIX = "Salam_Project/";

export function validateCloudinaryAsset(asset) {
  if (!asset) return null;
  if (typeof asset !== "object") {
    throw new Error("Invalid media asset.");
  }

  const { url, publicId, resourceType } = asset;
  if (typeof url !== "string" || typeof publicId !== "string") {
    throw new Error("Invalid media asset.");
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error("Invalid media URL.");
  }

  if (parsedUrl.protocol !== "https:" || parsedUrl.hostname !== "res.cloudinary.com") {
    throw new Error("Media URL must be hosted on Cloudinary.");
  }

  if (
    !publicId.startsWith(CLOUDINARY_FOLDER_PREFIX) ||
    publicId.includes("..")
  ) {
    throw new Error("Invalid media identifier.");
  }

  const normalizedType = resourceType === "video" ? "video" : "image";
  return {
    url,
    publicId,
    resourceType: normalizedType,
  };
}

export function isSafeLinkUrl(url) {
  if (typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/")) return !trimmed.startsWith("//");
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:"
    );
  } catch {
    return false;
  }
}

export async function uploadToCloudinary(file) {
  const isImage = ALLOWED_IMAGE_MIME_TYPES.has(file.type);
  const isVideo = ALLOWED_VIDEO_MIME_TYPES.has(file.type);

  if (!isImage && !isVideo) {
    throw new Error("Unsupported file type. Please upload a valid image or video.");
  }

  const maxSize = isVideo ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE;

  if (file.size > maxSize) {
    const limitMb = maxSize / (1024 * 1024);
    throw new Error(
      `File is too large (${(file.size / (1024 * 1024)).toFixed(1)}MB). Maximum allowed is ${limitMb}MB.`
    );
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: "Salam_Project",
          resource_type: isVideo ? "video" : "image",
        },
        (error, result) => {
          if (error || !result) {
            reject(new Error(translateCloudinaryError(error)));
            return;
          }
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            resourceType: result.resource_type,
          });
        }
      )
      .end(buffer);
  });
}

function translateCloudinaryError(error) {
  if (!error) return "Upload failed for an unknown reason. Please try again.";

  if (error.http_code === 400 && /too large|exceeds/i.test(error.message ?? "")) {
    return "File is too large for upload. Please use a smaller image or video.";
  }

  if (error.message?.includes("ECONNRESET") || error.message?.includes("ETIMEDOUT")) {
    return "The upload was interrupted, likely due to a network issue. Please check your connection and try again.";
  }

  if (error.http_code === 401 || error.http_code === 403) {
    return "Upload was rejected — there may be a configuration issue. Please contact support.";
  }

  if (error.http_code === 420 || error.http_code === 429) {
    return "Too many uploads at once. Please wait a moment and try again.";
  }

  return error.message || "Upload failed. Please try again.";
}

export function getPublicIdFromUrl(url) {
  const afterUpload = url.split("/upload/")[1];
  const withoutVersion = afterUpload.replace(/v\d+\//, "");
  const publicId = withoutVersion.replace(/\.[^.]+$/, "");
  return publicId;
}

export async function deleteFromCloudinary(publicId, resourceType) {
  if (!publicId || typeof publicId !== "string") return null;
  return cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType === "video" ? "video" : "image",
  });
}

export const calcChange = (current, previous) => {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
};

// ─────────────────────────────────────────────
// HELPER: run a HogQL query
// ─────────────────────────────────────────────
export async function fetchHogQL(sql) {
  const res = await fetch(`${POSTHOG_HOST}/api/projects/${PROJECT_ID}/query/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({ query: { kind: "HogQLQuery", query: sql } }),
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`HogQL error ${res.status}: ${err}`);
  }

  const data = await res.json();
  const cols = data.columns ?? [];
  return (data.results ?? []).map((row) =>
    Object.fromEntries(cols.map((col, i) => [col, row[i]]))
  );
}

// ─────────────────────────────────────────────
// HELPER: date range
// ─────────────────────────────────────────────
export function getMonthRange(date) {
  return {
    from: format(startOfMonth(date), "yyyy-MM-dd"),
    to: format(endOfMonth(date), "yyyy-MM-dd"),
  };
}

export function groupByMonth(items) {
  return items.reduce((acc, item) => {
    const key = format(new Date(item?.createdAt), "yyyy-MM");

    acc[key] = (acc[key] || 0) + 1;

    return acc;
  }, {});
}
