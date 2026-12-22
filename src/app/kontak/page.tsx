import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";
import { getCmsData } from "@/lib/cms-store";

export const metadata: Metadata = {
  title: "Contact Us — Hubungi Kami",
  description:
    "Mari wujudkan proyek digital Anda berikutnya bersama PT Morris Megha Digital. Jadwalkan konsultasi gratis bersama tim ahli kami.",
};

export const dynamic = "force-dynamic";

export default async function KontakPage({
  searchParams,
}: {
  searchParams: Promise<{ layanan?: string }>;
}) {
  const [params, cms] = await Promise.all([searchParams, getCmsData()]);

  return (
    <>
      <PageHeader
        breadcrumb="Contact Us"
        title="Mari Wujudkan Proyek Digital Anda Berikutnya."
        description="Punya pertanyaan seputar layanan kami atau ingin mendiskusikan kebutuhan khusus perusahaan? Tim kami siap membantu."
      />
      <ContactSection initialService={params.layanan} company={cms.company} />
    </>
  );
}
