"""Live E2E HTTP & API verification tests against the deployed JOB-TECH Dokploy URL."""

import os
import pytest
import requests

BASE_URL = os.environ.get("JOBTECH_BASE_URL", "https://jobtech.dockflow.duckdns.org").rstrip("/")

ROUTES = ["/", "/o-nas", "/oferta", "/proces", "/kontakt"]

KRS_DISCLOSURES = [
    "JOB-TECH SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ",
    "ul. Harnasiów 10A, 71-018 Szczecin",
    "8522740444",
    "0001280044",
    "5 000,00 PLN",
    "XIII Wydział Gospodarczy Krajowego Rejestru Sądowego",
]


@pytest.mark.parametrize("route", ROUTES)
def test_live_route_returns_200_and_contains_ksh_footer(route: str):
    resp = requests.get(f"{BASE_URL}{route}", timeout=15)
    assert resp.status_code == 200, f"{route} returned {resp.status_code}"
    html = resp.text
    assert 'lang="pl"' in html
    for item in KRS_DISCLOSURES:
        assert item in html, f"Missing '{item}' in live HTML on {route}"


def test_live_kontakt_section_5_exact_elements():
    resp = requests.get(f"{BASE_URL}/kontakt", timeout=15)
    assert resp.status_code == 200
    html = resp.text
    for expected in [
        "Porozmawiajmy o potrzebach kadrowych Twojej firmy.",
        "546211547",
        "+48 791 098 128",
        "hydrogen@locustech.pl",
        "Poniedziałek – Piątek, 8:00 – 16:00",
        "Pracownicy z krajów trzecich",
        "Pracownicy z Polski i UE",
        "Obsługa formalno-prawna",
        "Wyślij zapytanie",
    ]:
        assert expected in html, f"Missing '{expected}' on live /kontakt"


def test_live_health_endpoint():
    resp = requests.get(f"{BASE_URL}/api/health", timeout=10)
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "ok"
    assert data["krs"] == "0001280044"


def test_live_contact_api_rejects_missing_rodo_and_accepts_valid_inquiry():
    bad_resp = requests.post(
        f"{BASE_URL}/api/contact",
        json={
            "name": "Test Firma",
            "email": "test@firma.pl",
            "phone": "+48 600 100 200",
            "category": "Pracownicy z Polski i UE",
            "message": "Szukamy 4 operatorów wózków widłowych od zaraz.",
            "rodoConsent": False,
        },
        timeout=10,
    )
    assert bad_resp.status_code == 400
    assert "rodoConsent" in bad_resp.json().get("errors", {})

    good_resp = requests.post(
        f"{BASE_URL}/api/contact",
        json={
            "name": "Test Firma E2E",
            "email": "kontakt@testfirma.pl",
            "phone": "+48 600 100 200",
            "category": "Obsługa formalno-prawna",
            "message": "Potrzebujemy wsparcia przy 5 zezwoleniach na pracę typ A.",
            "rodoConsent": True,
        },
        timeout=10,
    )
    assert good_resp.status_code == 201
    body = good_resp.json()
    assert body["ok"] is True
    assert body["referenceId"].startswith("JT-")


def test_live_sitemap_and_robots():
    robots = requests.get(f"{BASE_URL}/robots.txt", timeout=10)
    assert robots.status_code == 200
    sitemap = requests.get(f"{BASE_URL}/sitemap.xml", timeout=10)
    assert sitemap.status_code == 200
    for route in ROUTES:
        assert route in sitemap.text


def test_live_favicon_and_icon_return_200():
    fav = requests.get(f"{BASE_URL}/favicon.ico", timeout=10)
    assert fav.status_code == 200
    icon = requests.get(f"{BASE_URL}/icon.svg", timeout=10)
    assert icon.status_code == 200
