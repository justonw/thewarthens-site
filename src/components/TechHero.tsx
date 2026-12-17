import Link from "next/link";
import Reveal from "@/components/Reveal";

// The top of the Tech Journey page: a deep-blue band that says what this is, gives the two things most people come
// for, and lays out the path in order. Colors are written out (not theme tokens) so the white text always reads on the dark band.

const fields = ["Coding", "IT", "Cybersecurity", "Sales", "Marketing tech", "Healthcare tech", "UX", "The trades"];

const steps = [
  { href: "#quiz", title: "Find your path", note: "A 2-minute quiz about how you like to work" },
  { href: "#pay", title: "See the pay", note: "Real 2026 entry-level ranges for each path" },
  { href: "#start-here", title: "Start learning", note: "Free step-by-step guides, no course needed" },
  { href: "#get-hired", title: "Get hired", note: "A resume tailored to the job, ready for the AI scan" },
];

const heroBackground = {
  backgroundImage:
    "radial-gradient(55% 70% at 90% 8%, rgba(56,189,248,0.38), transparent 62%), radial-gradient(45% 55% at 4% 100%, rgba(139,92,246,0.34), transparent 62%), radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(180deg, #07142e 0%, #0f2257 100%)",
  backgroundSize: "auto, auto, 24px 24px, auto",
} as const;

export default function TechHero() {
  return (
    <section className="relative isolate overflow-hidden text-white" style={heroBackground}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-14 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pb-20 lg:pt-20">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-sky-300" />
            Tech Journey · Free to start
          </p>
          <h1 className="text-balance mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Your career is connected to your{" "}
            <span className="bg-gradient-to-r from-sky-300 via-blue-200 to-violet-300 bg-clip-text text-transparent">peace</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
            Income problems become real problems: missing time with your family, driving for hours after your shift
            ends, watching bills pile up. Tech is the field that changed things for us, and the door is wider than most
            people think.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#quiz"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-base font-semibold text-[#0f2257] shadow-lg shadow-black/30 transition-transform hover:-translate-y-0.5"
            >
              Take the 2-minute quiz
              <span aria-hidden>→</span>
            </a>
            <Link
              href="/resume"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              Tailor your resume
            </Link>
          </div>
          <p className="mt-3 text-sm text-blue-100/70">No degree needed for most of these paths.</p>
          <ul aria-label="Paths covered" className="mt-6 flex flex-wrap gap-2">
            {fields.map((f) => (
              <li key={f} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-sm font-medium text-blue-50">
                {f}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={80}>
          <nav aria-label="Your path in four steps" className="rounded-3xl border border-white/15 bg-white/[0.07] p-5 shadow-2xl shadow-black/30 backdrop-blur sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">Your path in four steps</p>
            <ol className="mt-5">
              {steps.map((s, i) => {
                const last = i === steps.length - 1;
                return (
                  <li key={s.title}>
                    <a href={s.href} className="group grid min-h-11 grid-cols-[2.5rem_1fr] gap-4 rounded-xl">
                      <span className="relative flex flex-col items-center">
                        <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-900/40">
                          {i + 1}
                        </span>
                        {!last && <span aria-hidden className="mt-1 w-px flex-1 bg-gradient-to-b from-sky-300/50 to-sky-300/10" />}
                      </span>
                      <span className={`block min-w-0 ${last ? "" : "pb-6"}`}>
                        <span className="flex items-center gap-2 text-lg font-semibold">
                          {s.title}
                          <span aria-hidden className="text-sky-300 transition-transform group-hover:translate-x-1">
                            →
                          </span>
                        </span>
                        <span className="mt-0.5 block text-sm text-blue-100/75">{s.note}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
