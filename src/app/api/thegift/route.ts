import { NextRequest, NextResponse } from "next/server";
import { emailKey, getKv, withTimeout, type Kv } from "@/lib/resume-limits";
import { isLiveHost, JUSTON_EMAIL } from "@/lib/coaching-recipients";
import { OWNER_ALERT_EMAIL } from "@/lib/mail";
import { guestList, isClosed, parseRsvp, type Rsvp } from "@/lib/thegift";
import { confirmation, hostAlert, type Mail } from "@/lib/thegift-email";

// RSVPs for "The Gift" ladies' brunch (/thegift). One RSVP per email address (answering again updates it), a
// confirmation to the guest, and an alert with the whole guest list to the host.
// Off the real site (localhost, Netlify test links) every email goes to the site owner only, so testing never emails
// the host or a guest.

export const dynamic = "force-dynamic";

const PREFIX = "thegift/rsvp/";
const MAX_RSVPS = 150;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

async function readAll(kv: Kv): Promise<Rsvp[]> {
  const keys = await kv.list(PREFIX);
  const rows = await Promise.all(keys.map(async (key) => (await kv.get(key))?.data as Rsvp | undefined));
  return rows.filter((r): r is Rsvp => Boolean(r));
}

async function send(to: string, mail: Mail, replyTo?: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.TRACKER_FROM_EMAIL || "The Warthens <info@thewarthens.com>",
        to,
        subject: mail.subject.replace(/[\r\n]+/g, " "),
        html: mail.html,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      signal: AbortSignal.timeout(9000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
const busy = () => fail("We could not save that just now. Please try again in a minute.", 503);

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return fail("forbidden", 403);
    } catch {
      return fail("forbidden", 403);
    }
  }

  let body: Record<string, unknown> | null;
  try {
    body = await req.json();
  } catch {
    return fail("bad-request", 400);
  }
  // A hidden field that people never see: a script that fills it in is told it worked, and nothing is saved.
  if (typeof body?.company_url === "string" && body.company_url.trim() !== "") return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-nf-client-connection-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (tooMany(ip)) return fail("Too many tries from this connection. Please wait a few minutes.", 429);
  if (isClosed()) return fail("RSVPs for this brunch are closed.", 410);

  const parsed = parseRsvp(body);
  if (!parsed.ok) return fail(parsed.error, 400);
  const { email, status, names } = parsed;

  const live = isLiveHost(req.headers.get("x-forwarded-host") ?? host);
  let kv: Kv;
  try {
    kv = await withTimeout(getKv(live), 5000, "open the store");
  } catch (err) {
    console.error("thegift: store unavailable", err instanceof Error ? err.message : err);
    return busy();
  }

  const key = `${PREFIX}${emailKey(email).slice(6)}`;
  const nowIso = new Date().toISOString();
  let previous: Rsvp | null = null;
  let saved = false;
  try {
    for (let attempt = 0; attempt < 12 && !saved; attempt++) {
      const hit = (await kv.has(key)) ? await kv.get(key) : null;
      previous = (hit?.data as Rsvp | undefined) ?? null;
      if (!previous && (await kv.list(PREFIX)).length >= MAX_RSVPS) return fail("This list is full. Please contact your host.", 409);
      const next: Rsvp = { email, status, names, createdAt: previous?.createdAt ?? nowIso, updatedAt: nowIso };
      saved = (await kv.set(key, next, previous && hit?.etag ? { onlyIfMatch: hit.etag } : { onlyIfNew: true })).modified;
      if (!saved) await new Promise((r) => setTimeout(r, Math.random() * 40));
    }
  } catch (err) {
    console.error("thegift: save failed", err instanceof Error ? err.message : err);
    return busy();
  }
  if (!saved) return fail("That was busy. Please press the button once more.", 503);

  const address = status === "no" ? null : process.env.GIFT_ADDRESS?.trim() || null;
  const updated = Boolean(previous);
  const tag = live ? "" : "[TEST] ";
  const tagged = (m: Mail): Mail => ({ ...m, subject: tag + m.subject });

  const emailed = await send(live ? email : JUSTON_EMAIL, tagged(confirmation(status, names, updated, address)));

  let everyone: ReturnType<typeof guestList> | null = null;
  try {
    everyone = guestList(await readAll(kv));
  } catch (err) {
    console.error("thegift: list failed", err instanceof Error ? err.message : err);
  }
  // If the host's address is not set, the alert still goes somewhere a person will read it.
  const hostTo = live ? process.env.GIFT_RSVP_TO?.trim() || OWNER_ALERT_EMAIL : JUSTON_EMAIL;
  const alerted = await send(hostTo, tagged(hostAlert(updated, status, names, email, everyone, status !== "no" && !address)), email);
  if (!alerted) console.error("thegift: the host alert was not sent (the RSVP is saved)");

  return NextResponse.json({ ok: true, emailed, address }, { headers: { "Cache-Control": "no-store" } });
}
