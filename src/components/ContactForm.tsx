"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { CONTACT_CATEGORIES, KONTAKT_COPY, type ContactCategory } from "@/content/jobtech";
import { validateContactPayload } from "@/lib/contact-validation";

interface ContactFormProps {
  initialCategory?: string;
  initialScale?: string;
}

export function ContactForm({ initialCategory, initialScale }: ContactFormProps) {
  const validInitialCategory = CONTACT_CATEGORIES.includes(initialCategory as ContactCategory)
    ? (initialCategory as ContactCategory)
    : CONTACT_CATEGORIES[0];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<ContactCategory>(validInitialCategory);
  const [message, setMessage] = useState(
    initialScale ? `Planowana liczba poszukiwanych osób: ${initialScale}.\nStanowiska i planowany termin: ` : ""
  );
  const [rodoConsent, setRodoConsent] = useState(false);
  const [websiteTrap, setWebsiteTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialCategory && CONTACT_CATEGORIES.includes(initialCategory as ContactCategory)) {
      setCategory(initialCategory as ContactCategory);
    }
  }, [initialCategory]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");
    setSubmittedRef(null);

    const check = validateContactPayload({
      name,
      email,
      phone,
      category,
      message,
      rodoConsent,
    });

    if (!check.ok) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          category,
          message,
          rodoConsent,
          companyWebsite: websiteTrap,
        }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        errors?: Record<string, string>;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        if (result.errors) {
          setErrors(result.errors);
        }
        setServerError(result.error || "Sprawdź zaznaczone pola i spróbuj ponownie.");
        return;
      }

      setSubmittedRef(result.referenceId || "JT-OK");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setRodoConsent(false);
    } catch {
      setServerError("Nie udało się połączyć z serwerem. Zadzwoń pod numer +48 791 098 128 lub spróbuj ponownie.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[#DCE4EE] bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-bold text-[#0F1E33]">{KONTAKT_COPY.formTitle}</h2>
      <p className="mt-1.5 text-sm text-[#475569]">
        Wszystkie pola oznaczone gwiazdką (*) są wymagane do przygotowania wyceny i kontaktu zwrotnego.
      </p>

      {submittedRef && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <p className="font-bold">Dziękujemy! Twoje zapytanie zostało przyjęte.</p>
            <p className="mt-1 text-emerald-900">
              Numer zgłoszenia: <span className="font-mono-code font-semibold">{submittedRef}</span>. Nasz zespół w Szczecinie odezwie się w godzinach pracy biura (Poniedziałek – Piątek, 8:00 – 16:00).
            </p>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="companyWebsite">Strona WWW</label>
          <input
            id="companyWebsite"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteTrap}
            onChange={(e) => setWebsiteTrap(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0F1E33]">
            {KONTAKT_COPY.fields.nameLabel} *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={KONTAKT_COPY.fields.namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F7F9FC] px-4 py-2.5 text-sm text-[#0F1E33] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
          />
          {errors.name && (
            <p id="error-name" className="mt-1.5 text-xs font-medium text-[#DC2626]">
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0F1E33]">
              {KONTAKT_COPY.fields.emailLabel} *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={KONTAKT_COPY.fields.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "error-email" : undefined}
              className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F7F9FC] px-4 py-2.5 text-sm text-[#0F1E33] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
            />
            {errors.email && (
              <p id="error-email" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#0F1E33]">
              {KONTAKT_COPY.fields.phoneLabel} *
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder={KONTAKT_COPY.fields.phonePlaceholder}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "error-phone" : undefined}
              className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F7F9FC] px-4 py-2.5 text-sm text-[#0F1E33] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
            />
            {errors.phone && (
              <p id="error-phone" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-category" className="block text-sm font-semibold text-[#0F1E33]">
            {KONTAKT_COPY.fields.categoryLabel} *
          </label>
          <select
            id="contact-category"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ContactCategory)}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? "error-category" : undefined}
            className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F7F9FC] px-4 py-2.5 text-sm font-medium text-[#0F1E33] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
          >
            {CONTACT_CATEGORIES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.category && (
            <p id="error-category" className="mt-1.5 text-xs font-medium text-[#DC2626]">
              {errors.category}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0F1E33]">
            {KONTAKT_COPY.fields.messageLabel} *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            placeholder={KONTAKT_COPY.fields.messagePlaceholder}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "error-message" : undefined}
            className="mt-1.5 block w-full rounded-xl border border-[#CBD5E1] bg-[#F7F9FC] px-4 py-3 text-sm text-[#0F1E33] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
          />
          {errors.message && (
            <p id="error-message" className="mt-1.5 text-xs font-medium text-[#DC2626]">
              {errors.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#DCE4EE] bg-[#F7F9FC] p-3.5 transition-colors hover:border-[#94A3B8]">
            <input
              id="contact-rodo"
              name="rodoConsent"
              type="checkbox"
              checked={rodoConsent}
              onChange={(e) => setRodoConsent(e.target.checked)}
              aria-invalid={Boolean(errors.rodoConsent)}
              aria-describedby={errors.rodoConsent ? "error-rodo" : undefined}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-[#94A3B8] text-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]"
            />
            <span className="text-xs leading-relaxed text-[#334155]">
              {KONTAKT_COPY.fields.rodoLabel} *
            </span>
          </label>
          {errors.rodoConsent && (
            <p id="error-rodo" className="mt-1.5 text-xs font-medium text-[#DC2626]">
              {errors.rodoConsent}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#9A3412] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E33] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Wysyłanie zapytania...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{KONTAKT_COPY.fields.submitButton}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
