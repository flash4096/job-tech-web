"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck, Users } from "lucide-react";
import { CONTACT_CATEGORIES, type ContactCategory } from "@/content/jobtech";

interface TrackSpec {
  category: ContactCategory;
  shortTitle: string;
  leadTime: string;
  documents: string;
  coordinatorSupport: string;
  summary: string;
}

const TRACK_SPECS: Record<ContactCategory, TrackSpec> = {
  "Pracownicy z krajów trzecich": {
    category: "Pracownicy z krajów trzecich",
    shortTitle: "Rekrutacja spoza UE + legalizacja",
    leadTime: "Harmonogram zależny od kraju pochodzenia i procedury wizowej",
    documents: "Zezwolenie na pracę typ A / oświadczenie, wsparcie wizowe i karty pobytu",
    coordinatorSupport: "Selekcja przed przyjazdem, zakwaterowanie i wdrożenie dwujęzyczne",
    summary: "Optymalne przy planowaniu stałych brygad produkcyjnych, spawalniczych, budowlanych i magazynowych.",
  },
  "Pracownicy z Polski i UE": {
    category: "Pracownicy z Polski i UE",
    shortTitle: "Szybkie wzmocnienie z rynku krajowego i UE",
    leadTime: "Start bez procedur wizowych — najkrótsza ścieżka wdrożenia",
    documents: "Komplet badań lekarskich, szkolenia BHP oraz weryfikacja uprawnień UDT/SEP",
    coordinatorSupport: "Selekcja techniczna pod konkretne wymagania stanowiskowe",
    summary: "Najlepsze rozwiązanie przy nagłych brakach zmianowych i pilnych terminach kontraktowych.",
  },
  "Obsługa formalno-prawna": {
    category: "Obsługa formalno-prawna",
    shortTitle: "Legalizacja pobytu, zezwolenia i audyt HR",
    leadTime: "Bieżące przejęcie spraw i pilnowanie ustawowych terminów",
    documents: "Oświadczenia, zezwolenia na pracę, karty pobytu, zgłoszenia ZUS/PUP",
    coordinatorSupport: "Ochrona przed błędami przy kontrolach PIP i Straży Granicznej",
    summary: "Dla firm, które mają już kandydatów lub zatrudniają cudzoziemców i potrzebują bezpiecznego wsparcia prawnego.",
  },
  Inne: {
    category: "Inne",
    shortTitle: "Indywidualny model współpracy B2B",
    leadTime: "Ustalany wspólnie po rozmowie o specyfice projektu",
    documents: "Zakres dokumentacji dopasowany do wybranego modelu",
    coordinatorSupport: "Dedykowany opiekun po stronie JOB-TECH sp. z o.o.",
    summary: "Projekty niestandardowe, mieszane zespoły lub konsultacje przed otwarciem nowego zakładu.",
  },
};

const TEAM_SIZES = ["1–5 osób", "6–15 osób", "16–30 osób", "30+ osób"] as const;

export function WorkforceConfigurator() {
  const [selectedCategory, setSelectedCategory] = useState<ContactCategory>("Pracownicy z krajów trzecich");
  const [teamSize, setTeamSize] = useState<string>("6–15 osób");

  const activeSpec = TRACK_SPECS[selectedCategory];
  const prefillParams = new URLSearchParams({
    typ: selectedCategory,
    skala: teamSize,
  }).toString();

  return (
    <div className="rounded-2xl border border-[#DCE4EE] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-2 border-b border-[#DCE4EE] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
            Konfigurator zapotrzebowania
          </span>
          <h3 className="mt-1 text-xl font-bold text-[#0F1E33]">
            Sprawdź ścieżkę rekrutacji dla Twojego zakładu
          </h3>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#EFF4FA] px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Niezobowiązująca wycena
        </span>
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <p className="text-sm font-semibold text-[#0F1E33]">1. Kogo szukasz?</p>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {CONTACT_CATEGORIES.map((category) => {
              const selected = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selected}
                  className={`flex min-h-[46px] cursor-pointer items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    selected
                      ? "border-[#1D4ED8] bg-[#EFF4FA] text-[#1E3A8A] shadow-xs"
                      : "border-[#DCE4EE] bg-[#F7F9FC] text-[#334155] hover:border-[#94A3B8] hover:bg-white"
                  }`}
                >
                  <span>{category}</span>
                  {selected && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-[#0F1E33]">2. Szacowana skala zapotrzebowania</p>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {TEAM_SIZES.map((size) => {
              const selected = size === teamSize;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setTeamSize(size)}
                  aria-pressed={selected}
                  className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-2 text-center font-mono-code text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    selected
                      ? "border-[#0F1E33] bg-[#0F1E33] text-white"
                      : "border-[#DCE4EE] bg-white text-[#334155] hover:border-[#94A3B8]"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE4EE] bg-[#F7F9FC] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-bold text-[#0F1E33]">{activeSpec.shortTitle}</h4>
            <span className="font-mono-code text-xs font-semibold text-[#C2410C]">
              Skala: {teamSize}
            </span>
          </div>
          <p className="mt-2 text-sm text-[#475569]">{activeSpec.summary}</p>
          <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[#DCE4EE] pt-4 text-xs sm:grid-cols-3">
            <div className="flex items-start gap-2">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
              <div>
                <dt className="font-bold text-[#0F1E33]">Czas realizacji</dt>
                <dd className="mt-0.5 text-[#475569]">{activeSpec.leadTime}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
              <div>
                <dt className="font-bold text-[#0F1E33]">Dokumentacja</dt>
                <dd className="mt-0.5 text-[#475569]">{activeSpec.documents}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
              <div>
                <dt className="font-bold text-[#0F1E33]">Wsparcie na miejscu</dt>
                <dd className="mt-0.5 text-[#475569]">{activeSpec.coordinatorSupport}</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#475569]">
            Wybrana opcja zostanie automatycznie podstawiona w formularzu kontaktowym.
          </p>
          <Link
            href={`/kontakt?${prefillParams}`}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#C2410C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9A3412] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E33] focus-visible:ring-offset-2"
          >
            <span>Przygotuj wycenę dla tej opcji</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
