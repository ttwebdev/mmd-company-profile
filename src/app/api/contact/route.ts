import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";
import { checkRateLimit } from "@/lib/rate-limit";
import { CONTACT_SERVICE_OPTIONS } from "@/lib/site-config";
import { prisma } from "@/lib/prisma";

const contactSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Nama lengkap minimal 2 karakter.")
      .max(120, "Nama lengkap maksimal 120 karakter."),
    companyName: z
      .string()
      .trim()
      .min(2, "Nama perusahaan / instansi minimal 2 karakter.")
      .max(160, "Nama perusahaan / instansi maksimal 160 karakter."),
    email: z
      .string()
      .trim()
      .email("Format alamat email bisnis tidak valid.")
      .max(160, "Email terlalu panjang."),
    phone: z
      .string()
      .trim()
      .min(7, "Nomor telepon/WhatsApp minimal 7 digit.")
      .max(30, "Nomor telepon/WhatsApp terlalu panjang.")
      .regex(
        /^[+\d\s\-()]+$/,
        "Nomor telepon hanya boleh berisi angka dan tanda +, -, spasi."
      ),
    service: z.enum(CONTACT_SERVICE_OPTIONS),
    message: z
      .string()
      .trim()
      .min(10, "Ceritakan kebutuhan proyek Anda minimal 10 karakter.")
      .max(2500, "Pesan maksimal 2500 karakter."),
    website: z.string().max(200).optional().default(""),
  })
  .strict();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendNotificationEmail(payload: {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}): Promise<"resend" | "smtp" | "logged"> {
  const recipient =
    process.env.CONTACT_RECIPIENT_EMAIL ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
    "hello@meghadigital.id";

  const subject = `[Konsultasi Website] ${payload.service} — ${payload.fullName} (${payload.companyName})`;
  const htmlBody = `
    <div style="font-family: sans-serif; line-height: 1.6; color: #0f172a;">
      <h2 style="color: #002b5b;">Permintaan Konsultasi Baru — PT Morris Megha Digital</h2>
      <p><strong>Nama Lengkap:</strong> ${escapeHtml(payload.fullName)}</p>
      <p><strong>Perusahaan / Instansi:</strong> ${escapeHtml(payload.companyName)}</p>
      <p><strong>Email Bisnis:</strong> ${escapeHtml(payload.email)}</p>
      <p><strong>No. Telepon / WhatsApp:</strong> ${escapeHtml(payload.phone)}</p>
      <p><strong>Pilihan Layanan:</strong> ${escapeHtml(payload.service)}</p>
      <hr style="border: none; border-top: 1px solid #cbd5e1; margin: 16px 0;" />
      <p><strong>Kebutuhan Proyek:</strong></p>
      <p style="white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
    </div>
  `;

  if (process.env.RESEND_API_KEY) {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "website@meghadigital.id";
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10_000),
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: payload.email,
        subject,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      throw new Error(`Resend delivery failed with status ${res.status}`);
    }
    return "resend";
  }

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: recipient,
      replyTo: payload.email,
      subject,
      html: htmlBody,
    });
    return "smtp";
  }

  console.info("[contact-inquiry]", {
    service: payload.service,
    submittedAt: new Date().toISOString(),
    delivery: "logged-only",
  });
  return "logged";
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`contact:${ip}`);

    if (!limit.allowed) {
      return NextResponse.json(
        {
          error:
            "Terlalu banyak permintaan dari alamat Anda. Silakan coba lagi beberapa menit kemudian.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
        }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Format permintaan JSON tidak valid." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error:
            firstIssue?.message ||
            "Data formulir belum lengkap atau tidak valid.",
        },
        { status: 400 }
      );
    }

    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          message:
            "Terima kasih. Pesan Anda telah kami terima dan tim kami akan segera menghubungi Anda.",
        },
        { status: 200 }
      );
    }

    await prisma.contactInquiry.create({
      data: {
        fullName: parsed.data.fullName,
        companyName: parsed.data.companyName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        service: parsed.data.service,
        message: parsed.data.message,
      },
    });

    await sendNotificationEmail({
      fullName: parsed.data.fullName,
      companyName: parsed.data.companyName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      service: parsed.data.service,
      message: parsed.data.message,
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Terima kasih. Pesan Anda telah kami terima dan tim PT Morris Megha Digital akan segera menghubungi Anda.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error(
      "[api/contact] Error processing inquiry:",
      err instanceof Error ? err.message : "unknown"
    );
    return NextResponse.json(
      {
        error:
          "Terjadi kendala saat memproses permintaan Anda. Silakan coba kembali atau hubungi kami melalui WhatsApp.",
      },
      { status: 500 }
    );
  }
}
