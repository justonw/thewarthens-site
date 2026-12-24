"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/components/ContactBand";
import { MESSAGE_MAX } from "@/lib/contact-topics";
import { track } from "@/lib/track";

// The main way to reach us, placed right on a page so nobody has to go looking for a form. The visitor picks what they
// came to do, writes it, and leaves a name and email. It sends through the same route as the Contact page.
// `data-connect` tells the floating contact button to step aside while this box is on screen.

const kinds = [
  { id: "question", chip: "Ask a question", label: "What is your question?", topic: "A question about a video or resource", button: "Send my question" },
  { id: "talk", chip: "Talk something through", label: "What would you like to talk through?", topic: "I would like to talk something through", button: "Send my message" },
  { id: "request", chip: "Request a topic", label: "What would you like us to cover next?", topic: "Suggest a video or topic", button: "Send my request" },
] as const;

const field =
  "mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-normal text-slate-900 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-700/15";

export default function AskBox({ heading, intro, id, className = "" }: { heading: string; intro: string; id?: string; className?: string }) {
  const group = useId();
  const [kind, setKind] = useState<(typeof kinds)[number]["id"]>("question");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = performance.timeOrigin + performance.now();
  }, []);
  const chosen = kinds.find((k) => k.id === kind) ?? kinds[0];

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic: chosen.topic, message, company, page: window.location.pathname, elapsed: Math.round(performance.timeOrigin + performance.now() - openedAt.current) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || `We could not send that. Please try again, or email ${CONTACT_EMAIL}.`);
        setStatus("idle");
        return;
      }
      track("contact-sent");
      setStatus("sent");
    } catch {
      setError(`We could not send that. Please check your connection, or email ${CONTACT_EMAIL}.`);
      setStatus("idle");
    }
  }

  return (
    <div id={id} data-connect className={`scroll-mt-28 print:hidden rounded-3xl border border-purple-700/20 bg-white p-5 text-left text-slate-900 shadow-xl shadow-purple-950/10 sm:p-8 ${className}`}>
      <h2 className="text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">{heading}</h2>
      <p className="mt-2 text-base leading-relaxed text-slate-600">{intro}</p>

      {status === "sent" ? (
        <p role="status" className="mt-5 rounded-2xl bg-green-50 px-5 py-4 font-semibold text-green-900">
          Thank you, we got it. We read every message and will write back by email.
        </p>
      ) : (
        <form onSubmit={submit} className="relative mt-5">
          <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
            <label>
              Company
              <input type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
            </label>
          </div>
          <fieldset>
            <legend className="sr-only">What would you like to do?</legend>
            <div className="flex flex-wrap gap-2">
              {kinds.map((k) => (
                <label key={k.id} className="cursor-pointer">
                  <input type="radio" name={group} value={k.id} checked={kind === k.id} onChange={() => setKind(k.id)} className="peer sr-only" />
                  <span className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-4 text-sm font-semibold text-slate-700 peer-checked:border-purple-700 peer-checked:bg-purple-700 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-purple-700">
                    {k.chip}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="mt-4 block text-sm font-semibold">
            {chosen.label}
            <textarea required rows={4} maxLength={MESSAGE_MAX} value={message} onFocus={() => track("ask-started")} onChange={(e) => setMessage(e.target.value)} className={`${field} resize-y`} />
          </label>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold">
              Your name
              <input type="text" required autoComplete="name" maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className={field} />
            </label>
            <label className="block text-sm font-semibold">
              Your email
              <input type="email" required autoComplete="email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
            </label>
          </div>
          {error && (
            <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
              {error}
            </p>
          )}
          <button type="submit" disabled={status === "sending"} className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-purple-700 px-8 text-base font-semibold text-white transition-colors hover:bg-purple-800 disabled:opacity-60 sm:w-auto">
            {status === "sending" ? "Sending…" : chosen.button}
          </button>
          <p className="mt-3 text-sm text-slate-600">We read every message and write back by email.</p>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            By submitting your email, you consent to receive communications from The Warthens, such as a reply to your message. See our{" "}
            <Link href="/privacy" className="underline underline-offset-2">
              privacy policy
            </Link>
            .
          </p>
        </form>
      )}

      <p className="mt-4 border-t border-slate-200 pt-4 text-sm text-slate-600">
        Prefer your own email?{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} data-track="connect-email" className="font-semibold text-purple-800 underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  );
}
