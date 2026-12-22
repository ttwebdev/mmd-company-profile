"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import {
  EASE_OUT_EXPO,
  PixelAccentBar,
} from "@/components/motion/MotionPrimitives";

interface PageHeaderProps {
  breadcrumb: string;
  title: string;
  description: string;
}

export function PageHeader({
  breadcrumb,
  title,
  description,
}: PageHeaderProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-pixel-grid relative overflow-hidden bg-navy-deep bg-gradient-to-r from-navy-deep via-navy-corporate to-[#05294e] py-20 text-white lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-cyan-electric/15 blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* ConsultXP Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-xs font-medium text-slate-300"
        >
          <Link href="/" className="transition-colors hover:text-cyan-electric">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-cyan-electric" aria-hidden="true" />
          <span className="text-cyan-electric">{breadcrumb}</span>
        </nav>

        <PixelAccentBar className="mb-5" />

        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="font-display max-w-4xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
