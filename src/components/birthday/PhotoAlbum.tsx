"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/birthday-photos";
import { makeZip } from "./zip";

const API = "/api/birthday/photos";
const TOKENS = "bd-photo-tokens";
const HOST = "bd-photo-host";
const NAME = "bd-photo-name";

const full = (id: string) => `${API}/${id}`;
const thumb = (id: string) => `${API}/${id}?size=thumb`;
const fileName = (n: number) => `atiya-birthday-${String(n).padStart(2, "0")}.jpg`;
const serif = "font-[family-name:var(--font-bd-serif)]";

function stored(key: string) {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}
function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private browsing: the photo is still saved, only the "remove" button is forgotten.
  }
}
function ownTokens(): Record<string, string> {
  try {
    return JSON.parse(stored(TOKENS) || "{}");
  } catch {
    return {};
  }
}

// Phones can hand a picture straight to the share sheet, where "Save Image" puts it in the camera roll.
function canShare(files: File[]) {
  return window.matchMedia("(pointer: coarse)").matches && typeof navigator.canShare === "function" && navigator.canShare({ files });
}

function saveFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

async function fetchFile(id: string, name: string) {
  const res = await fetch(full(id));
  if (!res.ok) throw new Error("download failed");
  return new File([await res.blob()], name, { type: "image/jpeg" });
}

// Redraws a picked photo at a sensible size. This also drops the hidden camera data, including location.
async function resize(source: ImageBitmap | HTMLImageElement, longEdge: number, quality: number) {
  const scale = Math.min(1, longEdge / Math.max(source.width, source.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(source.width * scale);
  canvas.height = Math.round(source.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("no canvas");
  context.drawImage(source, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", quality));
  if (!blob) throw new Error("no jpeg");
  return { blob, w: canvas.width, h: canvas.height };
}

async function decode(file: File): Promise<ImageBitmap | HTMLImageElement> {
  try {
    return await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      return img;
    } finally {
      URL.revokeObjectURL(url);
    }
  }
}

async function prepare(file: File) {
  const source = await decode(file);
  let big = await resize(source, 3000, 0.88);
  if (big.blob.size > 3_600_000) big = await resize(source, 2400, 0.82);
  const small = await resize(source, 800, 0.8);
  return { big, small };
}

function DownloadIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 21h16" />
    </svg>
  );
}
function PlusIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

type AllState = { step: "idle" } | { step: "working"; done: number; total: number } | { step: "ready"; files: File[] };

export default function PhotoAlbum() {
  const [photos, setPhotos] = useState<Photo[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [open, setOpen] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [upload, setUpload] = useState<{ done: number; total: number } | null>(null);
  const [message, setMessage] = useState<{ good: boolean; text: string } | null>(null);
  const [all, setAll] = useState<AllState>({ step: "idle" });
  const [busy, setBusy] = useState("");
  const [tokens, setTokens] = useState<Record<string, string>>({});
  const [host, setHost] = useState("");
  const [note, setNote] = useState("");
  const picker = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const files = useRef(new Map<string, File>());
  const touchX = useRef(0);

  const load = useCallback(async () => {
    try {
      const res = await fetch(API, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPhotos(data.photos);
      setLoadError("");
    } catch {
      setLoadError("The photos could not load. Please check your connection and try again.");
    }
  }, []);

  useEffect(() => {
    // Read after mounting: the saved name, the remove buttons, and the host link live in this browser.
    const url = new URL(window.location.href);
    const fromLink = url.searchParams.get("host");
    if (fromLink) {
      store(HOST, fromLink);
      url.searchParams.delete("host");
      window.history.replaceState(null, "", url);
    }
    const saved = fromLink || stored(HOST);
    queueMicrotask(() => {
      setTokens(ownTokens());
      setName(stored(NAME));
      load();
    });
    if (saved) {
      fetch(`${API}/host`, { headers: { "x-photo-token": saved } })
        .then((r) => r.json())
        .then((d) => d.host && setHost(saved))
        .catch(() => {});
    }
  }, [load]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open !== null && !el.open) el.showModal();
    if (open === null && el.open) el.close();
  }, [open]);

  const count = photos?.length ?? 0;
  const numberOf = (index: number) => index + 1;

  async function downloadOne(photo: Photo, index: number) {
    setNote("");
    setBusy(photo.id);
    try {
      let file = files.current.get(photo.id);
      if (!file) {
        file = await fetchFile(photo.id, fileName(numberOf(index)));
        files.current.set(photo.id, file);
      }
      if (canShare([file])) {
        try {
          await navigator.share({ files: [file] });
        } catch (error) {
          const kind = (error as Error).name;
          if (kind === "NotAllowedError") setNote("Your photo is ready. Tap Download once more.");
          else if (kind !== "AbortError") saveFile(file, file.name);
        }
      } else {
        saveFile(file, file.name);
      }
    } catch {
      setNote("That download did not finish. Please try again.");
    } finally {
      setBusy("");
    }
  }

  async function zipAll(list: File[]) {
    saveFile(await makeZip(list), "atiya-birthday-photos.zip");
  }

  async function downloadAll() {
    if (!photos?.length || all.step === "working") return;
    setNote("");
    const list: File[] = [];
    setAll({ step: "working", done: 0, total: photos.length });
    try {
      for (let i = 0; i < photos.length; i += 4) {
        const batch = await Promise.all(
          photos.slice(i, i + 4).map((p, j) => files.current.get(p.id) ?? fetchFile(p.id, fileName(numberOf(i + j)))),
        );
        batch.forEach((f, j) => files.current.set(photos[i + j].id, f));
        list.push(...batch);
        setAll({ step: "working", done: list.length, total: photos.length });
      }
      if (canShare(list)) {
        setAll({ step: "ready", files: list });
      } else {
        await zipAll(list);
        setAll({ step: "idle" });
        setNote("All photos are downloading as one zip file. Open it to see them.");
      }
    } catch {
      setAll({ step: "idle" });
      setNote("The download did not finish. Please try again.");
    }
  }

  async function shareAll(list: File[]) {
    try {
      await navigator.share({ files: list });
      setAll({ step: "idle" });
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        await zipAll(list);
        setAll({ step: "idle" });
      }
    }
  }

  async function add(picked: FileList | null) {
    const chosen = Array.from(picked ?? []);
    if (!chosen.length) return;
    setMessage(null);
    store(NAME, name.trim());
    let added = 0;
    let problem = "";
    for (let i = 0; i < chosen.length; i++) {
      setUpload({ done: i, total: chosen.length });
      try {
        const { big, small } = await prepare(chosen[i]).catch(() => {
          throw new Error("One file could not be opened as a photo. A JPG or PNG will work.");
        });
        const form = new FormData();
        form.set("full", big.blob, "full.jpg");
        form.set("thumb", small.blob, "thumb.jpg");
        form.set("w", String(big.w));
        form.set("h", String(big.h));
        form.set("name", name);
        const res = await fetch(API, { method: "POST", body: form, headers: host ? { "x-photo-token": host } : undefined });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "One photo did not upload. Please try it again.");
        added++;
        const next = { ...ownTokens(), [data.photo.id]: data.token };
        store(TOKENS, JSON.stringify(next));
        setTokens(next);
        setPhotos((list) => [data.photo, ...(list ?? [])]);
      } catch (error) {
        problem = error instanceof TypeError ? "The connection dropped. Please try again." : (error as Error).message;
      }
    }
    setUpload(null);
    if (picker.current) picker.current.value = "";
    if (added) {
      const thanks = `${added === 1 ? "Your photo is" : `Your ${added} photos are`} in the album. Thank you!`;
      setMessage({ good: !problem, text: problem ? `${thanks} ${problem}` : thanks });
    } else if (problem) {
      setMessage({ good: false, text: problem });
    }
  }

  async function remove(photo: Photo) {
    if (!window.confirm("Remove this photo from the album for everyone?")) return;
    const res = await fetch(full(photo.id), { method: "DELETE", headers: { "x-photo-token": host || tokens[photo.id] || "" } }).catch(() => null);
    if (!res?.ok) {
      setNote("That photo could not be removed.");
      return;
    }
    setOpen(null);
    setPhotos((list) => (list ?? []).filter((p) => p.id !== photo.id));
  }

  const step = (by: number) => setOpen((i) => (i === null || !count ? i : (i + by + count) % count));
  const current = open !== null && photos ? photos[open] : null;

  return (
    <>
      {/* The two things to do here */}
      <div className="relative z-10 mx-auto -mt-14 max-w-3xl px-4 sm:px-6">
        <div className="grid gap-3 rounded-[2rem] bg-white p-4 shadow-[0_30px_60px_-30px_rgba(76,5,100,0.55)] ring-1 ring-[#eadcf7] sm:grid-cols-2 sm:p-5">
          <div className="flex flex-col">
            {all.step === "ready" ? (
              <button type="button" onClick={() => shareAll(all.files)} className="inline-flex min-h-16 items-center justify-center gap-2 rounded-2xl bg-[#15803d] px-5 text-lg font-extrabold text-white">
                <DownloadIcon /> Save all {all.files.length} to my phone
              </button>
            ) : (
              <button
                type="button"
                onClick={downloadAll}
                disabled={!count || all.step === "working"}
                className="inline-flex min-h-16 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#7c3aed] to-[#c026d3] px-5 text-lg font-extrabold text-white transition hover:brightness-110 disabled:opacity-60"
              >
                <DownloadIcon />
                {all.step === "working" ? `Getting ${all.done} of ${all.total}…` : "Download all photos"}
              </button>
            )}
            <p className="mt-2 px-1 text-center text-sm text-[#6b5a80]">Keep them as a keepsake.</p>
          </div>

          <div className="flex flex-col">
            <button
              type="button"
              onClick={() => picker.current?.click()}
              disabled={Boolean(upload)}
              className="inline-flex min-h-16 items-center justify-center gap-2 rounded-2xl border-2 border-[#e11d48] bg-white px-5 text-lg font-extrabold text-[#be123c] transition hover:bg-[#fff1f2] disabled:opacity-60"
            >
              <PlusIcon />
              {upload ? `Adding ${upload.done + 1} of ${upload.total}…` : "Add your photos"}
            </button>
            <p className="mt-2 px-1 text-center text-sm text-[#6b5a80]">Took some pictures? Share them here.</p>
          </div>

          <label className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#5b4a6e] sm:col-span-2">
            <span className="font-bold">
              Your name <span className="font-normal">(optional, shows on your photos)</span>
            </span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={24}
              autoComplete="given-name"
              className="min-h-11 min-w-0 flex-1 rounded-xl border-2 border-[#eadcf7] px-3 text-base text-[#2a1a3d] outline-none focus:border-[#7c3aed]"
            />
          </label>
          <input ref={picker} type="file" accept="image/*" multiple className="sr-only" tabIndex={-1} aria-label="Choose photos to add" onChange={(e) => add(e.target.files)} />

          {upload && (
            <div className="h-2 overflow-hidden rounded-full bg-[#f3e8ff] sm:col-span-2" aria-hidden>
              <div className="h-full rounded-full bg-[#e11d48] transition-all" style={{ width: `${Math.max(6, (upload.done / upload.total) * 100)}%` }} />
            </div>
          )}
          <p aria-live="polite" className={`text-center text-sm font-bold sm:col-span-2 ${message ? (message.good ? "text-[#15803d]" : "text-[#be123c]") : "sr-only"}`}>
            {message?.text}
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-3 pb-16 pt-10 sm:px-6" aria-labelledby="album">
        <div className="flex flex-wrap items-end justify-between gap-2 px-1">
          <h2 id="album" className={`${serif} text-3xl font-semibold text-[#2e1065] sm:text-4xl`}>
            The photos
          </h2>
          {count > 0 && <p className="text-sm font-bold text-[#6b5a80]">{count} {count === 1 ? "photo" : "photos"}</p>}
        </div>
        <p className="mt-1 px-1 text-[#5b4a6e]">
          Tap a photo to see it big. Tap <b>Download</b> to keep it.
          <span className="hidden pointer-coarse:inline"> On your phone, choose <b>Save Image</b> to add it to your photos.</span>
        </p>
        <p aria-live="polite" className={note ? "mt-3 rounded-xl bg-[#f3e8ff] px-4 py-3 text-sm font-bold text-[#4c1d95]" : "sr-only"}>
          {note}
        </p>

        {loadError && (
          <div className="mt-6 rounded-3xl border-2 border-[#fecdd3] bg-white p-6 text-center">
            <p className="text-[#be123c]">{loadError}</p>
            <button type="button" onClick={load} className="mt-3 min-h-12 rounded-full bg-[#7c3aed] px-6 font-bold text-white">
              Try again
            </button>
          </div>
        )}
        {!photos && !loadError && (
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4" aria-label="Loading photos">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-[#f3e8ff]" />
            ))}
          </div>
        )}
        {photos && count === 0 && <p className="mt-6 rounded-3xl bg-white p-8 text-center text-[#5b4a6e] ring-1 ring-[#eadcf7]">No photos yet. Be the first to add one!</p>}

        <ul className="mt-5 grid grid-flow-dense grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {photos?.map((photo, i) => {
            const wide = photo.w > photo.h;
            return (
              <li key={photo.id} className={`flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#eadcf7] ${wide ? "col-span-2" : ""}`}>
                <button type="button" onClick={() => setOpen(i)} className="relative block w-full flex-1 cursor-zoom-in" aria-label={`See photo ${i + 1} bigger`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumb(photo.id)}
                    alt={photo.name ? `Birthday photo added by ${photo.name}` : `Birthday photo ${i + 1}`}
                    width={photo.w}
                    height={photo.h}
                    loading={i < 4 ? "eager" : "lazy"}
                    className={`h-full w-full object-cover ${wide ? "aspect-[3/2]" : "aspect-[3/4]"}`}
                  />
                  {photo.name && <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2.5 py-1 text-xs font-bold text-white">From {photo.name}</span>}
                </button>
                <button
                  type="button"
                  onClick={() => downloadOne(photo, i)}
                  disabled={busy === photo.id}
                  className="flex min-h-12 items-center justify-center gap-2 font-extrabold text-[#6d28d9] transition hover:bg-[#f3e8ff]"
                >
                  <DownloadIcon />
                  {busy === photo.id ? "Getting it…" : "Download"}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#150a24]/95 p-0 text-white backdrop:bg-transparent"
        aria-label="Photo viewer"
      >
        {current && open !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <p className="text-sm font-bold">
                {open + 1} of {count}
                {current.name ? ` · From ${current.name}` : ""}
              </p>
              <button type="button" onClick={() => setOpen(null)} className="min-h-11 rounded-full bg-white/15 px-5 font-bold">
                Close
              </button>
            </div>
            <div
              className="relative min-h-0 flex-1 px-2"
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                const moved = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={current.id} src={full(current.id)} alt={`Birthday photo ${open + 1}`} className="h-full w-full object-contain" />
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-black/55 text-3xl leading-none">
                ‹
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-black/55 text-3xl leading-none">
                ›
              </button>
            </div>
            <div className="flex flex-col items-center gap-2 px-4 pb-5 pt-3">
              {note && <p className="text-sm font-bold text-[#fde68a]">{note}</p>}
              <button
                type="button"
                onClick={() => downloadOne(current, open)}
                disabled={busy === current.id}
                className="inline-flex min-h-14 w-full max-w-sm items-center justify-center gap-2 rounded-full bg-white text-lg font-extrabold text-[#6d28d9]"
              >
                <DownloadIcon />
                {busy === current.id ? "Getting it…" : "Download this photo"}
              </button>
              {(host || tokens[current.id]) && (
                <button type="button" onClick={() => remove(current)} className="min-h-11 px-4 text-sm font-bold text-white/80 underline">
                  Remove from album
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
