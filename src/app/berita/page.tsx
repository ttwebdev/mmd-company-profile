import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { NewsSection } from "@/components/sections/NewsSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { getCmsData } from "@/lib/cms-store";

export const metadata: Metadata = {
  title: "News — Berita & Wawasan Teknologi",
  description:
    "Berita, wawasan strategis, dan artikel terbaru dari PT Morris Megha Digital seputar AI Implementation, Cyber Security, dan Multimedia & Digital Development.",
};

export const dynamic = "force-dynamic";

export default async function BeritaPage() {
  const cms = await getCmsData();

  return (
    <>
      <PageHeader
        breadcrumb="News"
        title="Berita, Wawasan & Tren Teknologi Digital."
        description="Artikel strategis dan pembaruan terbaru dari tim PT Morris Megha Digital mengenai implementasi AI, keamanan siber, dan pengembangan platform digital."
      />
      <NewsSection articles={cms.news} />
      <CtaBand
        heading="Ingin Mendiskusikan Topik Ini untuk Perusahaan Anda?"
        description="Konsultasikan strategi AI, keamanan siber, atau pengembangan platform digital bersama tim ahli PT Morris Megha Digital."
        primaryLabel="Hubungi Tim Kami"
        primaryHref="/kontak"
        secondaryLabel="Lihat Layanan Kami"
        secondaryHref="/layanan"
      />
    </>
  );
}
