const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB (Cloudinary free plan image limit)
const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100MB (Cloudinary free plan video limit)

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

const ALLOWED_VIDEO_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

export async function uploadToCloudinaryClient(file, expectedType = "any") {
  if (!file) {
    throw new Error("No file selected.");
  }

  const isImage = ALLOWED_IMAGE_TYPES.has(file.type);
  const isVideo = ALLOWED_VIDEO_TYPES.has(file.type);

  if (expectedType === "image" && !isImage) {
    throw new Error("Unsupported image format. Please use JPG, PNG, WebP, AVIF, or GIF.");
  }
  if (expectedType === "video" && !isVideo) {
    throw new Error("Unsupported video format. Please use MP4, WebM, or MOV.");
  }
  if (expectedType === "any" && !isImage && !isVideo) {
    throw new Error("Unsupported file format. Please upload a valid image or video.");
  }

  const maxSize = isVideo ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE;

  if (file.size > maxSize) {
    const limitMb = maxSize / (1024 * 1024);
    throw new Error(
      `File is too large (${(file.size / (1024 * 1024)).toFixed(1)}MB). Maximum allowed is ${limitMb}MB.`
    );
  }

  let signatureRes;
  try {
    signatureRes = await fetch("/api/cloudinary-signature");
  } catch {
    throw new Error(
      "Could not reach the server to start the upload. Check your internet connection."
    );
  }

  if (signatureRes.status === 401) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  if (!signatureRes.ok) {
    throw new Error("Could not prepare the upload. Please try again.");
  }

  const { signature, timestamp, folder, allowedFormats, cloudName, apiKey } =
    await signatureRes.json();

  const formData = new FormData();
  formData.append("file", file);
  formData.append("signature", signature);
  formData.append("timestamp", String(timestamp));
  formData.append("api_key", apiKey);
  formData.append("folder", folder);
  formData.append("allowed_formats", allowedFormats);

  let response;
  try {
    response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
      { method: "POST", body: formData }
    );
  } catch {
    throw new Error(
      "Upload failed — your connection may have dropped. Please try again."
    );
  }

  const data = await response.json();

  if (!response.ok || data.error) {
    if (/too large|exceeds/i.test(data.error?.message ?? "")) {
      throw new Error(
        "File is too large for upload. Please use a smaller image or video."
      );
    }
    throw new Error(data.error?.message || "Upload failed. Please try again.");
  }

  return {
    url: data.secure_url,
    publicId: data.public_id,
    resourceType: data.resource_type,
  };
}
