import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// الـ route ده بيكلم Apps Script من السيرفر، فرابط Apps Script والـ secret ما بيظهروش للمتصفح.
export async function GET() {
  const url = process.env.APPS_SCRIPT_URL;
  const secret = process.env.APPS_SCRIPT_SECRET;

  if (!url || !secret) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 500 });
  }

  try {
    const res = await fetch(
      `${url}?action=slots&secret=${encodeURIComponent(secret)}`,
      { cache: "no-store" }
    );
    const data = await res.json();
    return NextResponse.json(data, { status: data.ok ? 200 : 502 });
  } catch {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 502 });
  }
}
