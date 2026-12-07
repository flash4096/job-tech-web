import { NextResponse } from "next/server";
import { COMPANY_INFO } from "@/content/jobtech";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    company: COMPANY_INFO.shortName,
    krs: COMPANY_INFO.krs,
    timestamp: new Date().toISOString(),
  });
}
