import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import { getSession, isAdmin, jsonError } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const maxBytes = 4 * 1024 * 1024;

export async function POST(request) {
  try {
    const user = await getSession(request);
    if (!user || !(await isAdmin(user.id))) return jsonError("Administrator access is required.", 403, "ADMIN_REQUIRED");
    if (!process.env.BLOB_READ_WRITE_TOKEN) return jsonError("Image storage is not configured. Add BLOB_READ_WRITE_TOKEN in Vercel.", 503, "IMAGE_STORAGE_NOT_CONFIGURED");
    const form = await request.formData();
    const file = form.get("file");
    if (!file || typeof file.arrayBuffer !== "function") return jsonError("Choose an image file first.", 400, "IMAGE_REQUIRED");
    if (!allowedTypes.has(file.type)) return jsonError("Use JPG, PNG, WebP or AVIF images only.", 415, "IMAGE_TYPE_NOT_ALLOWED");
    if (file.size < 1 || file.size > maxBytes) return jsonError("The image must be 4 MB or smaller.", 413, "IMAGE_TOO_LARGE");
    const extension = ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" })[file.type];
    const blob = await put(`mutaah/opportunities/${randomUUID()}.${extension}`, file, { access: "public", addRandomSuffix: false, token: process.env.BLOB_READ_WRITE_TOKEN, contentType: file.type });
    return Response.json({ url: blob.url, pathname: blob.pathname }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("MUTAAH opportunity image upload failed", error?.code || "unknown_error");
    return jsonError("The image could not be uploaded.", 503, "IMAGE_UPLOAD_FAILED");
  }
}
