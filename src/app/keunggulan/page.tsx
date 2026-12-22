import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Why Choose Us — Keunggulan Kami",
  description:
    "Lebih dari sekadar vendor IT. Pelajari 5 keunggulan utama dan 5 tahapan alur kerja profesional PT Morris Megha Digital.",
};

export default function KeunggulanPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Why Choose Us"
        title="Lebih dari Sekadar Vendor IT. Kami Adalah Mitra Pertumbuhan Anda."
        description="Nilai pembeda dan alur kerja terstruktur yang memastikan setiap inisiatif digital berjalan aman, terukur, dan berdampak."
      />
      <WhyChooseUsSection />
      <CtaBand
        heading="Siap Mengakselerasi Transformasi Digital Perusahaan Anda?"
        description="Diskusikan tantangan dan kebutuhan teknologi Anda bersama tim ahli kami untuk mendapatkan peta jalan solusi yang tepat."
        primaryLabel="Hubungi Tim Kami"
        primaryHref="/kontak"
        secondaryLabel="Lihat Portfolio"
        secondaryHref="/portofolio"
      />
    </>
  );
}
