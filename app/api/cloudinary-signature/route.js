import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { getSession } from "@/lib/session";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const ALLOWED_FORMATS = "jpg,jpeg,png,webp,avif,gif,mp4,webm,mov";
const UPLOAD_FOLDER = "Salam_Project";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    console.error("[/api/cloudinary-signature] Missing Cloudinary environment variables");
    return NextResponse.json(
      { error: "Upload service is not configured" },
      { status: 500 }
    );
  }

  const timestamp = Math.round(Date.now() / 1000);

  const signature = cloudinary.utils.api_sign_request(
    {
      timestamp,
      folder: UPLOAD_FOLDER,
      allowed_formats: ALLOWED_FORMATS,
    },
    process.env.CLOUDINARY_API_SECRET
  );

  return NextResponse.json(
    {
      signature,
      timestamp,
      folder: UPLOAD_FOLDER,
      allowedFormats: ALLOWED_FORMATS,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
    },
    {
      headers: { "Cache-Control": "no-store" },
    }
  );
}
