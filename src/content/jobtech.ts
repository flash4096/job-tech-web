export const COMPANY_INFO = {
  shortName: "JOB-TECH sp. z o.o.",
  fullName: "JOB-TECH SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ",
  address: "ul. Harnasiów 10A, 71-018 Szczecin",
  nip: "8522740444",
  regon: "546211547",
  krs: "0001280044",
  court: "Sąd Rejonowy Szczecin-Centrum w Szczecinie, XIII Wydział Gospodarczy Krajowego Rejestru Sądowego",
  capital: "5 000,00 PLN",
  phone: "+48 791 098 128",
  phoneHref: "tel:+48791098128",
  email: "hydrogen@locustech.pl",
  emailHref: "mailto:hydrogen@locustech.pl",
  officeHours: "Poniedziałek – Piątek, 8:00 – 16:00",
  legalNote: "Dane rejestrowe udostępnione zgodnie z art. 206 § 1 Kodeksu spółek handlowych.",
} as const;

export interface NavItem {
  label: string;
  href: "/" | "/o-nas" | "/oferta" | "/proces" | "/kontakt";
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Start", href: "/" },
  { label: "O nas", href: "/o-nas" },
  { label: "Oferta", href: "/oferta" },
  { label: "Jak działamy", href: "/proces" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

export const CONTACT_CATEGORIES = [
  "Pracownicy z krajów trzecich",
  "Pracownicy z Polski i UE",
  "Obsługa formalno-prawna",
  "Inne",
] as const;

export type ContactCategory = (typeof CONTACT_CATEGORIES)[number];

export const KONTAKT_COPY = {
  eyebrow: "5. Kontakt i wycena rekrutacji",
  h1: "Porozmawiajmy o potrzebach kadrowych Twojej firmy.",
  intro:
    "Szukasz sprawdzonych pracowników lub potrzebujesz wsparcia w legalizacji zatrudnienia cudzoziemców? Skontaktuj się z nami – przygotujemy niezobowiązującą wycenę i harmonogram rekrutacji dopasowany do Twoich celów.",
  formTitle: "Wyślij zapytanie ofertowe",
  fields: {
    nameLabel: "Imię i nazwisko / Nazwa firmy",
    namePlaceholder: "np. Marek Nowak / Zakład Produkcyjny Sp. z o.o.",
    emailLabel: "Adres e-mail",
    emailPlaceholder: "np. rekrutacja@twojafirma.pl",
    phoneLabel: "Numer telefonu",
    phonePlaceholder: "np. +48 600 000 000",
    categoryLabel: "Kogo szukasz?",
    messageLabel: "Treść wiadomości",
    messagePlaceholder: "np. liczba poszukiwanych osób, stanowiska, planowany termin rozpoczęcia pracy",
    rodoLabel:
      "Wyrażam zgodę na przetwarzanie moich danych osobowych przez JOB-TECH sp. z o.o. z siedzibą w Szczecinie (ul. Harnasiów 10A, 71-018 Szczecin) w celu odpowiedzi na przesłane zapytanie.",
    submitButton: "Wyślij zapytanie",
  },
} as const;

export interface ServicePillar {
  id: string;
  category: ContactCategory;
  badge: string;
  title: string;
  summary: string;
  deliverables: readonly string[];
  timeline: string;
  idealFor: string;
}

export const SERVICE_PILLARS: readonly ServicePillar[] = [
  {
    id: "kraje-trzecie",
    category: "Pracownicy z krajów trzecich",
    badge: "Rekrutacja międzynarodowa",
    title: "Pracownicy z krajów trzecich",
    summary:
      "Pozyskujemy i weryfikujemy zmotywowanych pracowników technicznych oraz produkcyjnych spoza UE, przejmując ciężar procedur wizowych, zezwoleń i logistyki przyjazdu.",
    deliverables: [
      "Wieloetapowa selekcja umiejętności praktycznych i weryfikacja doświadczenia przed przyjazdem",
      "Kompletacja dokumentacji pod zezwolenia na pracę (typ A) lub oświadczenia",
      "Koordynacja przyjazdu, zakwaterowania i wdrożenia na stanowisko w Polsce",
      "Stała opieka dwujęzycznego koordynatora w trakcie całego kontraktu",
    ],
    timeline: "Harmonogram dopasowany do ścieżki legalizacyjnej i liczby wakatów",
    idealFor: "Zakłady produkcyjne, hale magazynowe, budownictwo przemysłowe i stocznie",
  },
  {
    id: "polska-ue",
    category: "Pracownicy z Polski i UE",
    badge: "Szybkie wdrożenia",
    title: "Pracownicy z Polski i UE",
    summary:
      "Docieramy do wykwalifikowanych fachowców z Polski oraz krajów Unii Europejskiej gotowych do podjęcia pracy bez wielotygodniowych procedur imigracyjnych.",
    deliverables: [
      "Precyzyjny screening kandydatów pod konkretne uprawnienia (UDT, spawalnictwo, SEP, prawo jazdy C+E)",
      "Weryfikacja referencji i dostępności czasowej przed rekomendacją",
      "Elastyczne formy współpracy dopasowane do sezonowości i grafiku zmianowego",
      "Szybkie uzupełnienie braków kadrowych na kluczowych odcinkach operacyjnych",
    ],
    timeline: "Pierwsze profile kandydatów przedstawiamy po analizie wymagań stanowiska",
    idealFor: "Firmy potrzebujące szybkiego wzmocnienia brygad technicznych, montażowych i logistycznych",
  },
  {
    id: "obsluga-prawna",
    category: "Obsługa formalno-prawna",
    badge: "Pełny compliance",
    title: "Obsługa formalno-prawna",
    summary:
      "Zabezpieczamy Twoją firmę przed ryzykiem błędów dokumentacyjnych przy zatrudnianiu cudzoziemców. Prowadzimy sprawy od oświadczenia po karty pobytu i audyty zgodności.",
    deliverables: [
      "Oświadczenia o powierzeniu pracy oraz wnioski o zezwolenia na pracę i pobyt czasowy",
      "Monitorowanie terminów ważności dokumentów pobytowych oraz zgłoszeń w urzędach",
      "Porządkowanie teczek osobowych pod kątem wymogów PIP i Straży Granicznej",
      "Doradztwo w zakresie legalnych modeli powierzania pracy i delegowania",
    ],
    timeline: "Bieżące prowadzenie spraw i kontrola terminów w trybie ciągłym",
    idealFor: "Działy HR i zarządy zatrudniające cudzoziemców lub planujące pierwsze wdrożenie",
  },
];

export const SECTORS = [
  {
    title: "Produkcja przemysłowa",
    description: "Operatorzy maszyn CNC, monterzy linii, pakowacze, kontrola jakości i utrzymanie ruchu.",
  },
  {
    title: "Logistyka i magazyny",
    description: "Operatorzy wózków widłowych UDT, kompletacja zamówień, załadunek i obsługa centrów dystrybucyjnych.",
  },
  {
    title: "Budownictwo i montaże",
    description: "Zbrojarze, cieśle, murarze, monterzy instalacji przemysłowych oraz brygady ogólnobudowlane.",
  },
  {
    title: "Branża metalowa i morska",
    description: "Spawacze MIG/MAG/TIG, ślusarze konstrukcyjni, monterzy kadłubów i szlifierze.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Analiza stanowisk i bezpłatna wycena",
    detail:
      "Ustalamy wymagane kwalifikacje, liczbę osób, system zmianowy oraz termin startu. Otrzymujesz jasną wycenę i realistyczny harmonogram bez ukrytych kosztów.",
  },
  {
    step: "02",
    title: "Selekcja i weryfikacja kompetencji",
    detail:
      "Przeprowadzamy rozmowy techniczne, sprawdzamy uprawnienia i motywację kandydatów. Przedstawiamy wyłącznie profile dopasowane do specyfiki Twojego zakładu.",
  },
  {
    step: "03",
    title: "Legalizacja pracy i pobytu",
    detail:
      "Przygotowujemy kompletną dokumentację (oświadczenia, zezwolenia, załączniki do kart pobytu), dbając o zgodność z polskim prawem pracy.",
  },
  {
    step: "04",
    title: "Wdrożenie i opieka koordynatora",
    detail:
      "Organizujemy przyjazd, badania i start na stanowisku. Po rozpoczęciu pracy wspieramy komunikację między brygadą a kierownictwem zakładu.",
  },
] as const;

export const NOT_FOR_LIST = [
  "Firm oczekujących zatrudnienia poza oficjalną ewidencją lub z pominięciem legalizacji pobytu.",
  "Jednorazowych, kilkugodzinnych prac dorywczych bez formalnej umowy i wdrożenia BHP.",
  "Zleceń zakładających zaniżanie warunków płacowych poniżej ustawowych standardów rynkowych.",
] as const;

export const ABOUT_VALUES = [
  {
    title: "Pełna jawność rejestrowa",
    detail:
      "Działamy jako polska spółka kapitałowa wpisana do KRS w Szczecinie, z przejrzystą strukturą prawną i jasnymi warunkami współpracy.",
  },
  {
    title: "Bezpieczeństwo formalno-prawne",
    detail:
      "Każde wdrożenie pracownika z zagranicy opieramy na zweryfikowanych podstawach pobytowych i aktualnych przepisach o zatrudnianiu cudzoziemców.",
  },
  {
    title: "Praktyczne podejście do przemysłu",
    detail:
      "Rozumiemy realia pracy zmianowej, terminów kontraktowych i kosztów przestoju linii — dlatego stawiamy na rzetelną selekcję zamiast masowego wysyłania przypadkowych CV.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "Czy przygotowanie wyceny i harmonogramu rekrutacji jest zobowiązujące?",
    a: "Nie. Po przesłaniu zapytania przez formularz lub telefonicznie przygotowujemy bezpłatną, niezobowiązującą wycenę oraz szacowany harmonogram dopasowany do liczby stanowisk.",
  },
  {
    q: "Czy można zlecić samą obsługę formalno-prawną dla już znalezionych pracowników?",
    a: "Tak. W formularzu kontaktowym możesz wybrać opcję «Obsługa formalno-prawna» — zajmiemy się oświadczeniami, zezwoleniami na pracę, kartami pobytu i uporządkowaniem dokumentacji.",
  },
  {
    q: "Jak szybko realizujecie rekrutację z Polski i UE w porównaniu do krajów trzecich?",
    a: "Kandydaci z Polski i UE nie wymagają procedury wizowej ani zezwoleń na pracę, więc wdrożenie następuje znacznie szybciej. Przy pracownikach z krajów trzecich harmonogram uwzględnia ścieżkę urzędową i konsularną — dokładne ramy przedstawiamy w wycenie.",
  },
  {
    q: "Gdzie mieści się biuro JOB-TECH sp. z o.o. i w jakich godzinach pracujecie?",
    a: "Nasza siedziba znajduje się w Szczecinie przy ul. Harnasiów 10A (71-018 Szczecin). Biuro jest czynne od poniedziałku do piątku w godzinach 8:00 – 16:00.",
  },
] as const;
