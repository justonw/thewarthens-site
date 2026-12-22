"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { contactTopics, MESSAGE_MAX } from "@/lib/contact-topics";
import { track } from "@/lib/track";

// A short question box at the end of an article. It sends through the same route as the Contact page.
const field =
  "mt-1.5 block w-full rounded-xl border border-border-subtle bg-background px-4 py-3 text-base outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10";

export default function ArticleQuestion({ title }: { title: string }) {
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

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setError("");
    setStatus("sending");
    const intro = `About the article "${title}":\n\n`;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic: contactTopics[0], message: intro + message, company, elapsed: Math.round(performance.timeOrigin + performance.now() - openedAt.current) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "We could not send that. Please try again, or email info@thewarthens.com.");
        setStatus("idle");
        return;
      }
      track("article-question");
      setStatus("sent");
    } catch {
      setError("We could not send that. Please check your connection, or email info@thewarthens.com.");
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="rounded-2xl bg-green-600/10 px-5 py-4 text-sm font-semibold text-green-800">
        Thank you, we got your question. We read every one and will write back.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="relative text-left">
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Your question or thought
        <textarea required rows={4} maxLength={MESSAGE_MAX - 300} value={message} onChange={(e) => setMessage(e.target.value)} className={`${field} resize-y font-normal`} />
      </label>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Your name
          <input type="text" required autoComplete="name" maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className={`${field} font-normal`} />
        </label>
        <label className="block text-sm font-semibold">
          Your email
          <input type="email" required autoComplete="email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} className={`${field} font-normal`} />
        </label>
      </div>
      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-red-500/10 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-indigo-700 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-800 disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send"}
      </button>
      <p className="mt-3 text-xs text-foreground-muted">
        By submitting your email, you consent to receive communications from The Warthens, such as a reply to your message. See our{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
