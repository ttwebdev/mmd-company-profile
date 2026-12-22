import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  createSessionToken,
  getAdminSession,
  getSessionCookieOptions,
  hashPassword,
  verifyPassword,
} from "@/lib/admin-auth";

const updateAccountSchema = z
  .object({
    name: z.string().trim().min(2, "Nama minimal 2 karakter.").max(120),
    email: z.string().trim().email("Format email tidak valid.").max(160),
    currentPassword: z
      .string()
      .min(1, "Password saat ini wajib diisi untuk konfirmasi.")
      .max(120),
    newPassword: z
      .string()
      .max(120)
      .refine(
        (v) => v === "" || v.length >= 8,
        "Password baru minimal 8 karakter."
      )
      .optional()
      .default(""),
  })
  .strict();

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Format JSON tidak valid." },
      { status: 400 }
    );
  }

  const parsed = updateAccountSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Data akun tidak valid." },
      { status: 400 }
    );
  }

  const admin = await prisma.adminUser.findUnique({
    where: { id: session.uid },
  });
  if (!admin) {
    return NextResponse.json(
      { error: "Akun admin tidak ditemukan." },
      { status: 404 }
    );
  }

  if (!verifyPassword(parsed.data.currentPassword, admin.passwordHash)) {
    return NextResponse.json(
      { error: "Password saat ini tidak sesuai." },
      { status: 400 }
    );
  }

  const normalizedEmail = parsed.data.email.toLowerCase();
  const updated = await prisma.adminUser.update({
    where: { id: admin.id },
    data: {
      name: parsed.data.name,
      email: normalizedEmail,
      ...(parsed.data.newPassword
        ? { passwordHash: hashPassword(parsed.data.newPassword) }
        : {}),
    },
    select: { id: true, email: true, name: true, role: true },
  });

  const token = createSessionToken(updated);
  const isHttps =
    request.nextUrl.protocol === "https:" ||
    request.headers.get("x-forwarded-proto") === "https";

  const response = NextResponse.json({ ok: true, admin: updated });
  response.cookies.set({
    ...getSessionCookieOptions(isHttps),
    value: token,
  });
  return response;
}

