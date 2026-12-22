"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion/MotionPrimitives";

interface CtaBandProps {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBand({
  heading = "Siap Mengakselerasi Transformasi Digital Perusahaan Anda?",
  description = "Diskusikan tantangan dan kebutuhan teknologi Anda bersama tim ahli kami untuk mendapatkan peta jalan solusi yang tepat.",
  primaryLabel = "Hubungi Tim Kami",
  primaryHref = "/kontak",
  secondaryLabel,
  secondaryHref,
}: CtaBandProps) {
  return (
    <section className="bg-pixel-grid relative overflow-hidden bg-navy-deep bg-gradient-to-r from-navy-deep via-navy-corporate to-[#003b73] py-16 text-white lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan-electric/20 blur-3xl"
      />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Reveal direction="left" className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            {description}
          </p>
        </Reveal>

        <Reveal
          direction="right"
          delay={0.1}
          className="flex flex-wrap items-center gap-4"
        >
          <Link
            href={primaryHref}
            className="inline-flex h-12 items-center justify-center rounded-lg bg-cyan-electric px-7 text-sm font-semibold text-navy-deep transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38e0ff]"
          >
            {primaryLabel}
          </Link>
          {secondaryLabel && secondaryHref ? (
            <Link
              href={secondaryHref}
              className="inline-flex h-12 items-center justify-center rounded-lg border border-white/25 bg-white/5 px-7 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-electric hover:text-cyan-electric"
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
