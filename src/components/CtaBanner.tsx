import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/content/jobtech";

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export function CtaBanner({
  title = "Potrzebujesz sprawdzonej kadry lub bezpiecznej legalizacji zatrudnienia?",
  description = "Opisz stanowiska i termin — przygotujemy niezobowiązującą wycenę oraz harmonogram rekrutacji dopasowany do Twojej firmy.",
}: CtaBannerProps) {
  return (
    <section
      id="cta-wycena"
      className="border-t border-[#DCE4EE] bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 rounded-2xl bg-[#0F1E33] p-8 text-white shadow-lg sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
              {COMPANY_INFO.shortName} · Szczecin i cała Polska
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <Link
              href="/kontakt"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#C2410C] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#9A3412] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Poproś o wycenę</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#334155] bg-[#162842] px-5 py-3 font-mono-code text-sm font-semibold text-white transition-colors hover:bg-[#1E3A5F] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
