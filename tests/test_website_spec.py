"""TDD specification tests grounded in note1.md and note2.md for JOB-TECH sp. z o.o."""

from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent


def read_text(rel_path: str) -> str:
    target = ROOT / rel_path
    assert target.exists(), f"Missing required file: {target}"
    return target.read_text(encoding="utf-8")


def test_five_subpages_exist():
    expected_pages = [
        "src/app/page.tsx",
        "src/app/o-nas/page.tsx",
        "src/app/oferta/page.tsx",
        "src/app/proces/page.tsx",
        "src/app/kontakt/page.tsx",
    ]
    for page in expected_pages:
        assert (ROOT / page).exists(), f"Missing Next.js route page: {page}"


def test_company_registry_data_matches_notes_verbatim():
    content = read_text("src/content/jobtech.ts")
    required_strings = [
        "JOB-TECH SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ",
        "ul. Harnasiów 10A, 71-018 Szczecin",
        "8522740444",
        "546211547",
        "0001280044",
        "Sąd Rejonowy Szczecin-Centrum w Szczecinie, XIII Wydział Gospodarczy Krajowego Rejestru Sądowego",
        "5 000,00 PLN",
        "+48 791 098 128",
        "hydrogen@locustech.pl",
        "Poniedziałek – Piątek, 8:00 – 16:00",
    ]
    for item in required_strings:
        assert item in content, f"Missing exact KRS/contact string in src/content/jobtech.ts: {item}"


def test_kontakt_section_5_exact_copy_and_form_fields():
    content = read_text("src/content/jobtech.ts")
    kontakt_page = read_text("src/app/kontakt/page.tsx")
    contact_form = read_text("src/components/ContactForm.tsx")
    combined = "\n".join([content, kontakt_page, contact_form])

    exact_items = [
        "Porozmawiajmy o potrzebach kadrowych Twojej firmy.",
        "Szukasz sprawdzonych pracowników lub potrzebujesz wsparcia w legalizacji zatrudnienia cudzoziemców?",
        "Imię i nazwisko / Nazwa firmy",
        "Adres e-mail",
        "Numer telefonu",
        "Kogo szukasz?",
        "Pracownicy z krajów trzecich",
        "Pracownicy z Polski i UE",
        "Obsługa formalno-prawna",
        "Inne",
        "Treść wiadomości",
        "Wyrażam zgodę na przetwarzanie moich danych osobowych przez JOB-TECH sp. z o.o. z siedzibą w Szczecinie (ul. Harnasiów 10A, 71-018 Szczecin) w celu odpowiedzi na przesłane zapytanie.",
        "Wyślij zapytanie",
    ]
    for item in exact_items:
        assert item in combined, f"Missing exact Section 5 copy/field: {item}"


def test_layout_uses_polish_lang_and_latin_ext_fonts_and_persistent_footer():
    layout = read_text("src/app/layout.tsx")
    footer = read_text("src/components/SiteFooter.tsx")

    assert 'lang="pl"' in layout, "Root layout must declare lang='pl'"
    assert "latin-ext" in layout, "Google font config must include latin-ext for Polish diacritics"
    assert "SiteHeader" in layout and "SiteFooter" in layout, "Layout must render persistent SiteHeader and SiteFooter across all 5 pages"
    assert "art. 206" in footer or "KRS" in footer, "Footer must render KRS corporate disclosures"
    for field in ("krs", "nip", "regon", "capital", "court"):
        assert field in footer.lower(), f"Footer missing reference to {field}"


def test_no_english_template_placeholders_in_src():
    src_dir = ROOT / "src"
    assert src_dir.exists(), "src/ directory does not exist"
    forbidden = [
        "Lorem ipsum",
        "dolor sit amet",
        "Get Started",
        "Learn More",
        "Coming Soon",
        "Your Company",
    ]
    for path in src_dir.rglob("*.ts*"):
        text = path.read_text(encoding="utf-8")
        for bad in forbidden:
            assert not re.search(re.escape(bad), text, re.IGNORECASE), f"Forbidden placeholder '{bad}' in {path}"
