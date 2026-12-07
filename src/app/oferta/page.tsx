import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Ban, CheckCircle2, Sparkles } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { COMPANY_INFO, NOT_FOR_LIST, SERVICE_PILLARS } from "@/content/jobtech";

export const metadata: Metadata = {
  title: "Oferta",
  description: `Rekrutacja pracowników z krajów trzecich, Polski i UE oraz obsługa formalno-prawna — oferta ${COMPANY_INFO.shortName}.`,
};

export default function OfertaPage() {
  return (
    <>
      <section id="oferta-hero" className="border-b border-[#DCE4EE] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              Oferta dla biznesu
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
              Rekrutacja pracowników i pełna legalizacja zatrudnienia pod jednym dachem.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#334155] sm:text-lg">
              Wybierz pojedynczy moduł — na przykład samą obsługę formalno-prawną — albo zleć nam całościowe pozyskanie i wdrożenie zespołów produkcyjnych, budowlanych lub logistycznych.
            </p>
          </div>
        </div>
      </section>

      <section id="filary-oferty" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {SERVICE_PILLARS.map((pillar, index) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="rounded-2xl border border-[#DCE4EE] bg-white p-6 shadow-xs sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-code text-xs font-bold text-[#C2410C]">
                      0{index + 1}
                    </span>
                    <span className="rounded-full bg-[#EFF4FA] px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
                      {pillar.badge}
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl font-extrabold text-[#0F1E33]">{pillar.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {pillar.summary}
                  </p>
                  <div className="mt-5 rounded-xl border border-[#DCE4EE] bg-[#F7F9FC] p-4 text-xs">
                    <p className="font-bold text-[#0F1E33]">Najlepsze dopasowanie:</p>
                    <p className="mt-1 text-[#475569]">{pillar.idealFor}</p>
                    <p className="mt-3 font-bold text-[#0F1E33]">Harmonogram:</p>
                    <p className="mt-1 text-[#475569]">{pillar.timeline}</p>
                  </div>
                </div>

                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#475569]">
                      Co otrzymujesz w ramach usługi
                    </h3>
                    <ul className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {pillar.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border border-[#DCE4EE] bg-[#F7F9FC] p-4 text-sm text-[#0F1E33]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t border-[#DCE4EE] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-[#475569]">
                      Wycenę przygotowujemy indywidualnie pod stanowiska i skalę zespołu.
                    </span>
                    <Link
                      href={`/kontakt?typ=${encodeURIComponent(pillar.category)}`}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#C2410C] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#9A3412]"
                    >
                      <span>Wyceń: {pillar.title}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}

          <article
            id="inne-projekty"
            className="rounded-2xl border border-dashed border-[#94A3B8] bg-[#EFF4FA] p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Projekty dedykowane (Inne)</span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-[#0F1E33]">
                  Nietypowy projekt kadrowy lub mieszany zespół?
                </h2>
                <p className="mt-2 text-sm text-[#334155]">
                  Łączymy rekrutację z Polski i krajów trzecich w ramach jednego harmonogramu albo przejmujemy obsługę dokumentacji dla przejmowanego zakładu.
                </p>
              </div>
              <Link
                href={`/kontakt?typ=${encodeURIComponent("Inne")}`}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F1E33] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E3A8A]"
              >
                <span>Opisz projekt indywidualny</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section id="granice-wspolpracy" className="border-t border-[#DCE4EE] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#DCE4EE] bg-[#F7F9FC] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0F1E33]">
              Czego nie realizujemy w JOB-TECH sp. z o.o.
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#334155]">
              {NOT_FOR_LIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Ban className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
