import Link from "next/link";
import {
  BrainCircuit,
  ShieldCheck,
  Layers,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { HomeNewsPreview } from "@/components/sections/HomeNewsPreview";
import { CtaBand } from "@/components/sections/CtaBand";
import { getCmsData } from "@/lib/cms-store";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import {
  homeValueHighlights,
  servicePillars,
  type ServicePillarId,
} from "@/lib/site-config";

const pillarIcons: Record<ServicePillarId, typeof BrainCircuit> = {
  ai: BrainCircuit,
  security: ShieldCheck,
  multimedia: Layers,
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cms = await getCmsData();
  return (
    <>
      {/* Section 1: Hero Banner */}
      <HeroSection />

      {/* Section 2: Ringkasan Layanan (3 Pilar Utama) — ConsultXP Service Cards */}
      <section className="bg-white py-20 text-slate-900 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal direction="left" className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-deep">
                <span className="h-1.5 w-6 bg-cyan-electric" />
                3 Pilar Layanan Utama
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy-corporate sm:text-4xl">
                Solusi Teknologi Terpadu dalam Satu Atap
              </h2>
            </Reveal>

            <Reveal direction="right" delay={0.1}>
              <Link
                href="/layanan"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-navy-corporate px-6 text-sm font-semibold text-navy-corporate transition-colors hover:bg-navy-corporate hover:text-white"
              >
                Lihat Semua Layanan
              </Link>
            </Reveal>
          </div>

          <StaggerGroup
            staggerDelay={0.1}
            className="mt-12 grid gap-7 md:grid-cols-3"
          >
            {servicePillars.map((pillar) => {
              const Icon = pillarIcons[pillar.id];
              return (
                <StaggerItem key={pillar.id}>
                  <article className="consult-card group flex h-full flex-col justify-between p-8">
                    <div>
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-ice-surface text-navy-corporate transition-colors duration-300 group-hover:bg-navy-corporate group-hover:text-cyan-electric">
                        <Icon className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <h3 className="mt-6 font-display text-xl font-bold text-navy-corporate">
                        {pillar.shortTitle}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {pillar.homeSummary}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-slate-100 pt-5">
                      <Link
                        href={`/layanan?pilar=${pillar.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-corporate transition-colors group-hover:text-cyan-deep"
                      >
                        Pelajari Selengkapnya
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Section 3: Nilai Tambah Singkat — ConsultXP Feature-Box Split */}
      <section className="bg-ice-surface py-20 text-slate-900 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal direction="left" className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-deep">
                <span className="h-1.5 w-6 bg-cyan-electric" />
                Why Choose Us
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy-corporate sm:text-4xl">
                Mengapa Bisnis Memilih Morris Megha Digital?
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Kami bekerja sebagai mitra strategis jangka panjang yang
                memastikan setiap investasi teknologi perusahaan Anda terukur,
                aman, dan memberikan keunggulan kompetitif.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/keunggulan"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-navy-corporate px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-deep"
                >
                  Keunggulan &amp; Alur Kerja
                </Link>
                <Link
                  href="/portofolio"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-sm font-semibold text-navy-corporate transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-corporate"
                >
                  Lihat Portfolio
                </Link>
              </div>
            </Reveal>

            <StaggerGroup
              staggerDelay={0.1}
              className="space-y-5 lg:col-span-7"
            >
              {homeValueHighlights.map((item, idx) => (
                <StaggerItem key={item.title} direction="up" distance={18}>
                  <article className="consult-card flex items-start gap-5 p-7">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-corporate font-display text-sm font-bold text-cyan-electric">
                      0{idx + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-xl font-bold text-navy-corporate">
                          {item.title}
                        </h3>
                        <CheckCircle2
                          className="h-4 w-4 text-cyan-deep"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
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

      {/* Section 4: Latest News & Insights Preview */}
      <HomeNewsPreview articles={cms.news} />

      {/* Closing Banner */}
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
