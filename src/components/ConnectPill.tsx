"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CopyEmailButton from "./CopyEmailButton";
import { CONTACT_EMAIL } from "./ContactBand";

// A small "Questions? Talk with us" button that stays in the corner while someone reads. It opens a card with our email
// and a link to the message form. It steps aside when a contact block (anything marked data-connect) is on screen, and
// closing it with the X keeps it away for the rest of the visit. Nothing is stored in the browser.

const SHOW_AFTER_PX = 400;

// Pages that already lead with contact, or have their own bar or button in the same corner.
const SKIP_EXACT = ["/resume"];
const SKIP_UNDER = ["/contact", "/tech/coaching", "/source-of-life", "/privacy", "/terms", "/refunds", "/unsubscribe"];

export default function ConnectPill() {
  const path = usePathname() || "/";
  const [near, setNear] = useState(false);
  const [openOn, setOpenOn] = useState<string | null>(null); // the page the card was opened on, so a new page starts closed
  const [dismissed, setDismissed] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  const skip = dismissed || SKIP_EXACT.includes(path) || SKIP_UNDER.some((p) => path === p || path.startsWith(`${p}/`));
  const open = openOn === path;

  useEffect(() => {
    if (skip) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const blocked = Array.from(document.querySelectorAll("[data-connect]")).some((el) => {
        const r = el.getBoundingClientRect();
        // From the footer's contact band down, the button is not needed.
        return r.top < window.innerHeight && (r.bottom > 0 || el.getAttribute("data-connect") === "end");
      });
      setNear(window.scrollY > SHOW_AFTER_PX && !blocked);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [skip, path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpenOn(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  if (skip) return null;
  const show = near || open;

  return (
    <div
      ref={wrap}
      inert={!show}
      className={`fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end transition duration-300 motion-reduce:transition-none print:hidden sm:bottom-6 sm:right-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div
        id="connect-card"
        role="region"
        aria-label="Contact The Warthens"
        hidden={!open}
        className="mb-3 w-[min(21rem,calc(100vw-2rem))] rounded-3xl border border-slate-900/10 bg-white p-5 text-left text-slate-900 shadow-2xl shadow-slate-900/25"
      >
        <p className="text-lg font-semibold leading-snug">We&apos;d love to hear from you</p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          Ask a question, tell us your story, or set up a time to talk. We read every message.
        </p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          data-track="connect-email"
          className="mt-2 inline-flex min-h-11 items-center font-semibold text-purple-800 underline decoration-purple-300 underline-offset-4 hover:text-purple-900"
        >
          {CONTACT_EMAIL}
        </a>
        <div className="mt-2 flex flex-wrap gap-2">
          <Link
            href="/contact#message"
            data-track="connect-message"
            className="inline-flex min-h-11 items-center rounded-full bg-purple-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-purple-800"
          >
            Send a message
          </Link>
          <CopyEmailButton
            email={CONTACT_EMAIL}
            className="inline-flex min-h-11 items-center rounded-full border border-purple-600/40 px-5 text-sm font-semibold text-purple-800 transition-colors hover:bg-purple-50"
          />
        </div>
      </div>

      <div className="flex items-center rounded-full bg-purple-700 text-white shadow-lg shadow-purple-950/30">
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="connect-card"
          data-track="connect-open"
          onClick={() => setOpenOn(open ? null : path)}
          className="inline-flex min-h-11 items-center gap-2 rounded-l-full py-2 pl-4 pr-2 text-sm font-semibold transition-colors hover:bg-purple-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="m4 7 8 6 8-6" />
          </svg>
          Questions? Talk with us
        </button>
        <button
          type="button"
          aria-label="Hide this contact button"
          onClick={() => setDismissed(true)}
          className="grid h-11 w-10 place-items-center rounded-r-full text-purple-200 transition-colors hover:bg-purple-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
        >
          <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="m5 5 10 10M15 5 5 15" />
          </svg>
        </button>
      </div>
    </div>
  );
}
