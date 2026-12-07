"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { COMPANY_INFO, NAV_ITEMS } from "@/content/jobtech";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE4EE] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          data-brand-logo="true"
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg py-1.5 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          aria-label="JOB-TECH sp. z o.o. — Strona główna"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F1E33] text-xs font-extrabold tracking-wider text-white transition-colors group-hover:bg-[#1D4ED8]">
            JT
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap text-base font-extrabold tracking-tight text-[#0F1E33]">
              JOB-TECH
            </span>
            <span className="whitespace-nowrap font-mono-code text-[11px] font-medium text-[#475569]">
              sp. z o.o.
            </span>
          </span>
        </Link>

        <nav aria-label="Nawigacja główna" className="hidden lg:flex lg:items-center lg:gap-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                  active
                    ? "bg-[#EFF4FA] text-[#1D4ED8]"
                    : "text-[#334155] hover:bg-[#F7F9FC] hover:text-[#0F1E33]"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex lg:shrink-0 lg:items-center lg:gap-3">
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 font-mono-code text-xs font-medium text-[#334155] transition-colors hover:bg-[#EFF4FA] hover:text-[#0F1E33] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <Phone className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
            <span>{COMPANY_INFO.phone}</span>
          </a>
          <Link
            href="/kontakt"
            className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg bg-[#C2410C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9A3412] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E33] focus-visible:ring-offset-2"
          >
            Bezpłatna wycena
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#DCE4EE] bg-white text-[#0F1E33] transition-colors hover:bg-[#EFF4FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#DCE4EE] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Menu mobilne" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-base font-semibold transition-colors ${
                    active ? "bg-[#EFF4FA] text-[#1D4ED8]" : "text-[#0F1E33] hover:bg-[#F7F9FC]"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#DCE4EE] pt-4">
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#DCE4EE] bg-[#F7F9FC] px-4 py-2.5 font-mono-code text-sm font-semibold text-[#0F1E33]"
            >
              <Phone className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <Link
              href="/kontakt"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#C2410C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#9A3412]"
            >
              Bezpłatna wycena
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
