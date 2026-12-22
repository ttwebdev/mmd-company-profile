import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

const SAFE_FILENAME_RE = /^[a-f0-9-]{10,80}\.(jpg|png|webp)$/;
const UPLOAD_DIR = path.join(process.cwd(), "uploads", "portfolio");

const CONTENT_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  if (!SAFE_FILENAME_RE.test(filename)) {
    return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
  }

  const filePath = path.join(UPLOAD_DIR, filename);
  try {
    const data = await fs.readFile(filePath);
    const ext = filename.split(".").pop() || "jpg";
    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": CONTENT_TYPES[ext] || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}

