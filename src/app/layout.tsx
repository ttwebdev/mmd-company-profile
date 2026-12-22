import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { siteConfig } from "@/lib/site-config";
import { getCmsData } from "@/lib/cms-store";
import { PublicShell } from "@/components/layout/PublicShell";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.companyName} — ${siteConfig.brandName}`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.description,
  keywords: [
    "PT Morris Megha Digital",
    "Megha Digital",
    "AI Implementation",
    "Cyber Security",
    "Multimedia & Digital Development",
    "Transformasi Digital Indonesia",
    "Website Development",
    "App Development",
  ],
  authors: [{ name: siteConfig.companyName }],
  creator: siteConfig.companyName,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteConfig.url,
    siteName: siteConfig.companyName,
    title: `${siteConfig.companyName} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.companyName} — ${siteConfig.brandName}`,
    description: siteConfig.description,
  },
  icons: {
    icon: "/images/megha-digital-logo.svg",
    shortcut: "/images/megha-digital-logo.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#031326",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cms = await getCmsData();
  const rawGaId =
    cms.analytics.gaEnabled && cms.analytics.gaMeasurementId
      ? cms.analytics.gaMeasurementId
      : process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
  const gaId = /^G-[A-Z0-9]{4,20}$/i.test(rawGaId.trim())
    ? rawGaId.trim().toUpperCase()
    : "";

  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable}`}
    >
      <body className="bg-white text-slate-900 antialiased selection:bg-cyan-electric/25 selection:text-navy-corporate">
        <PublicShell company={cms.company}>{children}</PublicShell>
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
