"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Clock, ArrowUpRight, Search } from "lucide-react";
import {
  newsArticles as defaultArticles,
  newsCategories,
  type NewsArticle,
  type NewsCategory,
} from "@/lib/news-data";
import { EASE_OUT_EXPO, Reveal } from "@/components/motion/MotionPrimitives";

export function NewsSection({ articles }: { articles?: NewsArticle[] }) {
  const newsArticles = articles || defaultArticles;
  const [activeCategory, setActiveCategory] =
    useState<NewsCategory>("Semua Berita");
  const [query, setQuery] = useState("");

  const featuredArticle = useMemo(
    () => newsArticles.find((a) => a.featured) || newsArticles[0],
    [newsArticles]
  );

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return newsArticles.filter((article) => {
      const matchCat =
        activeCategory === "Semua Berita" ||
        article.category === activeCategory;
      const matchQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeCategory, query, newsArticles]);

  return (
    <section className="bg-ice-surface py-20 text-slate-900 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* ConsultXP Featured Lead Article */}
        {featuredArticle && activeCategory === "Semua Berita" && !query ? (
          <Reveal direction="up" className="mb-14">
            <article className="consult-card overflow-hidden">
              <div className="grid lg:grid-cols-12">
                <div className="bg-pixel-grid relative flex flex-col justify-between overflow-hidden bg-navy-deep bg-gradient-to-br from-navy-deep via-navy-corporate to-[#003b73] p-8 text-white sm:p-10 lg:col-span-5">
                  {featuredArticle.featuredImage ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={featuredArticle.featuredImage}
                        alt={featuredArticle.title}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/75 to-navy-deep/40" />
                    </>
                  ) : null}
                  <div className="relative z-10">
                    <span className="inline-flex rounded-md bg-cyan-electric/15 px-3 py-1 text-xs font-semibold text-cyan-electric ring-1 ring-cyan-electric/30">
                      Artikel Pilihan · {featuredArticle.category}
                    </span>
                    <p className="mt-6 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                      {featuredArticle.title}
                    </p>
                  </div>
                  <div className="relative z-10 mt-8 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-cyan-electric" aria-hidden="true" />
                      {featuredArticle.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-cyan-electric" aria-hidden="true" />
                      {featuredArticle.readTime}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-cyan-deep">
                      {featuredArticle.author}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                      {featuredArticle.excerpt}
                    </p>
                    <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-700">
                      {featuredArticle.keyTakeaways.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-deep" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link
                      href={`/berita/${featuredArticle.slug}`}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-navy-corporate px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-deep"
                    >
                      Baca Artikel Lengkap
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ) : null}

        {/* Filter Bar + Search */}
        <Reveal
          direction="up"
          className="flex flex-col gap-5 border-b border-slate-200 pb-7 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex flex-wrap gap-2">
            {newsCategories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-navy-corporate hover:text-navy-corporate"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="active-news-filter"
                      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 rounded-lg bg-navy-corporate"
                    />
                  ) : null}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari berita atau topik..."
              aria-label="Cari berita atau topik"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-deep focus:outline-none"
            />
          </div>
        </Reveal>

        {/* ConsultXP 3-Column News Grid */}
        {filteredArticles.length === 0 ? (
          <div className="consult-card mt-12 p-12 text-center">
            <p className="font-display text-lg font-bold text-navy-corporate">
              Artikel tidak ditemukan
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Coba kata kunci lain atau pilih kategori &ldquo;Semua Berita&rdquo;.
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredArticles.map((article) => (
                <motion.article
                  key={article.slug}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                  className="consult-card group flex h-full flex-col overflow-hidden"
                >
                  {/* Top Feature Image or Corporate Visual Header */}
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
                    <div className="bg-pixel-grid relative bg-navy-deep bg-gradient-to-r from-navy-deep to-navy-corporate px-6 py-5 text-white">
                      <div className="relative z-10 flex items-center justify-between gap-3">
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

                      <h2 className="mt-3 font-display text-lg font-bold leading-snug text-navy-corporate transition-colors group-hover:text-cyan-deep">
                        <Link href={`/berita/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h2>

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
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}

