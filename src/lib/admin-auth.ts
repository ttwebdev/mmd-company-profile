import crypto from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export const ADMIN_COOKIE_NAME = "mmd_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours
const SCRYPT_KEYLEN = 64;
const DUMMY_SALT = "00000000000000000000000000000000";
const DUMMY_HASH = `scrypt:${DUMMY_SALT}:${"0".repeat(128)}`;

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (secret && secret.length >= 32) {
    return secret;
  }
  if (process.env.NODE_ENV === "production" && !secret) {
    console.warn(
      "[security] ADMIN_SESSION_SECRET is not set. Set a random 32+ char secret in .env for production."
    );
  }
  return secret || "mmd-local-dev-secret-change-in-production-2026";
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto
    .scryptSync(password, salt, SCRYPT_KEYLEN)
    .toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, expectedHex] = parts;
  const derived = crypto
    .scryptSync(password, salt, SCRYPT_KEYLEN)
    .toString("hex");
  return safeEqual(derived, expectedHex);
}

export async function authenticateAdmin(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await prisma.adminUser.findUnique({
    where: { email: normalizedEmail },
  });

  if (!user) {
    // Constant-time mitigation against email enumeration timing oracle
    verifyPassword(password, DUMMY_HASH);
    return null;
  }

  if (!verifyPassword(password, user.passwordHash)) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    tokenVersion: user.tokenVersion,
  };
}

export function createSessionToken(payloadData: {
  id: number;
  email: string;
  role: string;
  tokenVersion: number;
}): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(
    JSON.stringify({
      uid: payloadData.id,
      sub: payloadData.email,
      role: payloadData.role,
      tv: payloadData.tokenVersion,
      exp,
    })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): {
  uid: number;
  sub: string;
  role: string;
  tv: number;
  exp: number;
} | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  if (!safeEqual(sig, expectedSig)) return null;

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as {
      uid?: number;
      sub?: string;
      role?: string;
      tv?: number;
      exp?: number;
    };
    if (
      !decoded.uid ||
      !decoded.sub ||
      typeof decoded.tv !== "number" ||
      !decoded.exp ||
      decoded.exp < Math.floor(Date.now() / 1000)
    ) {
      return null;
    }
    return {
      uid: decoded.uid,
      sub: decoded.sub,
      role: decoded.role || "ADMIN",
      tv: decoded.tv,
      exp: decoded.exp,
    };
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const decoded = verifySessionToken(token);
  if (!decoded) return null;

  const user = await prisma.adminUser.findUnique({
    where: { id: decoded.uid },
    select: { id: true, email: true, role: true, tokenVersion: true },
  });

  if (
    !user ||
    user.role !== "ADMIN" ||
    user.tokenVersion !== decoded.tv
  ) {
    return null;
  }

  return {
    uid: user.id,
    sub: user.email,
    role: user.role,
    exp: decoded.exp,
  };
}

export function getSessionCookieOptions(isHttps: boolean) {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    secure: isHttps,
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}
