import type { Metadata } from "next";
import { Building2, Clock, Mail, MapPin, Phone, Scale } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";
import { COMPANY_INFO, KONTAKT_COPY } from "@/content/jobtech";

export const metadata: Metadata = {
  title: "Kontakt",
  description: `Kontakt i bezpłatna wycena rekrutacji — ${COMPANY_INFO.fullName}, ${COMPANY_INFO.address}, tel. ${COMPANY_INFO.phone}.`,
};

interface KontaktPageProps {
  searchParams: Promise<{ typ?: string; skala?: string }>;
}

export default async function KontaktPage({ searchParams }: KontaktPageProps) {
  const params = await searchParams;

  return (
    <>
      <section id="kontakt-hero" className="border-b border-[#DCE4EE] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              {KONTAKT_COPY.eyebrow}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
              {KONTAKT_COPY.h1}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#334155] sm:text-lg">
              {KONTAKT_COPY.intro}
            </p>
          </div>
        </div>
      </section>

      <section id="kontakt-sekcja" className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="rounded-2xl border border-[#DCE4EE] bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                  <Scale className="h-4 w-4" aria-hidden="true" />
                  <span>Dane rejestrowe i kontaktowe</span>
                </div>

                <h2 className="mt-3 text-lg font-extrabold text-[#0F1E33]">
                  {COMPANY_INFO.fullName}
                </h2>

                <div className="mt-5 space-y-3 border-b border-[#DCE4EE] pb-5 text-sm">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="flex min-h-[44px] items-center gap-3 rounded-xl border border-[#DCE4EE] bg-[#F7F9FC] px-4 py-2.5 font-semibold text-[#0F1E33] transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF4FA]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#C2410C]" aria-hidden="true" />
                    <div>
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-[#475569]">
                        Telefon
                      </span>
                      <span className="font-mono-code text-sm font-bold">{COMPANY_INFO.phone}</span>
                    </div>
                  </a>

                  <a
                    href={COMPANY_INFO.emailHref}
                    className="flex min-h-[44px] items-center gap-3 rounded-xl border border-[#DCE4EE] bg-[#F7F9FC] px-4 py-2.5 font-semibold text-[#0F1E33] transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF4FA]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                    <div>
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-[#475569]">
                        E-mail
                      </span>
                      <span className="text-sm font-bold break-all">{COMPANY_INFO.email}</span>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 rounded-xl border border-[#DCE4EE] bg-[#F7F9FC] px-4 py-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                    <div>
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-[#475569]">
                        Godziny pracy biura
                      </span>
                      <span className="text-sm font-semibold text-[#0F1E33]">
                        {COMPANY_INFO.officeHours}
                      </span>
                    </div>
                  </div>
                </div>

                <dl className="mt-5 space-y-3 text-sm text-[#334155]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" aria-hidden="true" />
                    <div>
                      <dt className="font-bold text-[#0F1E33]">Adres siedziby</dt>
                      <dd>{COMPANY_INFO.address}</dd>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                    <div className="flex items-center justify-between rounded-lg bg-[#F7F9FC] px-3 py-2">
                      <div>
                        <dt className="text-xs font-semibold uppercase text-[#475569]">NIP</dt>
                        <dd className="font-mono-code font-bold text-[#0F1E33]">{COMPANY_INFO.nip}</dd>
                      </div>
                      <CopyButton value={COMPANY_INFO.nip} label="NIP" />
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-[#F7F9FC] px-3 py-2">
                      <div>
                        <dt className="text-xs font-semibold uppercase text-[#475569]">REGON</dt>
                        <dd className="font-mono-code font-bold text-[#0F1E33]">{COMPANY_INFO.regon}</dd>
                      </div>
                      <CopyButton value={COMPANY_INFO.regon} label="REGON" />
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-[#F7F9FC] px-3 py-2">
                      <div>
                        <dt className="text-xs font-semibold uppercase text-[#475569]">KRS</dt>
                        <dd className="font-mono-code font-bold text-[#0F1E33]">{COMPANY_INFO.krs}</dd>
                      </div>
                      <CopyButton value={COMPANY_INFO.krs} label="KRS" />
                    </div>
                    <div className="rounded-lg bg-[#F7F9FC] px-3 py-2">
                      <dt className="text-xs font-semibold uppercase text-[#475569]">Kapitał zakładowy</dt>
                      <dd className="font-mono-code font-bold text-[#0F1E33]">{COMPANY_INFO.capital}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 pt-1">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                    <div>
                      <dt className="font-bold text-[#0F1E33]">Sąd rejestrowy</dt>
                      <dd className="text-xs leading-relaxed text-[#475569]">{COMPANY_INFO.court}</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <ContactForm initialCategory={params.typ} initialScale={params.skala} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
