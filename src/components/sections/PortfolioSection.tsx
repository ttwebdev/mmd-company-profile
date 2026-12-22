"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  portfolioCategories,
  portfolioProjects as defaultProjects,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/lib/site-config";
import { EASE_OUT_EXPO, Reveal } from "@/components/motion/MotionPrimitives";

function PortfolioImageSlider({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) return null;

  const safeIndex = current < images.length ? current : 0;
  const hasMultiple = images.length > 1;

  function goPrev() {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }

  function goNext() {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-deep">
      <AnimatePresence mode="wait" initial={false}>
        <motion.img
          key={images[safeIndex]}
          src={images[safeIndex]}
          alt={`${title} — Gambar ${safeIndex + 1}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          className="h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Subtle bottom gradient for dot visibility */}
      {hasMultiple ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-deep/75 to-transparent"
        />
      ) : null}

      {/* Manual Previous / Next Controls (no auto-slide) */}
      {hasMultiple ? (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Gambar sebelumnya"
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-navy-deep/75 text-white backdrop-blur-sm transition-colors hover:bg-cyan-electric hover:text-navy-deep"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Gambar berikutnya"
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-navy-deep/75 text-white backdrop-blur-sm transition-colors hover:bg-cyan-electric hover:text-navy-deep"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Slide Counter Badge */}
          <span className="absolute right-3 top-3 rounded-md bg-navy-deep/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            {safeIndex + 1} / {images.length}
          </span>

          {/* Manual Dot Indicators */}
          <div
            role="tablist"
            aria-label={`Pilih gambar proyek ${title}`}
            className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5"
          >
            {images.map((_, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Tampilkan gambar ${idx + 1}`}
                  onClick={() => setCurrent(idx)}
                  className={`h-2 rounded-full transition-all ${
                    active
                      ? "w-6 bg-cyan-electric"
                      : "w-2 bg-white/60 hover:bg-white"
                  }`}
                />
              );
            })}
          </div>
        </>
      ) : null}
    </div>
  );
}

export function PortfolioSection({
  projects,
}: {
  projects?: PortfolioProject[];
}) {
  const portfolioProjects = projects || defaultProjects;
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("Semua Proyek");

  const filtered =
    activeCategory === "Semua Proyek"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeCategory);

  return (
    <section className="bg-ice-surface py-20 text-slate-900 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* ConsultXP Portfolio Category Filter */}
        <Reveal
          direction="up"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {portfolioCategories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-navy-corporate hover:text-navy-corporate"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="active-portfolio-filter"
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0 rounded-lg bg-navy-corporate"
                  />
                ) : null}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </Reveal>

        {/* Portfolio Case Study Grid */}
        <motion.div layout className="mt-12 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                className="consult-card flex h-full flex-col overflow-hidden"
              >
                {/* Manual Image Slider (if project has uploaded images) */}
                {project.images && project.images.length > 0 ? (
                  <PortfolioImageSlider
                    images={project.images}
                    title={project.title}
                  />
                ) : null}

                {/* Top Dark Corporate Header Strip */}
                <div className="bg-pixel-grid relative bg-navy-deep bg-gradient-to-r from-navy-deep to-navy-corporate px-7 py-6 text-white">
                  <div className="relative z-10">
                    <span className="inline-flex rounded-md bg-cyan-electric/15 px-3 py-1 text-xs font-semibold text-cyan-electric ring-1 ring-cyan-electric/30">
                      {project.tag}
                    </span>
                    <h2 className="mt-3 font-display text-xl font-bold leading-snug text-white">
                      {project.title}
                    </h2>
                  </div>
                </div>

                {/* Structured Case Study Body: Tantangan, Solusi, Dampak */}
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                        Tantangan
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        {project.challenge}
                      </p>
                    </div>

                    <div>
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-cyan-deep">
                        Solusi
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        {project.solution}
                      </p>
                    </div>

                    <div className="rounded-xl bg-ice-surface p-4">
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-navy-corporate">
                        Dampak
                      </h3>
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-navy-corporate">
                        {project.impact}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <Link
                      href={`/kontak?layanan=${encodeURIComponent(
                        project.category === "Web & App Development"
                          ? "Website Development"
                          : project.category
                      )}`}
                      className="text-sm font-semibold text-navy-corporate transition-colors hover:text-cyan-deep"
                    >
                      Diskusikan Proyek Serupa →
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
