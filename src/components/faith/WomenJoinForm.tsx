"use client";

import { useState } from "react";
import NextSteps from "@/components/NextSteps";

const messages: Record<string, string> = {
  name: "Please enter your first name using letters only.",
  email: "That email doesn't look right. Check it and try again.",
  "slow-down": "That was a lot of tries. Please wait a few minutes.",
};
const fallback = "Something went wrong. Try again in a moment, or email info@thewarthens.com.";

const field =
  "mt-1.5 block min-h-12 w-full rounded-xl border border-border-subtle bg-background px-4 py-2.5 text-base outline-none focus:border-mauve-700 focus:ring-2 focus:ring-mauve-700/20";

export default function WomenJoinForm() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [confirmed, setConfirmed] = useState(true);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/women-join", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ firstName, email, company_url: trap }) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setConfirmed(data.confirmed !== false);
        return setStatus("done");
      }
      setMessage(messages[data.error] ?? fallback);
      setStatus("error");
    } catch {
      setMessage(fallback);
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <>
        <p role="status" className="rounded-2xl bg-green-600/10 px-5 py-4 text-center font-semibold text-green-800">
          Thank you, {firstName.trim()}. We received your note and we will be in touch.{confirmed ? " A short confirmation is on its way to your email." : ""}
        </p>
        <NextSteps
          heading="While you wait"
          className="mt-5"
          steps={[{ label: "Know who He is", note: "Source of Life: a guided walk through Scripture.", href: "/source-of-life" }]}
        />
      </>
    );
  }

  return (
    <form onSubmit={submit} className="text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          First name
          <input type="text" required maxLength={40} autoComplete="given-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className={field} />
        </label>
        <label className="block text-sm font-semibold">
          Email
          <input type="email" required maxLength={200} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
        </label>
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="women-join-company">Company website</label>
        <input id="women-join-company" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>
      <button type="submit" disabled={status === "loading"} className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-mauve-700 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-mauve-800 disabled:opacity-60">
        {status === "loading" ? "Sending…" : "Join the community"}
      </button>
      {status === "error" && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {message}
        </p>
      )}
      <p className="mt-3 text-center text-xs text-foreground-muted">By submitting, you agree that we may email you about Women Who Seek.</p>
    </form>
  );
}
