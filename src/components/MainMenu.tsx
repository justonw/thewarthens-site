"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// The site menu. Two big tabs lead: Faith Journey and Tech Journey. Everything else (Careers, Resume Builder, Tech Jr.,
// 1:1 Coaching) lives in one "More" menu so the top bar stays simple. The pages themselves are unchanged, and every
// one of them is still linked from the footer and from inside the two main sections.
//
// On larger screens each tab is a raised white chip with a soft shadow, and the page you are on is a rich indigo chip.
// On phones the tabs are bold type with an underline for the current page (an underline adds no width, so everything
// still fits on a small phone).

type Item = { href: string; label: string; short: string; wideOnly?: boolean; cta?: boolean; firstOnPhone?: boolean; also?: string[] };

const items: Item[] = [
  // The logo already goes home, so this tab only shows where there is plenty of room.
  { href: "/", label: "Home", short: "Home", wideOnly: true },
  { href: "/faith", label: "Faith Journey", short: "Faith", firstOnPhone: true, also: ["/jesus", "/magnets", "/source-of-life"] },
  { href: "/tech", label: "Tech Journey", short: "Tech" },
];

const moreItems = [
  { href: "/careers", label: "Careers", note: "Find your goal and a path to it" },
  { href: "/resume", label: "Resume Builder", note: "A resume tailored to the job" },
  { href: "/tech/coaching", label: "1:1 Coaching", note: "Interviewing, networking, negotiation" },
  { href: "/techjr", label: "Tech Jr.", note: "Career and safety games for kids" },
];

const contact = { href: "/contact", label: "Contact" };

function matches(path: string, base: string) {
  return base === "/" ? path === "/" : path === base || path.startsWith(`${base}/`);
}

// The tab for the page you are on: the longest matching address wins, so /tech/coaching lights up More, not Tech.
function activeKey(path: string) {
  let best = "";
  let key = "";
  const candidates: { key: string; base: string }[] = [
    ...items.flatMap((it) => [it.href, ...(it.also ?? [])].map((base) => ({ key: it.href, base }))),
    ...moreItems.map((m) => ({ key: "more", base: m.href })),
    { key: contact.href, base: contact.href },
    // Tech-related tools that live under /tech or elsewhere but belong to the More menu.
    { key: "more", base: "/tech/resume" },
    { key: "more", base: "/tech/coaching" },
  ];
  for (const c of candidates) {
    if (matches(path, c.base) && c.base.length > best.length) {
      best = c.base;
      key = c.key;
    }
  }
  return key;
}

const base =
  "relative max-sm:after:absolute max-sm:after:-inset-y-2 max-sm:after:-inset-x-1 whitespace-nowrap text-[13px] font-extrabold tracking-tight transition-all duration-150 min-[380px]:text-sm sm:text-sm lg:text-[15px] xl:text-base";

function tabClass(on: boolean, firstOnPhone?: boolean) {
  return `${base} border-b-[3px] px-1.5 py-1.5 active:scale-95 min-[400px]:px-2 before:absolute before:-left-[3px] before:top-1/2 before:h-3.5 before:w-px before:-translate-y-1/2 before:bg-slate-300 ${
    firstOnPhone ? "before:hidden" : ""
  } sm:rounded-full sm:border-b-0 sm:px-3.5 sm:py-2 sm:before:hidden lg:px-4 xl:px-5 ${
    on
      ? "border-indigo-700 text-indigo-800 sm:bg-gradient-to-br sm:from-indigo-950 sm:via-indigo-800 sm:to-indigo-600 sm:text-white sm:shadow-lg sm:shadow-indigo-900/40"
      : "border-transparent text-slate-800 hover:text-indigo-800 sm:bg-white sm:shadow-[0_1px_2px_rgba(15,23,42,0.10),0_4px_10px_-3px_rgba(15,23,42,0.16)] sm:ring-1 sm:ring-slate-900/[0.07] sm:hover:-translate-y-0.5 sm:hover:shadow-[0_2px_4px_rgba(15,23,42,0.12),0_10px_18px_-6px_rgba(15,23,42,0.28)]"
  }`;
}

export default function MainMenu() {
  const path = usePathname() || "/";
  const current = activeKey(path);
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  // Close the menu after going to another page, when you press Escape, or when you tap anywhere outside it.
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const moreOn = current === "more";
  const contactOn = current === contact.href;

  return (
    <nav aria-label="Main" className="flex items-center gap-0.5 sm:gap-1.5 xl:gap-2.5">
      {items.map((it) => {
        const on = it.href === current;
        return (
          <Link key={it.href} href={it.href} aria-current={on ? "page" : undefined} className={`${tabClass(on, it.firstOnPhone)} ${it.wideOnly ? "hidden lg:inline-block" : ""}`}>
            <span className="xl:hidden">{it.short}</span>
            <span className="hidden xl:inline">{it.label}</span>
          </Link>
        );
      })}

      <div ref={wrap} className="relative">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="more-menu"
          onClick={() => setOpen((v) => !v)}
          className={`${tabClass(moreOn)} inline-flex items-center gap-1`}
        >
          More
          <svg aria-hidden viewBox="0 0 20 20" className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 8 5 5 5-5" />
          </svg>
        </button>
        {/* Always in the page (hidden until opened), so the links are there for search engines and screen readers. */}
        <div
          id="more-menu"
          hidden={!open}
          className="absolute right-0 top-full z-50 mt-3 w-[min(18rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-slate-900/10 bg-white p-2 shadow-2xl shadow-slate-900/20 sm:w-72"
        >
          <ul>
            {moreItems.map((m) => {
              const on = matches(path, m.href);
              return (
                <li key={m.href}>
                  <Link
                    href={m.href}
                    aria-current={on ? "page" : undefined}
                    className={`block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-indigo-50 ${on ? "bg-indigo-50" : ""}`}
                  >
                    <span className="block text-[15px] font-bold text-slate-900">{m.label}</span>
                    <span className="mt-0.5 block text-xs text-slate-600">{m.note}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <Link
        href={contact.href}
        aria-current={contactOn ? "page" : undefined}
        className={`${base} ml-0.5 rounded-full bg-purple-700 px-3 py-2 text-white shadow-lg shadow-purple-900/30 hover:-translate-y-0.5 hover:bg-purple-800 hover:shadow-xl active:translate-y-0 active:scale-95 min-[360px]:ml-1 min-[400px]:px-3.5 sm:px-4 xl:px-6 ${contactOn ? "ring-2 ring-purple-300" : ""}`}
      >
        {contact.label}
      </Link>
    </nav>
  );
}
