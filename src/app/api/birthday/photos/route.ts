import { NextRequest, NextResponse } from "next/server";
import { isLiveHost, JUSTON_EMAIL } from "@/lib/coaching-recipients";
import {
  cleanName,
  hostToken,
  indexKey,
  isHost,
  listPhotos,
  MAX_FULL_BYTES,
  MAX_PHOTOS,
  MAX_THUMB_BYTES,
  newId,
  newToken,
  photoStore,
} from "@/lib/birthday-photos";

// The birthday photo album.
//   GET   the list of photos, newest first
//   POST  add one photo (already resized in the browser), as multipart: full, thumb, w, h, name
// Anyone with the page link can see and add photos. The host gets an email with a private link for taking
// photos down.

export const dynamic = "force-dynamic";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM_EMAIL = process.env.TRACKER_FROM_EMAIL || "The Warthens <info@thewarthens.com>";
const NOTIFY_EVERY_MS = 60 * 60 * 1000;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 80;
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const live = (req: NextRequest) => isLiveHost(req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
const NO_STORE = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };

export async function GET(req: NextRequest) {
  try {
    const store = await photoStore(live(req));
    return NextResponse.json({ photos: await listPhotos(store) }, { headers: NO_STORE });
  } catch {
    return fail("The photos could not load. Please try again in a moment.", 503);
  }
}

async function jpeg(part: FormDataEntryValue | null, max: number): Promise<ArrayBuffer | null> {
  if (!part || typeof part === "string" || part.size === 0 || part.size > max) return null;
  const buffer = await part.arrayBuffer();
  const head = new Uint8Array(buffer, 0, 3);
  return head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff ? buffer : null;
}

// At most one email an hour, so a family adding photos does not flood the inbox.
async function tellHost(req: NextRequest, store: Awaited<ReturnType<typeof photoStore>>, name: string) {
  if (!RESEND_API_KEY) return;
  const last = await store.get("notified");
  if (last && Date.now() - Number(new TextDecoder().decode(last)) < NOTIFY_EVERY_MS) return;
  await store.set("notified", String(Date.now()));
  const host = live(req) ? "https://thewarthens.com" : req.nextUrl.origin;
  const link = `${host}/birthday?host=${await hostToken(store)}`;
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: JUSTON_EMAIL,
      subject: "New photos on the birthday page",
      html: `<p>${name ? `${name.replace(/[<>&]/g, "")} added` : "Someone added"} photos to Atiya's birthday page.</p>
<p><a href="${link}">Open the page with your host controls</a>. You can remove any photo from there. Keep this link to yourself.</p>`,
    }),
    signal: AbortSignal.timeout(6000),
  });
}

export async function POST(req: NextRequest) {
  if (tooMany(req.headers.get("x-nf-client-connection-ip") ?? req.headers.get("x-forwarded-for") ?? "unknown")) {
    return fail("That is a lot of photos at once. Please wait a few minutes and add the rest.", 429);
  }

  const form = await req.formData().catch(() => null);
  if (!form) return fail("That photo did not come through. Please try again.", 400);

  const full = await jpeg(form.get("full"), MAX_FULL_BYTES);
  const thumb = await jpeg(form.get("thumb"), MAX_THUMB_BYTES);
  const w = Number(form.get("w"));
  const h = Number(form.get("h"));
  const sized = [w, h].every((n) => Number.isInteger(n) && n >= 10 && n <= 10000);
  if (!full || !thumb || !sized) return fail("That file is not a photo we can add.", 400);

  try {
    const store = await photoStore(live(req));
    if ((await store.list("index/")).length >= MAX_PHOTOS) return fail("The album is full. Thank you for sharing!", 409);

    const name = cleanName(form.get("name"));
    const id = newId(w, h);
    const token = newToken();
    await Promise.all([store.set(`full/${id}`, full), store.set(`thumb/${id}`, thumb), store.set(`owner/${id}`, token)]);
    // The index entry is written last, so a half-saved photo never shows in the album.
    await store.set(indexKey(id, name), "1");
    // The link preview picture. Only the first request to ask for it gets it, which is the host's own first upload.
    if (form.get("cover")) await store.setIfNew("cover", id);

    if (!(await isHost(store, req.headers.get("x-photo-token") ?? ""))) {
      await tellHost(req, store, name).catch(() => {});
    }
    return NextResponse.json({ photo: { id, w, h, name }, token }, { headers: NO_STORE });
  } catch {
    return fail("The photo could not be saved. Please try again.", 503);
  }
}
