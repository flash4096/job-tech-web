export const ALLOWED_CATEGORIES = [
  "Pracownicy z krajów trzecich",
  "Pracownicy z Polski i UE",
  "Obsługa formalno-prawna",
  "Inne",
] as const;

export type AllowedCategory = (typeof ALLOWED_CATEGORIES)[number];

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  category: AllowedCategory;
  message: string;
  rodoConsent: boolean;
}

export interface ValidationResult {
  ok: boolean;
  errors: Record<string, string>;
  data?: ContactPayload;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,20}$/;

function cleanString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateContactPayload(input: unknown): ValidationResult {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const name = cleanString(raw.name);
  const email = cleanString(raw.email);
  const phone = cleanString(raw.phone);
  const category = cleanString(raw.category);
  const message = cleanString(raw.message);
  const rodoConsent = raw.rodoConsent === true;

  if (name.length < 2) {
    errors.name = "Podaj imię i nazwisko lub nazwę firmy (minimum 2 znaki).";
  } else if (name.length > 160) {
    errors.name = "Nazwa nie może przekraczać 160 znaków.";
  }

  if (!EMAIL_RE.test(email)) {
    errors.email = "Podaj poprawny adres e-mail.";
  }

  if (!PHONE_RE.test(phone)) {
    errors.phone = "Podaj poprawny numer telefonu (np. +48 791 098 128).";
  }

  if (!ALLOWED_CATEGORIES.includes(category as AllowedCategory)) {
    errors.category = "Wybierz prawidłową opcję z listy «Kogo szukasz?».";
  }

  if (message.length < 10) {
    errors.message = "Opisz krótko zapotrzebowanie kadrowe (minimum 10 znaków).";
  } else if (message.length > 3000) {
    errors.message = "Wiadomość może zawierać maksymalnie 3000 znaków.";
  }

  if (!rodoConsent) {
    errors.rodoConsent = "Zgoda na przetwarzanie danych osobowych (RODO) jest wymagana.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: {
      name,
      email,
      phone,
      category: category as AllowedCategory,
      message,
      rodoConsent: true,
    },
  };
}
