"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, BrainCircuit, Layers } from "lucide-react";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

const HeroVoxelScene = dynamic(
  () =>
    import("@/components/three/HeroVoxelScene").then(
      (mod) => mod.HeroVoxelScene
    ),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center"
      >
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan-electric/40 border-t-cyan-electric" />
      </div>
    ),
  }
);

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="beranda"
      className="bg-pixel-grid relative overflow-hidden bg-navy-deep bg-gradient-to-br from-navy-deep via-[#051d3a] to-navy-corporate py-16 text-white lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-12 h-[420px] w-[420px] rounded-full bg-cyan-electric/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* ConsultXP Asymmetric Split Corporate Hero */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2.5 rounded-full border border-cyan-electric/30 bg-cyan-electric/10 px-4 py-1.5 text-xs font-semibold text-cyan-electric"
            >
              <span className="h-2 w-2 rounded-full bg-cyan-electric" />
              IT Solutions &amp; Digital Transformation Partner
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="mt-6 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[52px]"
            >
              Membangun Masa Depan Bisnis dengan AI, Keamanan Siber, dan
              Kreativitas Digital.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              PT Morris Megha Digital menghadirkan solusi teknologi informasi
              terintegrasi untuk membantu perusahaan Anda bekerja lebih cerdas,
              lebih aman, dan tampil unggul di era digital.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT_EXPO }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/kontak"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-cyan-electric px-7 text-sm font-semibold text-navy-deep transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38e0ff]"
              >
                Mulai Konsultasi
              </Link>
              <Link
                href="/layanan"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-white/25 bg-white/5 px-7 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-electric hover:text-cyan-electric"
              >
                Lihat Layanan Kami
              </Link>
            </motion.div>

            {/* ConsultXP Trust Strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: EASE_OUT_EXPO }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-7 sm:max-w-xl"
            >
              <div className="flex items-center gap-2.5">
                <BrainCircuit className="h-5 w-5 shrink-0 text-cyan-electric" aria-hidden="true" />
                <span className="text-xs font-medium text-slate-200 sm:text-sm">
                  AI Implementation
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 shrink-0 text-cyan-electric" aria-hidden="true" />
                <span className="text-xs font-medium text-slate-200 sm:text-sm">
                  Cyber Security
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 shrink-0 text-cyan-electric" aria-hidden="true" />
                <span className="text-xs font-medium text-slate-200 sm:text-sm">
                  Multimedia &amp; Dev
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Three.js 3D Stage */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-navy-deep/80 shadow-2xl shadow-black/30">
              <div className="h-[340px] w-full sm:h-[420px] lg:h-[460px]">
                <HeroVoxelScene />
              </div>
              <div className="border-t border-white/10 bg-navy-deep/90 px-5 py-3.5 text-xs text-slate-300">
                <span className="font-semibold text-cyan-electric">
                  PT Morris Megha Digital
                </span>{" "}
                — Innovating Intelligence. Securing the Future.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
