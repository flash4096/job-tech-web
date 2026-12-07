import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { ABOUT_VALUES, COMPANY_INFO } from "@/content/jobtech";

export const metadata: Metadata = {
  title: "O nas",
  description: `Poznaj ${COMPANY_INFO.fullName} ze Szczecina — standardy rekrutacji, dane rejestrowe KRS i odpowiedzialność formalno-prawna.`,
};

export default function AboutPage() {
  return (
    <>
      <section id="o-nas-hero" className="border-b border-[#DCE4EE] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              O spółce · Szczecin
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
              Partner kadrowy oparty na twardym prawie i realiach przemysłowych.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#334155] sm:text-lg">
              {COMPANY_INFO.fullName} działa z siedzibą w Szczecinie, wspierając zakłady produkcyjne, firmy budowlane oraz centra logistyczne na terenie całej Polski. Łączymy rekrutację techniczną z pełnym zapleczem legalizacji pobytu i pracy cudzoziemców.
            </p>
          </div>
        </div>
      </section>

      <section id="wartosci" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ABOUT_VALUES.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-[#DCE4EE] bg-white p-6 shadow-xs sm:p-7"
              >
                <ShieldCheck className="h-6 w-6 text-[#1D4ED8]" aria-hidden="true" />
                <h2 className="mt-4 text-lg font-bold text-[#0F1E33]">{val.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{val.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="transparentnosc-krs" className="border-t border-[#DCE4EE] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
                Weryfikacja B2B
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0F1E33] sm:text-3xl">
                Dlaczego firmy stawiają na współpracę ze spółką wpisaną do KRS
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                W branży rekrutacji i legalizacji zatrudnienia zaufanie zaczyna się od weryfikowalnych danych rejestrowych i jasnej odpowiedzialności. Przed podpisaniem umowy możesz sprawdzić wszystkie nasze dane bezpośrednio w Krajowym Rejestrze Sądowym.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-[#334155]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Przejrzyste warunki rozliczeń i jasny harmonogram przed startem rekrutacji.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Bezpośredni kontakt z zespołem w Szczecinie w godzinach {COMPANY_INFO.officeHours}.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Dokumentacja przygotowana zgodnie z wymogami Kodeksu pracy i ustawy o promocji zatrudnienia.</span>
                </li>
              </ul>
              <div className="mt-7">
                <Link
                  href="/oferta"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E3A8A]"
                >
                  <span>Przejdź do szczegółowej oferty</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#DCE4EE] bg-[#F7F9FC] p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>Metryka rejestrowa spółki</span>
                </div>
                <p className="mt-3 text-base font-extrabold text-[#0F1E33]">{COMPANY_INFO.fullName}</p>
                <dl className="mt-4 divide-y divide-[#DCE4EE] text-sm">
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                    <dt className="font-semibold text-[#475569]">Adres siedziby</dt>
                    <dd className="flex items-center gap-1.5 font-medium text-[#0F1E33]">
                      <MapPin className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />
                      <span>{COMPANY_INFO.address}</span>
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                    <dt className="font-semibold text-[#475569]">NIP</dt>
                    <dd className="font-mono-code font-semibold text-[#0F1E33]">{COMPANY_INFO.nip}</dd>
                  </div>
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                    <dt className="font-semibold text-[#475569]">REGON</dt>
                    <dd className="font-mono-code font-semibold text-[#0F1E33]">{COMPANY_INFO.regon}</dd>
                  </div>
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                    <dt className="font-semibold text-[#475569]">KRS</dt>
                    <dd className="font-mono-code font-semibold text-[#0F1E33]">{COMPANY_INFO.krs}</dd>
                  </div>
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                    <dt className="font-semibold text-[#475569]">Kapitał zakładowy</dt>
                    <dd className="font-mono-code font-semibold text-[#0F1E33]">{COMPANY_INFO.capital}</dd>
                  </div>
                  <div className="py-3">
                    <dt className="font-semibold text-[#475569]">Sąd rejestrowy</dt>
                    <dd className="mt-1 font-medium text-[#0F1E33]">{COMPANY_INFO.court}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
