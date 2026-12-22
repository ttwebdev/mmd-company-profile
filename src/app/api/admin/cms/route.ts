import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import {
  getCmsData,
  updateAnalyticsSettings,
  updateCompanySettings,
} from "@/lib/cms-store";

const companySchema = z
  .object({
    companyName: z.string().trim().min(2).max(160),
    brandName: z.string().trim().min(2).max(120),
    tagline: z.string().trim().min(5).max(260),
    description: z.string().trim().min(10).max(600),
    siteUrl: z
      .string()
      .trim()
      .url("URL website tidak valid.")
      .refine(
        (u) => /^https?:\/\//i.test(u),
        "URL website harus diawali http:// atau https://."
      )
      .max(200),
    email: z.string().trim().email("Format email tidak valid.").max(160),
    phone: z.string().trim().min(5).max(40),
    whatsappNumber: z.string().trim().min(7).max(30),
    address: z.string().trim().min(5).max(300),
    hours: z.string().trim().min(3).max(120),
  })
  .strict();

const analyticsSchema = z
  .object({
    gaMeasurementId: z
      .string()
      .trim()
      .max(40)
      .refine(
        (val) => val === "" || /^G-[A-Z0-9]{4,20}$/i.test(val),
        "Measurement ID GA4 harus berformat G-XXXXXXXXXX."
      ),
    gaEnabled: z.boolean(),
  })
  .strict();

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getCmsData();
  return NextResponse.json({ ok: true, data });
}

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { section?: string; payload?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Format JSON tidak valid." },
      { status: 400 }
    );
  }

  if (body.section === "company") {
    const parsed = companySchema.safeParse(body.payload);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data perusahaan tidak valid." },
        { status: 400 }
      );
    }
    const updated = await updateCompanySettings(parsed.data);
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, data: updated });
  }

  if (body.section === "analytics") {
    const parsed = analyticsSchema.safeParse(body.payload);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data Google Analytics tidak valid." },
        { status: 400 }
      );
    }
    const updated = await updateAnalyticsSettings({
      gaMeasurementId: parsed.data.gaMeasurementId.toUpperCase(),
      gaEnabled: parsed.data.gaEnabled && parsed.data.gaMeasurementId.length > 0,
    });
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, data: updated });
  }

  return NextResponse.json(
    { error: "Section pembaruan tidak dikenali." },
    { status: 400 }
  );
}

