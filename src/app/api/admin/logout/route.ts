import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  ADMIN_COOKIE_NAME,
  getAdminSession,
} from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (session) {
    await prisma.adminUser
      .update({
        where: { id: session.uid },
        data: { tokenVersion: { increment: 1 } },
      })
      .catch(() => {});
  }

  const isHttps =
    request.nextUrl.protocol === "https:" ||
    request.headers.get("x-forwarded-proto") === "https";

  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    secure: isHttps,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
