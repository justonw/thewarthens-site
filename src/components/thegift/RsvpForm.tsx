"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { EVENT, MAX_NAMES, isClosed, type RsvpStatus } from "@/lib/thegift";

const choices: { value: RsvpStatus; label: string }[] = [
  { value: "yes", label: "Yes, I'll be there" },
  { value: "maybe", label: "Maybe" },
  { value: "no", label: "I can't make it" },
];

const field =
  "block min-h-13 w-full rounded-xl border border-[#d9c096] bg-white px-4 py-3 text-base text-[#3b1416] outline-none placeholder:text-[#a58a76] focus:border-[#6e0f14] focus:ring-4 focus:ring-[#6e0f14]/15";
const serif = "font-[family-name:var(--font-gift-serif)]";

type Done = { status: RsvpStatus; names: string[]; email: string; emailed: boolean; address: string | null };

const mapLink = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
// The flyer gives a start time only; the calendar entry holds two hours.
const calendarLink = (address: string | null) =>
  `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(EVENT.title)}&dates=20261212T190000Z/20261212T210000Z&location=${encodeURIComponent(address ?? EVENT.town)}&details=${encodeURIComponent("https://thewarthens.com/thegift")}`;

export default function RsvpForm() {
  const [names, setNames] = useState<string[]>([""]);
  const [status, setStatus] = useState<RsvpStatus | null>(null);
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const added = useRef(false);
  // Checked in the browser, so a page built days earlier still closes on time.
  const closed = useSyncExternalStore(
    () => () => {},
    () => isClosed(),
    () => false,
  );

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);
  useEffect(() => {
    if (!added.current) return;
    added.current = false;
    document.getElementById(`gift-name-${names.length - 1}`)?.focus();
  }, [names.length]);

  const setName = (i: number, value: string) => setNames((prev) => prev.map((n, x) => (x === i ? value : n)));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const typed = names.map((n) => n.trim()).filter(Boolean);
    if (!names[0].trim()) return setError("Please type your name.");
    if (!status) return setError("Please choose Yes, Maybe, or I can't make it.");
    if (!email.trim()) return setError("Please add your email, so we can send your confirmation.");
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/thegift", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ names: typed, status, email: email.trim(), company_url: trap }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; emailed?: boolean; address?: string | null };
      if (!res.ok || !data.ok) return setError(data.error ?? "Something went wrong. Please try again.");
      setDone({ status, names: status === "no" ? typed.slice(0, 1) : typed, email: email.trim(), emailed: Boolean(data.emailed), address: data.address ?? null });
    } catch {
      setError("We could not reach the website. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  const card = "rounded-3xl border border-[#e4cfa6] bg-[#fffaf2] p-6 shadow-[0_26px_60px_-36px_rgba(110,15,20,0.55)] sm:p-8";

  if (done) {
    const going = done.status !== "no";
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className={`${card} text-center outline-none`}>
        <h3 className={`${serif} text-3xl font-bold text-[#6e0f14]`}>
          {done.status === "yes" ? "You're on the list!" : done.status === "maybe" ? "We saved your maybe." : "We will miss you."}
        </h3>
        <p className="mt-3 text-[#5c3a30]">
          {done.status === "yes" ? "We are so glad you are coming." : done.status === "maybe" ? "We hope you can make it. Answer again when you know." : "Thank you for letting us know."}
        </p>
        <p className="mt-3 text-sm text-[#7a5a4c]">{done.names.join(", ")}</p>
        {going && (
          <div className="mt-5 rounded-2xl border border-[#d9c096] bg-white p-5">
            <p className={`${serif} text-xl font-bold text-[#6e0f14]`}>
              {EVENT.dateLabel} at {EVENT.timeLabel}
            </p>
            {done.address ? <p className="mt-2 text-lg">{done.address}</p> : <p className="mt-2">{EVENT.town}. We will send you the street address.</p>}
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {done.address && (
                <a href={mapLink(done.address)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-[#6e0f14] px-6 text-sm font-bold text-[#fbf3e8] hover:bg-[#8a1319]">
                  Open the map
                </a>
              )}
              <a href={calendarLink(done.address)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-[#6e0f14] px-6 text-sm font-bold text-[#6e0f14] hover:bg-[#6e0f14]/5">
                Add to Google Calendar
              </a>
            </div>
          </div>
        )}
        <p className="mt-5 text-sm text-[#7a5a4c]">
          {done.emailed ? `A confirmation is on its way to ${done.email}. Check spam if you do not see it.` : `Your answer is saved, but the confirmation email did not send.${going ? " Please screenshot this page." : ""}`}
        </p>
        <button type="button" onClick={() => setDone(null)} className="mt-4 min-h-11 text-sm font-bold text-[#6e0f14] underline underline-offset-4">
          Change my answer
        </button>
      </div>
    );
  }

  if (closed) return <p className={`${card} text-center text-lg`}>RSVPs for this brunch are closed.</p>;

  return (
    <form onSubmit={submit} noValidate className={card}>
      <fieldset>
        <legend className="text-sm font-bold text-[#6e0f14]">Your name</legend>
        <div className="mt-2 space-y-3">
          {names.map((n, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                id={`gift-name-${i}`}
                aria-label={i === 0 ? "Your name" : `Guest ${i} name`}
                value={n}
                onChange={(e) => setName(i, e.target.value)}
                maxLength={60}
                autoComplete={i === 0 ? "name" : "off"}
                placeholder={i === 0 ? "First and last name" : "Her first and last name"}
                className={field}
              />
              {i > 0 && (
                <button type="button" onClick={() => setNames((prev) => prev.filter((_, x) => x !== i))} aria-label={`Remove guest ${i}`} className="h-11 w-11 shrink-0 rounded-full border border-[#d9c096] text-lg text-[#6e0f14] hover:bg-[#6e0f14]/5">
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
        {names.length < MAX_NAMES && status !== "no" && (
          <button
            type="button"
            onClick={() => {
              added.current = true;
              setNames((prev) => [...prev, ""]);
            }}
            className="mt-2 min-h-11 text-sm font-bold text-[#6e0f14] underline underline-offset-4"
          >
            + Add a lady coming with you
          </button>
        )}
      </fieldset>

      <fieldset className="mt-5">
        <legend className="text-sm font-bold text-[#6e0f14]">Your answer</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          {choices.map((c) => (
            <label
              key={c.value}
              className={`flex min-h-13 cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-center text-sm font-bold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#a97a2c] ${
                status === c.value ? "border-[#6e0f14] bg-[#6e0f14] text-[#fbf3e8]" : "border-[#d9c096] bg-white text-[#6e0f14] hover:border-[#6e0f14]"
              }`}
            >
              <input type="radio" name="gift-status" value={c.value} checked={status === c.value} onChange={() => setStatus(c.value)} className="sr-only" />
              {c.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label htmlFor="gift-email" className="mt-5 block text-sm font-bold text-[#6e0f14]">
        Your email
      </label>
      <input id="gift-email" type="email" inputMode="email" autoComplete="email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={`${field} mt-2`} />

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="gift-company">Company website</label>
        <input id="gift-company" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-[#fde8e8] px-4 py-3 text-sm font-semibold text-[#8a1319]">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="mt-6 min-h-14 w-full rounded-full bg-[#6e0f14] text-base font-bold uppercase tracking-[0.2em] text-[#fbf3e8] shadow-lg shadow-[#6e0f14]/25 transition-colors hover:bg-[#8a1319] disabled:opacity-60">
        {busy ? "Sending…" : "Send my RSVP"}
      </button>
    </form>
  );
}
