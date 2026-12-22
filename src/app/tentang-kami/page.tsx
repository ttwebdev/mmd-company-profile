import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "About Us — Tentang Kami",
  description:
    "Mengenal lebih dekat PT Morris Megha Digital — visi, misi, nilai inti, dan komitmen kami dalam mendorong kemajuan bisnis di era digital.",
};

export default function TentangKamiPage() {
  return (
    <>
      <PageHeader
        breadcrumb="About Us"
        title="Inovasi yang Cerdas. Sistem yang Aman. Pengalaman yang Berkesan."
        description="Mengenal lebih dekat PT Morris Megha Digital dan komitmen kami dalam mendorong kemajuan bisnis di era digital."
      />
      <AboutSection />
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
