"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { Preloader } from "@/components/layout/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import type { CompanySettings } from "@/lib/cms-store";

export function PublicShell({
  company,
  children,
}: {
  company: CompanySettings;
  children: ReactNode;
}) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <SmoothScrollProvider>
      <Preloader />
      <Navbar company={company} />
      <main>{children}</main>
      <Footer company={company} />
    </SmoothScrollProvider>
  );
}

