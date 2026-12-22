import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CtaBand } from "@/components/sections/CtaBand";
import type { ServicePillarId } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services — Layanan Kami",
  description:
    "Solusi teknologi komprehensif PT Morris Megha Digital: AI Implementation, Cyber Security, dan Multimedia & Digital Development.",
};

const VALID_PILLARS: ServicePillarId[] = ["ai", "security", "multimedia"];

export default async function LayananPage({
  searchParams,
}: {
  searchParams: Promise<{ pilar?: string }>;
}) {
  const params = await searchParams;
  const initialPillar: ServicePillarId = VALID_PILLARS.includes(
    params.pilar as ServicePillarId
  )
    ? (params.pilar as ServicePillarId)
    : "ai";

  return (
    <>
      <PageHeader
        breadcrumb="Services"
        title="Solusi Teknologi Komprehensif untuk Setiap Tahap Bisnis Anda"
        description="Kami merancang, mengamankan, dan mengembangkan infrastruktur digital yang mendorong pertumbuhan perusahaan."
      />
      <ServicesSection initialPillar={initialPillar} />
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
