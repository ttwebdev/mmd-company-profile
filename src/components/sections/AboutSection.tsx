"use client";

import {
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Users,
  CheckCircle2,
} from "lucide-react";
import { coreValues, missionPoints } from "@/lib/site-config";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const coreValueIcons = [Lightbulb, ShieldCheck, Sparkles, Users];

export function AboutSection() {
  return (
    <>
      {/* Section 1: Siapa Kami? — ConsultXP Split Corporate Narrative */}
      <section className="bg-white py-20 text-slate-900 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal direction="left" className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-deep">
                <span className="h-1.5 w-6 bg-cyan-electric" />
                Siapa Kami?
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy-corporate sm:text-4xl">
                Menyatukan Kecerdasan Buatan, Keamanan Siber, dan Kreativitas
                Digital
              </h2>
              <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">
                PT Morris Megha Digital adalah perusahaan teknologi informasi
                yang hadir sebagai mitra strategis bagi bisnis modern dalam
                menghadapi tantangan transformasi digital.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Kami memahami bahwa di era saat ini, keunggulan visual saja
                tidak cukup—perusahaan juga membutuhkan sistem yang cerdas dan
                keamanan siber yang tak tergoyahkan. Oleh karena itu, kami
                menyatukan keahlian di bidang Artificial Intelligence, Cyber
                Security, dan Multimedia Development untuk menciptakan ekosistem
                digital yang utuh, skalabel, dan berdampak nyata.
              </p>
            </Reveal>

            <Reveal direction="right" delay={0.1} className="lg:col-span-5">
              <div className="bg-pixel-grid relative overflow-hidden rounded-2xl bg-navy-deep bg-gradient-to-br from-navy-deep via-navy-corporate to-[#003c75] p-9 text-white shadow-xl">
                <div className="relative z-10">
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-electric">
                    Filosofi Kami
                  </p>
                  <p className="mt-4 font-display text-2xl font-bold leading-snug text-white">
                    Innovating Intelligence. Securing the Future. Crafting
                    Digital Experiences.
                  </p>
                  <div className="mt-8 grid grid-cols-2 gap-5 border-t border-white/15 pt-6">
                    <div>
                      <p className="font-display text-2xl font-bold text-cyan-electric">
                        3 Pilar
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        AI, Cyber Security &amp; Multimedia
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-white">
                        100%
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        Security by Design Approach
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 2: Visi & Misi */}
      <section
        id="visi-misi"
        className="bg-ice-surface py-20 text-slate-900 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Visi Card */}
            <Reveal direction="left" className="lg:col-span-5">
              <div className="bg-pixel-grid relative h-full overflow-hidden rounded-2xl bg-navy-deep bg-gradient-to-br from-navy-deep via-navy-corporate to-[#003b73] p-9 text-white sm:p-10">
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-electric">
                    <span className="h-1.5 w-6 bg-cyan-electric" />
                    Visi Perusahaan
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                    Menjadi perusahaan teknologi informasi terdepan yang
                    mengintegrasikan inovasi kecerdasan buatan, ketahanan siber,
                    dan kreativitas digital untuk mendorong kemajuan bisnis
                    berkelanjutan.
                  </h2>
                </div>
              </div>
            </Reveal>

            {/* Misi List */}
            <div className="lg:col-span-7">
              <Reveal direction="up">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-deep">
                  <span className="h-1.5 w-6 bg-cyan-electric" />
                  Misi Utama
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold text-navy-corporate">
                  Komitmen Eksekusi Kami
                </h2>
              </Reveal>

              <StaggerGroup staggerDelay={0.09} className="mt-7 space-y-4">
                {missionPoints.map((point, idx) => (
                  <StaggerItem key={idx} direction="up" distance={16}>
                    <div className="consult-card flex items-start gap-4 p-6">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-corporate font-display text-xs font-bold text-cyan-electric">
                        0{idx + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                        {point}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Nilai Inti (Core Values) */}
      <section className="bg-white py-20 text-slate-900 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal direction="up" className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-deep">
              <span className="h-1.5 w-6 bg-cyan-electric" />
              Core Values
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy-corporate sm:text-4xl">
              Nilai Inti PT Morris Megha Digital
            </h2>
          </Reveal>

          <StaggerGroup
            staggerDelay={0.09}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {coreValues.map((val, idx) => {
              const Icon = coreValueIcons[idx] || CheckCircle2;
              return (
                <StaggerItem key={val.title} direction="up" distance={18}>
                  <article className="consult-card group h-full p-7">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ice-surface text-navy-corporate transition-colors duration-300 group-hover:bg-navy-corporate group-hover:text-cyan-electric">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-navy-corporate">
                      {val.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {val.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
