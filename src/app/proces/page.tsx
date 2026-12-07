import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, HelpCircle } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { COMPANY_INFO, FAQ_ITEMS, PROCESS_STEPS } from "@/content/jobtech";

export const metadata: Metadata = {
  title: "Jak działamy",
  description: `4-etapowy proces rekrutacji i legalizacji zatrudnienia cudzoziemców w ${COMPANY_INFO.shortName}.`,
};

export default function ProcesPage() {
  return (
    <>
      <section id="proces-hero" className="border-b border-[#DCE4EE] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              Metodyka wdrożeń
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
              Cztery uporządkowane etapy od wyceny do gotowego zespołu na hali lub budowie.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#334155] sm:text-lg">
              Bez zgadywania i ukrytych kroków. Zanim rozpoczniemy rekrutację, znasz pełen harmonogram formalności, wymagane dokumenty po Twojej stronie oraz zakres opieki koordynatora.
            </p>
          </div>
        </div>
      </section>

      <section id="etapy-procesu" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-[#DCE4EE] bg-white p-6 shadow-xs sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F1E33] font-mono-code text-sm font-bold text-white">
                    {step.step}
                  </span>
                  <CheckCircle2 className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-[#0F1E33]">{step.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-[#DCE4EE] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
                Najczęstsze pytania
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0F1E33] sm:text-3xl">
                Pytania przed rozpoczęciem współpracy
              </h2>
            </div>
            <Link
              href="/kontakt"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              <span>Zadaj własne pytanie</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 space-y-4">
            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="group rounded-2xl border border-[#DCE4EE] bg-[#F7F9FC] transition-colors open:border-[#1D4ED8]/40 open:bg-white"
              >
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-bold text-[#0F1E33] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start gap-2.5">
                    <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                    <span>{item.q}</span>
                  </span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[#475569] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-5 pb-5 pl-12 text-sm leading-relaxed text-[#475569]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
