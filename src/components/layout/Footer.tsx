import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { MeghaLogo } from "@/components/brand/MeghaLogo";
import { servicePillars, siteConfig } from "@/lib/site-config";
import type { CompanySettings } from "@/lib/cms-store";

export function Footer({ company }: { company?: CompanySettings }) {
  const description = company?.description || siteConfig.description;
  const tagline = company?.tagline || siteConfig.tagline;
  const address = company?.address || siteConfig.contact.address;
  const email = company?.email || siteConfig.contact.email;
  const phone = company?.phone || siteConfig.contact.phone;
  const hours = company?.hours || siteConfig.contact.hours;
  const companyName = company?.companyName || siteConfig.companyName;
  return (
    <footer className="border-t border-white/10 bg-navy-deep text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        {/* ConsultXP 4-column corporate footer */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" aria-label="Beranda PT Morris Megha Digital">
              <MeghaLogo variant="dark" className="h-10 w-auto" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {description}
            </p>
            <p className="mt-4 text-xs font-medium text-cyan-electric/90">
              {tagline}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white">
              Tautan Cepat
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-cyan-electric"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">
              Layanan Kami
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {servicePillars.map((pillar) => (
                <li key={pillar.id}>
                  <Link
                    href={`/layanan?pilar=${pillar.id}`}
                    className="text-slate-400 transition-colors hover:text-cyan-electric"
                  >
                    {pillar.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/kontak"
                  className="text-cyan-electric transition-colors hover:text-white"
                >
                  Konsultasi Gratis
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">
              Kontak Resmi
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-electric" aria-hidden="true" />
                <span className="leading-relaxed">{address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-cyan-electric" aria-hidden="true" />
                <a
                  href={`mailto:${email}`}
                  className="transition-colors hover:text-cyan-electric"
                >
                  {email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-cyan-electric" aria-hidden="true" />
                <span>{phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-cyan-electric" aria-hidden="true" />
                <span>{hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {companyName}. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/" className="hover:text-cyan-electric">
              Home
            </Link>
            <Link href="/tentang-kami" className="hover:text-cyan-electric">
              About Us
            </Link>
            <Link href="/layanan" className="hover:text-cyan-electric">
              Services
            </Link>
            <Link href="/portofolio" className="hover:text-cyan-electric">
              Portfolio
            </Link>
            <Link href="/kontak" className="hover:text-cyan-electric">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
