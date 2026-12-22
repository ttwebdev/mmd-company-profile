import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cms = await getCmsData();
  const article = cms.news.find((item) => item.slug === slug);
  if (!article) {
    return { title: "Berita Tidak Ditemukan" };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await getCmsData();
  const article = cms.news.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const related = cms.news
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  return (
    <>
      {/* Editorial Article Header */}
      <section className="bg-pixel-grid relative overflow-hidden bg-navy-deep bg-gradient-to-r from-navy-deep via-navy-corporate to-[#05294e] py-16 text-white lg:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-cyan-electric">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-cyan-electric" aria-hidden="true" />
            <Link href="/berita" className="transition-colors hover:text-cyan-electric">
              News
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-cyan-electric" aria-hidden="true" />
            <span className="text-cyan-electric">{article.category}</span>
          </nav>

          <span className="inline-flex rounded-md bg-cyan-electric/15 px-3 py-1 text-xs font-semibold text-cyan-electric ring-1 ring-cyan-electric/30">
            {article.category}
          </span>

          <h1 className="mt-5 max-w-4xl font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-slate-300 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <User className="h-4 w-4 text-cyan-electric" aria-hidden="true" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-cyan-electric" aria-hidden="true" />
              {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-cyan-electric" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* ConsultXP 2-Column Article Body + Sticky Sidebar */}
      <section className="bg-ice-surface py-16 text-slate-900 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Main Editorial Content */}
            <Reveal direction="up" className="lg:col-span-8">
              <article className="consult-card overflow-hidden">
                {article.featuredImage ? (
                  <div className="relative aspect-[16/9] w-full bg-navy-deep">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.featuredImage}
                      alt={article.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : null}

                <div className="p-8 sm:p-12">
                <p className="text-lg font-medium leading-relaxed text-navy-corporate sm:text-xl">
                  {article.excerpt}
                </p>

                {/* Key Takeaways Box */}
                <div className="mt-8 rounded-xl border border-cyan-mid/25 bg-ice-surface p-6">
                  <h2 className="font-display text-sm font-bold uppercase tracking-wider text-navy-corporate">
                    Poin Utama
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {article.keyTakeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-cyan-deep"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Article Sections */}
                <div className="mt-10 space-y-9">
                  {article.sections.map((sec) => (
                    <div key={sec.heading}>
                      <h2 className="font-display text-2xl font-bold text-navy-corporate">
                        {sec.heading}
                      </h2>
                      <div className="mt-4 space-y-4">
                        {sec.paragraphs.map((p, idx) => (
                          <p
                            key={idx}
                            className="text-base leading-relaxed text-slate-700"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 border-t border-slate-200 pt-7">
                  <Link
                    href="/berita"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-navy-corporate transition-colors hover:text-cyan-deep"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Kembali ke Daftar Berita
                  </Link>
                </div>
                </div>
              </article>
            </Reveal>

            {/* Sticky ConsultXP Sidebar */}
            <aside className="space-y-7 lg:sticky lg:top-32 lg:col-span-4">
              <div className="bg-pixel-grid relative overflow-hidden rounded-2xl bg-navy-deep bg-gradient-to-br from-navy-deep to-navy-corporate p-7 text-white">
                <div className="relative z-10">
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-electric">
                    Konsultasi Gratis
                  </p>
                  <h3 className="mt-3 font-display text-xl font-bold leading-snug text-white">
                    Butuh Pendampingan Implementasi untuk Bisnis Anda?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Diskusikan kebutuhan AI, Cyber Security, atau Pengembangan
                    Digital bersama tim ahli PT Morris Megha Digital.
                  </p>
                  <Link
                    href="/kontak"
                    className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-lg bg-cyan-electric px-5 text-sm font-semibold text-navy-deep transition-all hover:bg-[#38e0ff]"
                  >
                    Hubungi Tim Kami
                  </Link>
                </div>
              </div>

              <div className="consult-card p-7">
                <h3 className="font-display text-lg font-bold text-navy-corporate">
                  Berita Terkait
                </h3>
                <div className="mt-5 divide-y divide-slate-100">
                  {related.map((item) => (
                    <div key={item.slug} className="py-4 first:pt-0 last:pb-0">
                      <p className="text-xs font-semibold text-cyan-deep">
                        {item.category}
                      </p>
                      <Link
                        href={`/berita/${item.slug}`}
                        className="mt-1 block font-display text-sm font-bold leading-snug text-navy-corporate transition-colors hover:text-cyan-deep"
                      >
                        {item.title}
                      </Link>
                      <p className="mt-1.5 text-xs text-slate-500">
                        {item.publishedAt}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Siap Mengakselerasi Transformasi Digital Perusahaan Anda?"
        description="Diskusikan tantangan dan kebutuhan teknologi Anda bersama tim ahli kami untuk mendapatkan peta jalan solusi yang tepat."
        primaryLabel="Hubungi Tim Kami"
        primaryHref="/kontak"
        secondaryLabel="Lihat Layanan Kami"
        secondaryHref="/layanan"
      />
    </>
  );
}

