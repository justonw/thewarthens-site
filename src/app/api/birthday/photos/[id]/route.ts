import { NextRequest, NextResponse } from "next/server";
import { isLiveHost } from "@/lib/coaching-recipients";
import { ID_PATTERN, isHost, mayRemove, photoStore, removePhoto } from "@/lib/birthday-photos";

// One photo in the birthday album.
//   GET     the picture itself (?size=thumb for the gallery, ?download=1 to save it as a file)
//   DELETE  take it down: allowed for the person who added it and for the host (x-photo-token header)
// "host" as the id is a check for the host's private link.

export const dynamic = "force-dynamic";

const live = (req: NextRequest) => isLiveHost(req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
const notFound = () => new NextResponse("Not found", { status: 404 });

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === "host") {
    const store = await photoStore(live(req));
    return NextResponse.json({ host: await isHost(store, req.headers.get("x-photo-token") ?? "") }, { headers: { "Cache-Control": "no-store" } });
  }
  if (!ID_PATTERN.test(id)) return notFound();

  const thumb = req.nextUrl.searchParams.get("size") === "thumb";
  const store = await photoStore(live(req));
  const bytes = await store.get(`${thumb ? "thumb" : "full"}/${id}`);
  if (!bytes) return notFound();

  const headers: Record<string, string> = {
    "Content-Type": "image/jpeg",
    "Cache-Control": "public, max-age=86400",
    "Netlify-CDN-Cache-Control": "public, max-age=300",
    "Netlify-Vary": "query",
    "X-Robots-Tag": "noindex",
  };
  if (req.nextUrl.searchParams.get("download")) {
    headers["Content-Disposition"] = `attachment; filename="atiya-birthday-${id.slice(-6)}.jpg"`;
  }
  return new NextResponse(bytes, { headers });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!ID_PATTERN.test(id)) return notFound();
  const store = await photoStore(live(req));
  if (!(await mayRemove(store, id, req.headers.get("x-photo-token") ?? ""))) {
    return NextResponse.json({ error: "Only the person who added this photo can remove it." }, { status: 403 });
  }
  await removePhoto(store, id);
  return NextResponse.json({ ok: true });
}
