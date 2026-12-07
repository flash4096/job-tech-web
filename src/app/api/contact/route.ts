import { appendFile, mkdir } from "node:fs/promises";
import { NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/contact-validation";

const LOG_DIR = "/tmp/jobtech-inquiries";
const LOG_FILE = `${LOG_DIR}/inquiries.jsonl`;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Nieprawidłowy format danych żądania." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam trap: silently acknowledge without processing
  if (typeof body.companyWebsite === "string" && body.companyWebsite.trim().length > 0) {
    return NextResponse.json({ ok: true, referenceId: "JT-ACCEPTED" }, { status: 201 });
  }

  const validation = validateContactPayload(body);
  if (!validation.ok || !validation.data) {
    return NextResponse.json(
      {
        ok: false,
        errors: validation.errors,
        error: "Popraw błędy w formularzu przed wysłaniem zapytania.",
      },
      { status: 400 }
    );
  }

  const referenceId = `JT-${Date.now().toString(36).toUpperCase()}`;
  const entry = {
    referenceId,
    createdAt: new Date().toISOString(),
    ...validation.data,
  };

  try {
    await mkdir(LOG_DIR, { recursive: true });
    await appendFile(LOG_FILE, `${JSON.stringify(entry)}\n`, "utf-8");
  } catch (err) {
    console.error("Inquiry log write error:", err);
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
    },
    { status: 201 }
  );
}
