"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Mail, Phone, Clock, MapPin } from "lucide-react";
import { MeghaLogo } from "@/components/brand/MeghaLogo";
import { siteConfig } from "@/lib/site-config";
import type { CompanySettings } from "@/lib/cms-store";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

export function Navbar({ company }: { company?: CompanySettings }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const address = company?.address || siteConfig.contact.address;
  const hours = company?.hours || siteConfig.contact.hours;
  const email = company?.email || siteConfig.contact.email;
  const phone = company?.phone || siteConfig.contact.phone;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* ConsultXP-style dark corporate utility topbar */}
      <div className="hidden border-b border-white/10 bg-navy-deep text-xs text-slate-300 lg:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-cyan-electric" aria-hidden="true" />
              <span className="max-w-xs truncate">{address}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-cyan-electric" aria-hidden="true" />
              <span>{hours}</span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-cyan-electric"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-electric" aria-hidden="true" />
              <span>{email}</span>
            </a>
            <span className="inline-flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-cyan-electric" aria-hidden="true" />
              <span>{phone}</span>
            </span>
          </div>
        </div>
      </div>

      {/* ConsultXP-style clean white corporate main navbar */}
      <div
        className={`border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? "shadow-md shadow-navy-deep/8" : ""
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Beranda PT Morris Megha Digital"
            className="shrink-0"
          >
            <MeghaLogo variant="light" className="h-10 w-auto" />
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 xl:gap-8 lg:flex"
          >
            {siteConfig.navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "text-navy-corporate"
                      : "text-slate-600 hover:text-navy-corporate"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-cyan-mid"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center lg:flex">
            <Link
              href="/kontak"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-navy-corporate px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-deep"
            >
              Konsultasi Gratis
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={
              mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy-corporate transition-colors hover:border-cyan-mid hover:text-cyan-deep lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.nav
              id="mobile-menu"
              aria-label="Navigasi mobile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
            >
              <div className="flex flex-col gap-1 px-6 py-5">
                {siteConfig.navLinks.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                        active
                          ? "bg-ice-surface text-navy-corporate"
                          : "text-slate-600 hover:bg-ice-surface hover:text-navy-corporate"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/kontak"
                  className="mt-3 inline-flex h-11 items-center justify-center rounded-lg bg-navy-corporate px-5 text-sm font-semibold text-white transition-colors hover:bg-cyan-deep"
                >
                  Konsultasi Gratis
                </Link>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
