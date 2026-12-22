import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import {
  deletePortfolioProject,
  upsertPortfolioProject,
} from "@/lib/cms-store";

const portfolioSchema = z
  .object({
    id: z
      .string()
      .trim()
      .min(2)
      .max(120)
      .regex(/^[a-z0-9-]+$/, "ID hanya boleh huruf kecil, angka, dan tanda hubung."),
    title: z.string().trim().min(4, "Judul proyek minimal 4 karakter.").max(180),
    category: z.enum([
      "AI Implementation",
      "Cyber Security",
      "Graphic Design",
      "Web & App Development",
    ]),
    tag: z.string().trim().min(2).max(60),
    challenge: z.string().trim().min(10, "Tantangan minimal 10 karakter.").max(1000),
    solution: z.string().trim().min(10, "Solusi minimal 10 karakter.").max(1000),
    impact: z.string().trim().min(10, "Dampak minimal 10 karakter.").max(1000),
    images: z
      .array(
        z
          .string()
          .trim()
          .max(300)
          .refine(
            (u) => u.startsWith("/api/uploads/portfolio/") || u.startsWith("https://"),
            "URL gambar tidak valid."
          )
      )
      .max(12, "Maksimal 12 gambar per proyek.")
      .optional()
      .default([]),
  })
  .strict();

export async function POST(request: NextRequest) {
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

  const parsed = portfolioSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Data portofolio tidak valid." },
      { status: 400 }
    );
  }

  const updated = await upsertPortfolioProject(parsed.data);
  revalidatePath("/", "layout");
  revalidatePath("/portofolio");
  return NextResponse.json({ ok: true, data: updated });
}

export async function DELETE(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json(
      { error: "Parameter id wajib disertakan." },
      { status: 400 }
    );
  }

  const updated = await deletePortfolioProject(id);
  revalidatePath("/", "layout");
  revalidatePath("/portofolio");
  return NextResponse.json({ ok: true, data: updated });
}

