import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB per image
const MAX_FILES_PER_REQUEST = 10;
const ALLOWED_FOLDERS = new Set(["portfolio", "news"]);

type DetectedExt = ".jpg" | ".png" | ".webp";

function detectImageTypeByMagicBytes(buf: Buffer): DetectedExt | null {
  if (buf.length < 12) return null;

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return ".jpg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return ".png";
  }

  // WebP: RIFF....WEBP
  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return ".webp";
  }

  return null;
}

const ALLOWED_MIMES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Format multipart/form-data tidak valid." },
      { status: 400 }
    );
  }

  const rawFiles = formData.getAll("files");
  const files = rawFiles.filter((f): f is File => f instanceof File && f.size > 0);

  if (files.length === 0) {
    return NextResponse.json(
      { error: "Pilih minimal 1 file gambar untuk diunggah." },
      { status: 400 }
    );
  }

  if (files.length > MAX_FILES_PER_REQUEST) {
    return NextResponse.json(
      { error: `Maksimal ${MAX_FILES_PER_REQUEST} gambar per unggahan.` },
      { status: 400 }
    );
  }

  const requestedFolder = String(formData.get("folder") || "portfolio").trim();
  const folder = ALLOWED_FOLDERS.has(requestedFolder)
    ? requestedFolder
    : "portfolio";
  const uploadDir = path.join(process.cwd(), "uploads", folder);

  const validatedFiles: Array<{ buffer: Buffer; ext: DetectedExt }> = [];

  for (const file of files) {
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: `Ukuran file "${file.name}" melebihi batas maksimal 5 MB.` },
        { status: 400 }
      );
    }

    if (file.type && !ALLOWED_MIMES.has(file.type.toLowerCase())) {
      return NextResponse.json(
        { error: `Format file "${file.name}" tidak didukung. Gunakan JPG, PNG, atau WebP.` },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const detectedExt = detectImageTypeByMagicBytes(buffer);

    if (!detectedExt) {
      return NextResponse.json(
        { error: `File "${file.name}" bukan gambar JPG, PNG, atau WebP yang valid.` },
        { status: 400 }
      );
    }

    validatedFiles.push({ buffer, ext: detectedExt });
  }

  await fs.mkdir(uploadDir, { recursive: true });
  const uploadedUrls: string[] = [];

  for (const item of validatedFiles) {
    const safeFilename = `${crypto.randomUUID()}${item.ext}`;
    const targetPath = path.join(uploadDir, safeFilename);
    await fs.writeFile(targetPath, item.buffer);
    uploadedUrls.push(`/api/uploads/${folder}/${safeFilename}`);
  }

  return NextResponse.json({ ok: true, urls: uploadedUrls });
}

