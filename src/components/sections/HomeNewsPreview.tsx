import Link from "next/link";
import { Calendar, Clock, ArrowUpRight } from "lucide-react";
import { newsArticles, type NewsArticle } from "@/lib/news-data";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function HomeNewsPreview({ articles }: { articles?: NewsArticle[] }) {
  const latest = (articles || newsArticles).slice(0, 3);

  return (
    <section className="bg-white py-20 text-slate-900 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal direction="left" className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-deep">
              <span className="h-1.5 w-6 bg-cyan-electric" />
              News &amp; Insights
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy-corporate sm:text-4xl">
              Berita &amp; Wawasan Terbaru
            </h2>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <Link
              href="/berita"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-navy-corporate px-6 text-sm font-semibold text-navy-corporate transition-colors hover:bg-navy-corporate hover:text-white"
            >
              Lihat Semua Berita
            </Link>
          </Reveal>
        </div>

        <StaggerGroup
          staggerDelay={0.1}
          className="mt-12 grid gap-7 md:grid-cols-3"
        >
          {latest.map((article) => (
            <StaggerItem key={article.slug}>
              <article className="consult-card group flex h-full flex-col overflow-hidden">
                {article.featuredImage ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-deep">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.featuredImage}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-transparent to-transparent" />
                    <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2">
                      <span className="inline-flex rounded-md bg-navy-deep/85 px-2.5 py-1 text-xs font-semibold text-cyan-electric ring-1 ring-cyan-electric/30 backdrop-blur-sm">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-navy-deep/75 px-2 py-0.5 text-xs text-white backdrop-blur-sm">
                        <Clock className="h-3 w-3 text-cyan-electric" aria-hidden="true" />
                        {article.readTime}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-pixel-grid relative bg-navy-deep bg-gradient-to-r from-navy-deep to-navy-corporate px-6 py-4 text-white">
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="inline-flex rounded-md bg-cyan-electric/15 px-2.5 py-1 text-xs font-semibold text-cyan-electric ring-1 ring-cyan-electric/30">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-300">
                        <Clock className="h-3.5 w-3.5 text-cyan-electric" aria-hidden="true" />
                        {article.readTime}
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Calendar className="h-3.5 w-3.5 text-cyan-deep" aria-hidden="true" />
                      {article.publishedAt}
                    </p>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-navy-corporate transition-colors group-hover:text-cyan-deep">
                      <Link href={`/berita/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <Link
                      href={`/berita/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-corporate transition-colors group-hover:text-cyan-deep"
                    >
                      Baca Selengkapnya
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

