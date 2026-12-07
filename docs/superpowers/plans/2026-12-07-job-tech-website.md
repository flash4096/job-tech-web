# JOB-TECH sp. z o.o. Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy to Dokploy (`https://jobtech.dockflow.duckdns.org`) a complete, conversion-focused, 5-page Polish corporate website for **JOB-TECH SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ** matching every legal, contact, and structural requirement in `note1.md` and `note2.md`.

**Architecture:** Next.js App Router (TypeScript, Server Components by default, Client Components only for interactive forms, mobile navigation, and the workforce planning configurator) styled with Tailwind CSS and custom Baltic Industrial design tokens (`Plus Jakarta Sans` + `IBM Plex Mono` with `latin-ext` Polish diacritic support). A single centralized data/copy module (`src/content/jobtech.ts`) enforces DRY across all 5 routes (`/`, `/o-nas`, `/oferta`, `/proces`, `/kontakt`) and the persistent art. 206 § 1 KSH footer. Contact submissions route to a validated Next.js API Route (`POST /api/contact`).

**Tech Stack:** Next.js 15 (App Router, `output: 'standalone'`), React 19, TypeScript, Tailwind CSS v4, Lucide React icons, Docker + Dokploy + Traefik (`dokploy-network`), `pytest` + Python/Chrome 158 CDP visual QA.

**Spec:** `/micro_home/Workspace/HIGH_PRIORITY/piotr_second/note1.md` & `/micro_home/Workspace/HIGH_PRIORITY/piotr_second/note2.md`

## Global Constraints

- Exact company name: `JOB-TECH SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ` (short form `JOB-TECH sp. z o.o.` where noted in `note1.md`)
- Registered address: `ul. Harnasiów 10A, 71-018 Szczecin`
- `NIP`: `8522740444`, `REGON`: `546211547`, `KRS`: `0001280044`
- Registry court: `Sąd Rejonowy Szczecin-Centrum w Szczecinie, XIII Wydział Gospodarczy Krajowego Rejestru Sądowego`
- Share capital: `5 000,00 PLN`
- Phone: `+48 791 098 128`, Email: `hydrogen@locustech.pl`, Office hours: `Poniedziałek – Piątek, 8:00 – 16:00`
- Exactly 5 subpages with persistent footer containing full art. 206 § 1 KSH legal disclosures on every subpage:
  1. `/` (Start)
  2. `/o-nas` (O nas)
  3. `/oferta` (Oferta)
  4. `/proces` (Jak działamy)
  5. `/kontakt` (Kontakt — Section 5)
- Contact form fields on `/kontakt`:
  - `Imię i nazwisko / Nazwa firmy`
  - `Adres e-mail`
  - `Numer telefonu`
  - `Kogo szukasz?` dropdown options: `Pracownicy z krajów trzecich`, `Pracownicy z Polski i UE`, `Obsługa formalno-prawna`, `Inne`
  - `Treść wiadomości` (placeholder mentioning liczba poszukiwanych osób, stanowiska, planowany termin)
  - RODO checkbox with exact consent text from `note1.md`
  - Submit button: `Wyślij zapytanie`
- Language: 100% Polish (`lang="pl"`), natural Polish business register, no fabricated stats or client testimonials (Honest over sensational — Copywriting skill rule 6), no `.gitignore` or `.env` mutations (System Rule 2), no local `npm run build` / `next dev` / `npx` test runners (System Rule 9).

## Review Focus

- Missing or mismatched KRS/NIP/REGON/Sąd/Kapitał numbers on any of the 5 pages or footer -> pinned in `tests/test_website_spec.py`
- Unchecked RODO consent or invalid email/empty name accepted by `POST /api/contact` -> pinned in API validation unit & live tests
- Polish diacritics (`ą ć ę ł ń ó ś ź ż`) corrupted or font missing `latin-ext` -> verified in `layout.tsx` test + Chrome visual QA
- Horizontal overflow or 2-line nav wrap on `320px`, `390px`, `768px`, `1440px` viewports -> verified via Chrome 158 CDP RedTeam QA script
- Telegram WebApp / mobile safe-area clipping or touch target < 44px on contact form and mobile menu -> verified via Chrome 158 CDP & CSS inspection

---

### Task 1: TDD Spec & Validation Test Suite (RED)

**Files:**
- Create: `tests/test_website_spec.py`
- Create: `tests/test_contact_validation.py`

**Interfaces:**
- Produces: Failing `pytest` test suite checking:
  - Presence and structure of all 5 routes (`/`, `/o-nas`, `/oferta`, `/proces`, `/kontakt`)
  - Exact KRS/NIP/REGON/KRS court/share capital/address/phone/email/hours in centralized content & Footer component
  - Exact Section 5 H1, intro copy, form labels, select options, RODO checkbox text, and submit button text
  - Contact validation logic (valid payload accepted, missing RODO rejected, invalid email rejected, empty name/message rejected, invalid category rejected)
  - Copywriting hygiene (zero English template placeholders like "Lorem ipsum", "Submit", "Learn More")

- [ ] **Step 1:** Write `tests/test_website_spec.py` and `tests/test_contact_validation.py`
- [ ] **Step 2:** Run `pytest -v` and confirm RED (failing because implementation files do not exist yet)

### Task 2: Centralized Domain Data, Validation & Next.js Foundation (GREEN)

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.mjs`
- Create: `src/app/globals.css`
- Create: `src/content/jobtech.ts`
- Create: `src/lib/contact-validation.ts`

**Interfaces:**
- Produces:
  - `COMPANY_INFO` (all exact KRS/contact constants from `note1.md` / `note2.md`)
  - `NAV_ITEMS` (5 routes: `/`, `/o-nas`, `/oferta`, `/proces`, `/kontakt`)
  - `CONTACT_CATEGORIES` (`Pracownicy z krajów trzecich`, `Pracownicy z Polski i UE`, `Obsługa formalno-prawna`, `Inne`)
  - `validateContactPayload(input: unknown): ValidationResult`

- [ ] **Step 1:** Create project config, Tailwind CSS tokens, `src/content/jobtech.ts`, and `src/lib/contact-validation.ts`
- [ ] **Step 2:** Install npm dependencies cleanly (`npm install --no-audit --no-fund`)
- [ ] **Step 3:** Run `pytest tests/test_website_spec.py tests/test_contact_validation.py -v`

### Task 3: Shared Layout, Navigation, KSH Footer & Interactive Components

**Files:**
- Create: `src/app/layout.tsx`
- Create: `src/components/SiteHeader.tsx`
- Create: `src/components/SiteFooter.tsx`
- Create: `src/components/WorkforceConfigurator.tsx`
- Create: `src/components/ContactForm.tsx`
- Create: `src/components/CtaBanner.tsx`

- [ ] **Step 1:** Implement `SiteHeader` (single-row sticky nav, `whitespace-nowrap`, accessible mobile drawer, safe-area aware) and `SiteFooter` (full art. 206 § 1 KSH disclosures)
- [ ] **Step 2:** Implement `WorkforceConfigurator` (interactive timeline & legal steps preview linking directly to `/kontakt?typ=...`) and `ContactForm` (exact fields from `note1.md`, inline error messages, loading & confirmation state)
- [ ] **Step 3:** Implement `src/app/api/contact/route.ts` and `src/app/api/health/route.ts`

### Task 4: Implement All 5 Polish Pages + SEO/Metadata

**Files:**
- Create: `src/app/page.tsx` (`/`)
- Create: `src/app/o-nas/page.tsx` (`/o-nas`)
- Create: `src/app/oferta/page.tsx` (`/oferta`)
- Create: `src/app/proces/page.tsx` (`/proces`)
- Create: `src/app/kontakt/page.tsx` (`/kontakt`)
- Create: `src/app/sitemap.ts`
- Create: `src/app/robots.ts`

- [ ] **Step 1:** Implement all 5 routes using MECLABS TO/BY/FOR, Kahneman loss-aversion, and Radical Honesty ("Dla kogo to NIE jest") copywriting in idiomatic Polish
- [ ] **Step 2:** Run `pytest -v` and verify all static/spec/validation tests PASS (GREEN)

### Task 5: Containerization, Git Repository & Dokploy Deployment

**Files:**
- Create: `Dockerfile`
- Create: `docker-compose.yml`
- Create: `README.md`

- [ ] **Step 1:** Initialize Git repo (`git init -b main`), create GitHub repository `flash4096/job-tech-web` via `gh repo create`, commit and push
- [ ] **Step 2:** Register project & compose stack in Dokploy (`http://127.0.0.1:3000/api/...`) with Traefik labels for `jobtech.dockflow.duckdns.org` (HTTPS Let's Encrypt + HTTP), build and deploy via Dokploy
- [ ] **Step 3:** Verify `https://jobtech.dockflow.duckdns.org` (and fallback HTTP check) returns HTTP 200 across all 5 routes

### Task 6: Live E2E Autotests, Chrome 158 CDP Visual QA & UX/UI Enhancement Loop

**Files:**
- Create: `tests/test_live_e2e.py`
- Create: `scripts/chrome_visual_qa.py`

- [ ] **Step 1:** Run live `pytest tests/test_live_e2e.py -v` verifying all 5 live routes, KRS footer on every page, `/api/health`, `/api/contact` validation + 201 submission
- [ ] **Step 2:** Run Chrome 158 CDP visual QA across `1440x900`, `768x1024`, `390x844`, `320x568` on all 5 routes, slice sections, inspect PNGs via `read_file`
- [ ] **Step 3:** Enhance any discovered UX/UI/copy/contrast/spacing issues, commit, re-deploy in Dokploy, and re-verify 100/100 QA score & all tests passing
