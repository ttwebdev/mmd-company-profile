import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { deleteNewsArticle, upsertNewsArticle } from "@/lib/cms-store";

const newsArticleSchema = z
  .object({
    originalSlug: z.string().trim().max(180).optional(),
    slug: z
      .string()
      .trim()
      .min(3, "Slug minimal 3 karakter.")
      .max(180)
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug hanya boleh huruf kecil, angka, dan tanda hubung (-)."
      ),
    title: z.string().trim().min(5, "Judul minimal 5 karakter.").max(200),
    category: z.enum([
      "AI Implementation",
      "Cyber Security",
      "Multimedia & Digital",
      "Insight Perusahaan",
    ]),
    publishedAt: z.string().trim().min(3).max(60),
    readTime: z.string().trim().min(2).max(40),
    author: z.string().trim().min(2).max(120),
    excerpt: z.string().trim().min(10, "Ringkasan minimal 10 karakter.").max(500),
    featured: z.boolean().optional().default(false),
    featuredImage: z
      .string()
      .trim()
      .max(300)
      .refine(
        (u) =>
          u === "" ||
          u.startsWith("/api/uploads/news/") ||
          u.startsWith("https://"),
        "URL feature image tidak valid."
      )
      .optional()
      .default(""),
    keyTakeaways: z.array(z.string().trim().min(2).max(300)).min(1).max(8),
    sections: z
      .array(
        z.object({
          heading: z.string().trim().min(2).max(180),
          paragraphs: z.array(z.string().trim().min(5).max(3000)).min(1).max(12),
        })
      )
      .min(1)
      .max(12),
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

  const parsed = newsArticleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Data berita tidak valid." },
      { status: 400 }
    );
  }

  const { originalSlug, ...article } = parsed.data;
  try {
    const updated = await upsertNewsArticle(article, originalSlug);
    revalidatePath("/", "layout");
    revalidatePath("/berita");
    revalidatePath(`/berita/${article.slug}`);
    return NextResponse.json({ ok: true, data: updated });
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (code === "P2002") {
      return NextResponse.json(
        { error: "Slug URL berita tersebut sudah digunakan artikel lain." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Gagal menyimpan artikel berita." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const slug = request.nextUrl.searchParams.get("slug")?.trim();
  if (!slug) {
    return NextResponse.json(
      { error: "Parameter slug wajib disertakan." },
      { status: 400 }
    );
  }

  const updated = await deleteNewsArticle(slug);
  revalidatePath("/", "layout");
  revalidatePath("/berita");
  return NextResponse.json({ ok: true, data: updated });
}

