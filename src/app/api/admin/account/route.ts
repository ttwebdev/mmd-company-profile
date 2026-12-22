import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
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

  const limit = checkRateLimit(`admin-account:${session.uid}`);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan. Silakan coba beberapa menit lagi." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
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
  const isPasswordChanging = Boolean(parsed.data.newPassword);

  try {
    const updated = await prisma.adminUser.update({
      where: { id: admin.id },
      data: {
        name: parsed.data.name,
        email: normalizedEmail,
        ...(isPasswordChanging
          ? {
              passwordHash: hashPassword(parsed.data.newPassword),
              tokenVersion: { increment: 1 },
            }
          : {}),
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        tokenVersion: true,
      },
    });

    const token = createSessionToken(updated);
    const isHttps =
      request.nextUrl.protocol === "https:" ||
      request.headers.get("x-forwarded-proto") === "https";

    const response = NextResponse.json({
      ok: true,
      admin: {
        id: updated.id,
        email: updated.email,
        name: updated.name,
        role: updated.role,
      },
    });
    response.cookies.set({
      ...getSessionCookieOptions(isHttps),
      value: token,
    });
    return response;
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (code === "P2002") {
      return NextResponse.json(
        { error: "Email tersebut sudah digunakan oleh akun admin lain." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Gagal memperbarui akun admin." },
      { status: 500 }
    );
  }
}
