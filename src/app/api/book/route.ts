import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const STATUS_BY_ERROR: Record<string, number> = {
  taken: 409,
  duplicate: 409,
  invalid_name: 400,
  invalid_phone: 400,
  invalid_email: 400,
  invalid_slot: 400,
  busy: 503,
};

export async function POST(req: Request) {
  const url = process.env.APPS_SCRIPT_URL;
  const secret = process.env.APPS_SCRIPT_SECRET;

  if (!url || !secret) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // بنبعت الحقول المعروفة بس
  const payload = {
    action: "book",
    secret,
    name: body.name,
    phone: body.phone,
    email: body.email,
    notes: body.notes,
    date: body.date,
    time: body.time,
    website: body.website, // honeypot
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      // text/plain بيمنع preflight مع Apps Script
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      cache: "no-store",
    });
    const data = await res.json();
    const status = data.ok ? 200 : STATUS_BY_ERROR[data.error] ?? 502;
    return NextResponse.json(data, { status });
  } catch {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 502 });
  }
}
