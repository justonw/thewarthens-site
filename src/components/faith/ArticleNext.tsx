"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONTACT_EMAIL } from "@/components/ContactBand";
import StayInTouch from "@/components/StayInTouch";
import ArticleQuestion from "@/components/faith/ArticleQuestion";
import { StepArrow, StepText, stepClass, type NextStep } from "@/components/NextSteps";

// The end of an article: the reader picks what would help them next, so finishing the page is not the end of the visit.
export default function ArticleNext({ title, next, situation }: { title: string; next: NextStep; situation: NextStep }) {
  const [panel, setPanel] = useState<"ask" | "notes" | null>(null);
  const toggle = (which: "ask" | "notes") => setPanel((p) => (p === which ? null : which));
  // The "Ask us" link under the article title lands here with the question box already open.
  useEffect(() => {
    const openFromLink = () => {
      if (window.location.hash === "#ask") setPanel("ask");
    };
    openFromLink();
    window.addEventListener("hashchange", openFromLink);
    return () => window.removeEventListener("hashchange", openFromLink);
  }, []);

  const link = (step: NextStep) => (
    <Link href={step.href} data-track={step.track} className={stepClass}>
      <StepText label={step.label} note={step.note} />
      <StepArrow className="text-indigo-700 transition-transform group-hover:translate-x-1" />
    </Link>
  );

  const opener = (which: "ask" | "notes", label: string, note: string) => (
    <button
      type="button"
      aria-expanded={panel === which}
      aria-controls={`article-${which}`}
      data-track={which === "ask" ? "next-ask" : "next-notes"}
      onClick={() => toggle(which)}
      className={`${stepClass} ${panel === which ? "border-indigo-600" : ""}`}
    >
      <StepText label={label} note={note} />
      <StepArrow className={`text-indigo-700 transition-transform ${panel === which ? "-rotate-90" : "rotate-90"}`} />
    </button>
  );

  return (
    <div data-connect>
      <h2 className="text-2xl font-semibold text-foreground">What would help you next?</h2>
      <ul className="mt-5 space-y-2.5">
        <li>{link(next)}</li>
        <li id="ask" className="scroll-mt-28">
          {opener("ask", "I have a question about this", "Ask us here. We read every one.")}
          <div id="article-ask" hidden={panel !== "ask"} className="mt-2.5 rounded-2xl border border-border-subtle bg-background-elevated p-5">
            <ArticleQuestion title={title} />
          </div>
        </li>
        <li>{link(situation)}</li>
        <li>
          {opener("notes", "Send me the occasional note", "Something we're learning, one practical step, and encouragement.")}
          <div id="article-notes" hidden={panel !== "notes"} className="mt-2.5">
            <StayInTouch from="faith" />
          </div>
        </li>
      </ul>
      <p className="mt-5 leading-relaxed text-foreground-muted">
        Want to connect, or set up a time to talk? Email us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} data-track="connect-email" className="font-semibold text-indigo-800 underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>{" "}
        or{" "}
        <Link href="/contact#message" data-track="connect-message" className="font-semibold text-indigo-800 underline underline-offset-4">
          send us a message
        </Link>
        .
      </p>
    </div>
  );
}
