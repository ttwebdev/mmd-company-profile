import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  authenticateAdmin,
  createSessionToken,
  getSessionCookieOptions,
} from "@/lib/admin-auth";

const loginSchema = z
  .object({
    email: z
      .string()
      .trim()
      .email("Format alamat email tidak valid.")
      .max(160),
    password: z.string().min(1, "Password wajib diisi.").max(120),
  })
  .strict();

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const limit = checkRateLimit(`admin-login:${ip}`);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak percobaan login. Silakan coba lagi beberapa menit kemudian.",
      },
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
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Data login tidak valid." },
      { status: 400 }
    );
  }

  const admin = await authenticateAdmin(
    parsed.data.email,
    parsed.data.password
  );
  if (!admin) {
    return NextResponse.json(
      { error: "Email atau password salah." },
      { status: 401 }
    );
  }

  const token = createSessionToken(admin);
  const isHttps =
    request.nextUrl.protocol === "https:" ||
    request.headers.get("x-forwarded-proto") === "https";

  const response = NextResponse.json({
    ok: true,
    admin: { id: admin.id, email: admin.email, name: admin.name },
  });
  response.cookies.set({
    ...getSessionCookieOptions(isHttps),
    value: token,
  });
  return response;
}
