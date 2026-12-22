import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { getCmsData } from "@/lib/cms-store";

export const metadata: Metadata = {
  title: "Portfolio — Karya & Studi Kasus",
  description:
    "Hasil nyata dari kolaborasi dan inovasi PT Morris Megha Digital di bidang AI Implementation, Cyber Security, Graphic Design, serta Web & App Development.",
};

export const dynamic = "force-dynamic";

export default async function PortofolioPage() {
  const cms = await getCmsData();

  return (
    <>
      <PageHeader
        breadcrumb="Portfolio"
        title="Hasil Nyata dari Kolaborasi dan Inovasi."
        description="Bukti pendekatan terintegrasi kami dalam menyelesaikan tantangan bisnis melalui AI, keamanan siber, desain grafis, dan pengembangan web serta aplikasi."
      />
      <PortfolioSection projects={cms.portfolio} />
      <CtaBand
        heading="Ingin Mencapai Dampak Serupa untuk Perusahaan Anda?"
        description="Jadwalkan konsultasi gratis bersama tim PT Morris Megha Digital untuk merancang solusi yang paling sesuai."
        primaryLabel="Mulai Konsultasi"
        primaryHref="/kontak"
        secondaryLabel="Lihat Layanan Kami"
        secondaryHref="/layanan"
      />
    </>
  );
}
