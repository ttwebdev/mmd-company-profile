"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { BrainCircuit, ShieldCheck, Layers, CheckCircle2 } from "lucide-react";
import { servicePillars, type ServicePillarId } from "@/lib/site-config";
import {
  EASE_OUT_EXPO,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const ServicesMorphScene = dynamic(
  () =>
    import("@/components/three/ServicesMorphScene").then(
      (mod) => mod.ServicesMorphScene
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan-electric/50 border-t-cyan-electric" />
      </div>
    ),
  }
);

const pillarIcons: Record<ServicePillarId, typeof BrainCircuit> = {
  ai: BrainCircuit,
  security: ShieldCheck,
  multimedia: Layers,
};

interface ServicesSectionProps {
  initialPillar?: ServicePillarId;
}

export function ServicesSection({
  initialPillar = "ai",
}: ServicesSectionProps) {
  const [activePillar, setActivePillar] =
    useState<ServicePillarId>(initialPillar);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const triggers: ScrollTrigger[] = [];

    panelRefs.current.forEach((el, idx) => {
      if (!el) return;
      const pillar = servicePillars[idx];
      if (!pillar) return;

      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActivePillar(pillar.id),
        onEnterBack: () => setActivePillar(pillar.id),
      });
      triggers.push(trigger);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const currentPillarObj =
    servicePillars.find((p) => p.id === activePillar) || servicePillars[0];

  return (
    <section id="layanan" className="bg-ice-surface py-20 text-slate-900 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Filter / Tab Switcher */}
        <Reveal direction="up" className="flex flex-wrap items-center justify-between gap-6 border-b border-slate-200 pb-6">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-deep">
              <span className="h-1.5 w-6 bg-cyan-electric" />
              3 Pilar Layanan Utama
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy-corporate sm:text-3xl">
              Eksplorasi Kapabilitas Kami
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Pilih pilar layanan"
            className="inline-flex flex-wrap gap-1.5 rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200"
          >
            {servicePillars.map((pillar) => {
              const isActive = activePillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePillar(pillar.id)}
                  className={`relative rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "text-white"
                      : "text-slate-600 hover:text-navy-corporate"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="active-service-tab"
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 rounded-lg bg-navy-corporate"
                    />
                  ) : null}
                  <span className="relative z-10">{pillar.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sticky Interactive Three.js Morphing Stage */}
          <Reveal
            direction="left"
            className="lg:sticky lg:top-28 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-navy-mid bg-navy-deep shadow-xl">
              <div className="h-[340px] w-full sm:h-[420px]">
                <ServicesMorphScene activePillar={activePillar} />
              </div>

              <div className="border-t border-white/10 bg-navy-deep px-6 py-4">
                <div className="flex items-center justify-between gap-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentPillarObj.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    >
                      <p className="font-display text-sm font-bold text-white">
                        {currentPillarObj.title}
                      </p>
                      <p className="mt-0.5 text-xs text-cyan-electric">
                        {currentPillarObj.formationLabel}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {servicePillars.map((p) => (
                      <span
                        key={p.id}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          p.id === activePillar
                            ? "w-6 bg-cyan-electric"
                            : "w-2 bg-slate-600"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Detailed 3 Pillars from Copywriting Blueprint */}
          <StaggerGroup staggerDelay={0.12} className="space-y-8 lg:col-span-7">
            {servicePillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.id];
              const isActive = activePillar === pillar.id;

              return (
                <StaggerItem key={pillar.id} direction="up" distance={22}>
                  <article
                    ref={(el) => {
                      panelRefs.current[index] = el;
                    }}
                    onClick={() => setActivePillar(pillar.id)}
                    className={`consult-card cursor-pointer p-8 sm:p-9 ${
                      isActive ? "ring-2 ring-cyan-mid" : ""
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                          isActive
                            ? "bg-navy-corporate text-cyan-electric"
                            : "bg-ice-surface text-navy-corporate"
                        }`}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-cyan-deep">
                          Pilar 0{index + 1}
                        </span>
                        <h3 className="font-display text-2xl font-bold text-navy-corporate">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 font-display text-base font-semibold text-navy-mid">
                      {pillar.tagline}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {pillar.summary}
                    </p>

                    <div className="mt-6 space-y-4">
                      {pillar.subItems.map((sub) => (
                        <div
                          key={sub.title}
                          className="flex items-start gap-3 rounded-xl bg-ice-surface p-4"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0 text-cyan-deep"
                            aria-hidden="true"
                          />
                          <div>
                            <h4 className="font-display text-sm font-bold text-navy-corporate sm:text-base">
                              {sub.title}
                            </h4>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">
                              {sub.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 border-t border-slate-100 pt-5">
                      <Link
                        href={`/kontak?layanan=${encodeURIComponent(pillar.dropdownValue)}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex h-11 items-center justify-center rounded-lg bg-navy-corporate px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-deep"
                      >
                        {pillar.ctaLabel}
                      </Link>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
