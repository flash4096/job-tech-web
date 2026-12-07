"""TDD unit tests for TypeScript contact form validation module."""

import json
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parent.parent
VALIDATOR_FILE = ROOT / "src" / "lib" / "contact-validation.ts"


def run_validator(payload: dict) -> dict:
    assert VALIDATOR_FILE.exists(), f"Missing validator file: {VALIDATOR_FILE}"
    script = f"""
    import {{ validateContactPayload }} from {json.dumps(str(VALIDATOR_FILE))};
    const res = validateContactPayload({json.dumps(payload)});
    console.log(JSON.stringify(res));
    """
    proc = subprocess.run(
        ["node", "--experimental-strip-types", "--input-type=module", "-e", script],
        cwd=ROOT,
        capture_output=True,
        text=True,
        timeout=10,
    )
    assert proc.returncode == 0, f"Node execution failed: {proc.stderr}"
    return json.loads(proc.stdout.strip())


def valid_payload() -> dict:
    return {
        "name": "Jan Kowalski / Stocznia Szczecin",
        "email": "jan.kowalski@firma.pl",
        "phone": "+48 600 100 200",
        "category": "Pracownicy z krajów trzecich",
        "message": "Potrzebujemy 12 spawaczy TIG/MIG od przyszłego miesiąca.",
        "rodoConsent": True,
    }


def test_accepts_valid_payload():
    res = run_validator(valid_payload())
    assert res["ok"] is True
    assert res["errors"] == {}
    assert res["data"]["category"] == "Pracownicy z krajów trzecich"


def test_rejects_missing_rodo_consent():
    payload = valid_payload()
    payload["rodoConsent"] = False
    res = run_validator(payload)
    assert res["ok"] is False
    assert "rodoConsent" in res["errors"]


def test_rejects_invalid_email():
    payload = valid_payload()
    payload["email"] = "niepoprawny-email"
    res = run_validator(payload)
    assert res["ok"] is False
    assert "email" in res["errors"]


def test_rejects_empty_name_and_short_message():
    payload = valid_payload()
    payload["name"] = "   "
    payload["message"] = "abc"
    res = run_validator(payload)
    assert res["ok"] is False
    assert "name" in res["errors"]
    assert "message" in res["errors"]


def test_rejects_unknown_category():
    payload = valid_payload()
    payload["category"] = "Nieznana kategoria"
    res = run_validator(payload)
    assert res["ok"] is False
    assert "category" in res["errors"]
