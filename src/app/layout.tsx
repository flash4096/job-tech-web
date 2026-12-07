import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { COMPANY_INFO } from "@/content/jobtech";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${COMPANY_INFO.shortName} | Rekrutacja pracowników i legalizacja zatrudnienia`,
    template: `%s | ${COMPANY_INFO.shortName}`,
  },
  description:
    "Sprawdzeni pracownicy z Polski, UE i krajów trzecich oraz kompleksowa obsługa formalno-prawna zatrudnienia cudzoziemców. Siedziba w Szczecinie, działanie w całej Polsce.",
  metadataBase: new URL("https://jobtech.dockflow.duckdns.org"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: COMPANY_INFO.shortName,
    title: `${COMPANY_INFO.shortName} — Kadry techniczne i legalizacja zatrudnienia`,
    description:
      "Rekrutacja pracowników z krajów trzecich, Polski i UE oraz pełna obsługa formalno-prawna dla firm produkcyjnych, budowlanych i logistycznych.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0F1E33",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${plusJakarta.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#0F1E33] antialiased selection:bg-[#1D4ED8] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0F1E33] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-[#C2410C]"
        >
          Przejdź do treści głównej
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
