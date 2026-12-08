import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  Factory,
  FileCheck2,
  Globe2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { WorkforceConfigurator } from "@/components/WorkforceConfigurator";
import {
  COMPANY_INFO,
  NOT_FOR_LIST,
  PROCESS_STEPS,
  SECTORS,
  SERVICE_PILLARS,
} from "@/content/jobtech";

export default function HomePage() {
  return (
    <>
      <section
        id="hero"
        className="relative overflow-hidden border-b border-[#DCE4EE] bg-white py-14 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE4EE] bg-[#EFF4FA] px-3.5 py-1.5 text-xs font-semibold text-[#1E3A8A]">
                <ShieldCheck className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>Dla firm produkcyjnych, budowlanych i logistycznych w Polsce</span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-5xl sm:leading-[1.12]">
                Sprawdzeni pracownicy i legalne zatrudnienie bez przestojów na Twoim zakładzie.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
                Braki kadrowe i zawiłe procedury urzędowe zatrzymują kontrakty.{" "}
                <strong className="font-semibold text-[#0F1E33]">{COMPANY_INFO.shortName}</strong>{" "}
                rekrutuje zweryfikowanych fachowców z Polski, UE oraz krajów trzecich i prowadzi pełną obsługę formalno-prawną od zezwoleń po start na stanowisku.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href="/kontakt"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#9A3412] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E33] focus-visible:ring-offset-2"
                >
                  <span>Zamów bezpłatną wycenę</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/oferta"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F1E33] transition-colors hover:bg-[#EFF4FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  Zobacz zakres oferty
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#DCE4EE] pt-6 text-xs text-[#475569] sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Polska spółka z o.o. (KRS {COMPANY_INFO.krs})</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Zgodność z wymogami PIP i Straży Granicznej</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Siedziba w Szczecinie, wsparcie w całej Polsce</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-video border border-[#DCE4EE]">
                <Image src="/images/hero_v2.png" alt="Zespół specjalistów" fill className="object-cover" priority />
              </div>
              <div className="rounded-2xl border border-[#DCE4EE] bg-[#0F1E33] p-6 text-white shadow-xl sm:p-8">
                <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                  Model współpracy JOB-TECH
                </span>
                <h2 className="mt-2 text-xl font-bold">
                  Trzy filary bezpieczeństwa kadrowego
                </h2>
                <ul className="mt-6 space-y-4">
                  <li className="flex items-start gap-3.5 rounded-xl border border-[#243B55] bg-[#162842] p-4">
                    <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-white">Pracownicy z krajów trzecich</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                        Weryfikacja kwalifikacji przed przyjazdem, komplet zezwoleń i organizacja wdrożenia.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5 rounded-xl border border-[#243B55] bg-[#162842] p-4">
                    <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-white">Pracownicy z Polski i UE</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                        Szybkie uzupełnienie brygad technicznych bez długich procedur wizowych.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5 rounded-xl border border-[#243B55] bg-[#162842] p-4">
                    <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-white">Obsługa formalno-prawna</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                        Oświadczenia, zezwolenia typ A, karty pobytu i nadzór nad terminami w urzędach.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="uslugi" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              Obszary wsparcia
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F1E33] sm:text-3xl">
              Rozwiązania dopasowane do tempa Twoich kontraktów
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Każdy przestój linii produkcyjnej lub opóźnienie na budowie generuje realne straty. Dobieramy ścieżkę pozyskania pracowników do Twojego harmonogramu.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SERVICE_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE4EE] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#EFF4FA] px-3 py-1 font-mono-code text-xs font-semibold text-[#1E3A8A]">
                    {pillar.badge}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-[#0F1E33]">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{pillar.summary}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-[#DCE4EE] pt-4 text-sm text-[#334155]">
                    {pillar.deliverables.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4">
                  <Link
                    href={`/kontakt?typ=${encodeURIComponent(pillar.category)}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F7F9FC] px-4 py-2.5 text-sm font-semibold text-[#0F1E33] transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF4FA] hover:text-[#1D4ED8]"
                  >
                    <span>Zapytaj o ten wariant</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="konfigurator" className="border-y border-[#DCE4EE] bg-[#EFF4FA] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <WorkforceConfigurator />
        </div>
      </section>

      <section id="sektory" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Specjalizacje branżowe
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F1E33] sm:text-3xl">
                Dla jakich branż rekrutujemy najczęściej
              </h2>
            </div>
            <Link
              href="/proces"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              <span>Zobacz przebieg procesu w 4 krokach</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((sector) => {
              const imageSrc =
                sector.title === "Produkcja przemysłowa" ? "/images/production_v2.png" :
                sector.title === "Budownictwo i montaże" ? "/images/construction_v2.png" :
                sector.title === "Logistyka i magazyny" ? "/images/logistics_v2.png" :
                "/images/production_v2.png";

              return (
              <div
                key={sector.title}
                className="overflow-hidden rounded-2xl border border-[#DCE4EE] bg-white flex flex-col"
              >
                <div className="relative h-48 w-full">
                  <Image src={imageSrc} alt={sector.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" />
                </div>
                <div className="p-6 flex-1">
                  <Factory className="h-6 w-6 text-[#C2410C]" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold text-[#0F1E33]">{sector.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{sector.description}</p>
                </div>
              </div>
            )})}
          </div>
        </div>
      </section>

      <section id="proces-skrot" className="border-t border-[#DCE4EE] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Przejrzyste zasady
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F1E33] sm:text-3xl">
                Jak pracujemy od pierwszego telefonu do startu brygady
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PROCESS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl border border-[#DCE4EE] bg-[#F7F9FC] p-5"
                  >
                    <span className="font-mono-code text-xs font-bold text-[#C2410C]">
                      ETAP {item.step}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-[#0F1E33]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="relative overflow-hidden rounded-2xl shadow-sm aspect-video border border-[#DCE4EE]">
                <Image src="/images/legal_support_v2.png" alt="Obsługa formalno-prawna" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
              </div>
              <div className="flex-1 rounded-2xl border border-[#DCE4EE] bg-[#F7F9FC] p-6 sm:p-8">
                <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
                  Uczciwe postawienie sprawy
                </span>
                <h2 className="mt-2 text-xl font-bold text-[#0F1E33]">
                  Kiedy nasza oferta nie jest dla Ciebie
                </h2>
                <p className="mt-2 text-sm text-[#475569]">
                  Szanujemy Twój czas i bezpieczeństwo prawne obu stron. Nie podejmujemy współpracy w poniższych przypadkach:
                </p>
                <ul className="mt-5 space-y-3.5 text-sm text-[#334155]">
                  {NOT_FOR_LIST.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Ban className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-[#DCE4EE] pt-5">
                  <Link
                    href="/o-nas"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:underline"
                  >
                    <span>Poznaj standardy JOB-TECH sp. z o.o.</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
