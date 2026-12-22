import Link from "next/link";
import type { FunnelEvent } from "@/lib/funnel";

// A short "what next" list: each row is something a person might want, in their words, and goes straight there.
export type NextStep = { label: string; note: string; href: string; track?: FunnelEvent };

export function StepArrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export const stepClass =
  "group flex w-full items-center gap-4 rounded-2xl border border-border-subtle bg-background px-4 py-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-indigo-500/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700";

export function StepText({ label, note }: { label: string; note: string }) {
  return (
    <span className="min-w-0 flex-1">
      <span className="block text-[15px] font-semibold leading-snug text-foreground">{label}</span>
      <span className="mt-0.5 block text-[13px] leading-snug text-foreground-muted">{note}</span>
    </span>
  );
}

export default function NextSteps({ heading, steps, className = "" }: { heading: string; steps: NextStep[]; className?: string }) {
  return (
    <div className={`text-left ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground-muted">{heading}</p>
      <ul className="mt-3 space-y-2.5">
        {steps.map((s) => (
          <li key={s.href}>
            <Link href={s.href} data-track={s.track ?? "next-after-thanks"} className={stepClass}>
              <StepText label={s.label} note={s.note} />
              <StepArrow className="text-indigo-700 transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
