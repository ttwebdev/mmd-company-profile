"use client";

import Link from "next/link";
import { whyChooseUs, ourProcessSteps } from "@/lib/site-config";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function WhyChooseUsSection() {
  return (
    <>
      {/* 5 Keunggulan Utama — ConsultXP Feature Grid */}
      <section className="bg-white py-20 text-slate-900 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal
              direction="left"
              className="lg:sticky lg:top-32 lg:col-span-4"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-deep">
                <span className="h-1.5 w-6 bg-cyan-electric" />
                Keunggulan Kami
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy-corporate sm:text-4xl">
                Nilai Pembeda bagi Pertumbuhan Bisnis Anda
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Setiap proyek dirancang dengan integrasi menyeluruh, keamanan
                sejak awal, dan pendampingan penuh agar berdampak nyata bagi
                perusahaan Anda.
              </p>
              <div className="mt-7">
                <Link
                  href="/kontak"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-navy-corporate px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-deep"
                >
                  Konsultasi Gratis
                </Link>
              </div>
            </Reveal>

            <StaggerGroup
              staggerDelay={0.09}
              className="grid gap-6 sm:grid-cols-2 lg:col-span-8"
            >
              {whyChooseUs.map((item, idx) => (
                <StaggerItem
                  key={item.title}
                  direction="up"
                  distance={18}
                  className={idx === 4 ? "sm:col-span-2" : ""}
                >
                  <article className="consult-card flex h-full items-start gap-4 p-7">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-corporate font-display text-sm font-bold text-cyan-electric">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-navy-corporate">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Alur Kerja Kami (Our Process) — ConsultXP 5-Step Workflow */}
      <section className="bg-ice-surface py-20 text-slate-900 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal direction="up" className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-deep">
              <span className="h-1.5 w-6 bg-cyan-electric" />
              Our Process
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy-corporate sm:text-4xl">
              Alur Kerja Profesional Kami
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Lima tahapan terstruktur untuk memastikan setiap proyek selesai
              tepat waktu, aman, dan sesuai target bisnis.
            </p>
          </Reveal>

          <StaggerGroup
            staggerDelay={0.09}
            className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-5"
          >
            {ourProcessSteps.map((item) => (
              <StaggerItem key={item.step} direction="up" distance={20}>
                <article className="consult-card flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-corporate font-display text-sm font-bold text-cyan-electric">
                      {item.step}
                    </span>
                    <span className="h-1 w-8 rounded-full bg-cyan-electric/40" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-navy-corporate">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
