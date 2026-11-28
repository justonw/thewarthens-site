import { NextRequest, NextResponse } from "next/server";

// "Join our women's community" on the Women Who Seek page. A woman leaves her first name and email. The team gets an
// alert it can simply reply to (searchable as "Women Who Seek"), and she gets a short note so she knows it arrived.
// Nothing is added to any other email list.

export const dynamic = "force-dynamic";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM_EMAIL = process.env.TRACKER_FROM_EMAIL || "The Warthens <info@thewarthens.com>";
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || "techjourneyinfo@gmail.com";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 4;
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

// The name is repeated back in an email, so it has to look like a name: no web addresses, numbers or symbols.
const looksLikeName = (s: string) => /^\p{L}[\p{L}\p{M} .'’-]{0,39}$/u.test(s) && !/\.\S/.test(s);

async function send(payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`email service answered ${res.status}`);
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    } catch {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
  }

  let body: { firstName?: unknown; email?: unknown; company_url?: unknown } | null;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad-request" }, { status: 400 });
  }
  if (typeof body?.company_url === "string" && body.company_url.trim() !== "") return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-nf-client-connection-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (tooMany(ip)) return NextResponse.json({ error: "slow-down" }, { status: 429 });

  const firstName = typeof body?.firstName === "string" ? body.firstName.trim().replace(/\s+/g, " ") : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!looksLikeName(firstName)) return NextResponse.json({ error: "name" }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return NextResponse.json({ error: "email" }, { status: 400 });
  if (!RESEND_API_KEY) return NextResponse.json({ error: "unavailable" }, { status: 503 });

  // The alert is how the team hears about her, so if it does not go out she is told to try again.
  try {
    await send({
      from: FROM_EMAIL,
      to: NOTIFY_EMAIL,
      reply_to: email,
      subject: `Women Who Seek: ${firstName} wants to join`,
      html: `<p><strong>First name:</strong> ${escapeHtml(firstName)}<br><strong>Email:</strong> ${escapeHtml(email)}</p>
<p>She asked to join the women's community. Reply to this email to write to her directly.</p>`,
    });
  } catch (err) {
    console.error("women-join: alert failed", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "send-failed" }, { status: 502 });
  }

  try {
    await send({
      from: FROM_EMAIL,
      to: email,
      subject: "Women Who Seek: we got your note",
      html: `<p>Hi ${escapeHtml(firstName)},</p>
<p>Thank you for your interest in Women Who Seek, a women's community finding Jesus in the Scriptures. We received your note and we will be in touch.</p>
<p>If you did not ask to join, you can ignore this email.</p>
<p>Women Who Seek</p>`,
    });
  } catch (err) {
    console.error("women-join: confirmation failed (the team was still told)", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: true, confirmed: false });
  }
  return NextResponse.json({ ok: true, confirmed: true });
}
