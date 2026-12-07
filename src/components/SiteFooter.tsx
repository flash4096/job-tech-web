import Link from "next/link";
import { Building2, Clock, Mail, MapPin, Phone, Scale } from "lucide-react";
import { COMPANY_INFO, NAV_ITEMS } from "@/content/jobtech";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#1E293B] bg-[#0F1E33] text-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1D4ED8] text-xs font-extrabold tracking-wider text-white">
                JT
              </span>
              <div>
                <p className="text-base font-extrabold tracking-tight text-white">
                  {COMPANY_INFO.shortName}
                </p>
                <p className="text-xs text-[#94A3B8]">
                  Rekrutacja kadr i legalizacja zatrudnienia
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
              Zapewniamy firmom produkcyjnym, budowlanym i logistycznym sprawdzonych pracowników z Polski, UE oraz krajów trzecich wraz z kompleksową obsługą formalno-prawną.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex min-h-[44px] items-center gap-2.5 text-white transition-colors hover:text-[#93C5FD]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <span className="font-mono-code">{COMPANY_INFO.phone}</span>
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="flex min-h-[44px] items-center gap-2.5 text-white transition-colors hover:text-[#93C5FD]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-start gap-2.5 py-1 text-[#CBD5E1]">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <span>{COMPANY_INFO.officeHours}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#94A3B8]">
              Nawigacja (5 podstron)
            </h2>
            <ul className="mt-4 space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#E2E8F0] transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#243B55] bg-[#162842] p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#93C5FD]">
                <Scale className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Dane rejestrowe spółki (art. 206 § 1 KSH)</span>
              </div>
              <p className="mt-3 text-sm font-bold text-white">
                {COMPANY_INFO.fullName}
              </p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed text-[#CBD5E1]">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <div>
                    <dt className="inline font-semibold text-white">Adres siedziby: </dt>
                    <dd className="inline">{COMPANY_INFO.address}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <div>
                    <dt className="inline font-semibold text-white">Sąd rejestrowy: </dt>
                    <dd className="inline">{COMPANY_INFO.court}</dd>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-1.5 pt-1 sm:grid-cols-2">
                  <div>
                    <dt className="inline font-semibold text-white">KRS: </dt>
                    <dd className="inline font-mono-code">{COMPANY_INFO.krs}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-white">NIP: </dt>
                    <dd className="inline font-mono-code">{COMPANY_INFO.nip}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-white">REGON: </dt>
                    <dd className="inline font-mono-code">{COMPANY_INFO.regon}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-white">Kapitał zakładowy: </dt>
                    <dd className="inline font-mono-code">{COMPANY_INFO.capital}</dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#243B55] pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.fullName}. Wszelkie prawa zastrzeżone.
          </p>
          <p>{COMPANY_INFO.legalNote}</p>
        </div>
      </div>
    </footer>
  );
}
