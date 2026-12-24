"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { searchGuide, searchIndex, type SearchEntry } from "@/lib/site-guide";
import { OPEN_SEARCH_EVENT } from "@/components/SearchButton";

// Site search. It opens from the header button or with Command/Ctrl K. Pages that match show as you type.
// Pressing Enter asks an AI (see /api/guide) to read the question and pick from the site's real pages,
// with a short answer. If the AI is off or does not answer, the built-in keyword search is used.
// Questions go to the AI service to get an answer and are not saved on this site. The header and this
// window are both left off kiosk pages such as the kids' game (see SiteChrome).

type Answer = { question: string; reply: string | null; pages: SearchEntry[] };

const TRY_ASKING = [
  "How do I get into cybersecurity?",
  "Is tithing required for Christians?",
  "Help me tailor my resume to a job",
  "Is there something for my kids?",
];

const POPULAR = ["/resume", "/tech/career-quiz", "/faith#writings", "/careers", "/tech/coaching"].flatMap(
  (href) => searchIndex.find((e) => e.href === href) ?? []
);

type Row =
  | { kind: "ask"; id: string; question: string; label: string }
  | { kind: "page"; id: string; entry: SearchEntry };

const sectionLabel = "px-3 pb-1.5 pt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground-muted";

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-aria-selected:opacity-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function Spark({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M11 2c.6 5.4 3.6 8.4 9 9-5.4.6-8.4 3.6-9 9-.6-5.4-3.6-8.4-9-9 5.4-.6 8.4-3.6 9-9Z" />
    </svg>
  );
}

export default function SiteGuide() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [asking, setAsking] = useState(false);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [active, setActive] = useState(0);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const request = useRef<AbortController | null>(null);

  const reset = useCallback(() => {
    request.current?.abort();
    request.current = null;
    setQuery("");
    setAnswer(null);
    setAsking(false);
    setActive(0);
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const show = () => setOpen(true);
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener(OPEN_SEARCH_EVENT, show);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_SEARCH_EVENT, show);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    if (!dialog.open) dialog.showModal();
    inputRef.current?.focus();
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = before;
    };
  }, [open]);

  // Going to another page always closes the window.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const ask = async (question: string) => {
    const text = question.trim();
    if (!text) return;
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setQuery(text);
    setAnswer(null);
    setAsking(true);
    setActive(0);

    let result: Answer | null = null;
    const timeout = window.setTimeout(() => controller.abort("timeout"), 10_000);
    try {
      const res = await fetch("/api/guide", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: text }),
        signal: controller.signal,
      });
      if (res.ok) {
        const data = (await res.json()) as { reply?: unknown; pages?: unknown };
        if (typeof data.reply === "string") {
          const hrefs = Array.isArray(data.pages) ? data.pages : [];
          result = { question: text, reply: data.reply, pages: hrefs.flatMap((h) => searchIndex.find((e) => e.href === h) ?? []) };
        }
      }
    } catch {
      // Fall through to the built-in search.
    }
    window.clearTimeout(timeout);
    if (request.current !== controller) return; // The visitor typed something else or closed the window.
    setAnswer(result ?? { question: text, reply: null, pages: searchGuide(text) });
    setAsking(false);
  };

  const typed = query.trim();
  let rows: Row[] = [];
  if (answer) {
    rows = answer.pages.map((entry, i) => ({ kind: "page", id: `search-row-${i}`, entry }));
  } else if (!asking && typed) {
    rows = [
      { kind: "ask", id: "search-row-0", question: typed, label: typed },
      ...searchGuide(typed).map((entry, i): Row => ({ kind: "page", id: `search-row-${i + 1}`, entry })),
    ];
  } else if (!asking) {
    rows = [
      ...TRY_ASKING.map((q, i): Row => ({ kind: "ask", id: `search-row-${i}`, question: q, label: q })),
      ...POPULAR.map((entry, i): Row => ({ kind: "page", id: `search-row-${i + TRY_ASKING.length}`, entry })),
    ];
  }
  const current = Math.min(active, Math.max(rows.length - 1, 0));

  const go = (href: string) => {
    close();
    router.push(href);
  };

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (rows.length === 0) return;
      const next = (current + (e.key === "ArrowDown" ? 1 : rows.length - 1)) % rows.length;
      setActive(next);
      document.getElementById(rows[next].id)?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      const row = rows[current];
      if (!row) return;
      if (row.kind === "ask") void ask(row.question);
      else go(row.entry.href);
    }
  };

  const rowClass =
    "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors aria-selected:bg-indigo-600/[0.08]";

  const renderRow = (row: Row, index: number) => {
    const selected = index === current;
    const hover = () => setActive(index);
    if (row.kind === "ask") {
      return (
        <button key={row.id} id={row.id} type="button" role="option" aria-selected={selected} tabIndex={-1} onMouseMove={hover} onClick={() => void ask(row.question)} className={rowClass}>
          <Spark className="h-4 w-4 shrink-0 text-indigo-600" />
          <span className="min-w-0 flex-1 truncate text-[15px] text-foreground">
            {typed ? <><span className="font-semibold">Ask AI</span><span className="text-foreground-muted">: {row.label}</span></> : row.label}
          </span>
          <Arrow />
        </button>
      );
    }
    return (
      <Link
        key={row.id}
        id={row.id}
        href={row.entry.href}
        role="option"
        aria-selected={selected}
        tabIndex={-1}
        onMouseMove={hover}
        onClick={(e) => {
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey) close();
        }}
        className={rowClass}
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold leading-snug text-foreground">{row.entry.title}</span>
          <span className="block text-[13px] leading-snug text-foreground-muted">{row.entry.blurb}</span>
        </span>
        <Arrow />
      </Link>
    );
  };

  const asks = rows.filter((r) => r.kind === "ask").length;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search the site"
      onClose={() => {
        setOpen(false);
        reset();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
      className="search-pop mx-auto mb-auto mt-[10vh] w-[min(40rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-2xl border border-border-subtle bg-background p-0 text-foreground shadow-[0_32px_80px_-20px_rgba(15,23,42,0.45)] backdrop:bg-slate-950/45 backdrop:backdrop-blur-sm print:hidden max-sm:m-0 max-sm:h-dvh max-sm:max-h-none max-sm:w-screen max-sm:rounded-none max-sm:border-0"
    >
      {open && (
        <div className="flex max-h-[min(36rem,76vh)] flex-col max-sm:h-full max-sm:max-h-none">
          <div className="flex items-center gap-3 border-b border-border-subtle px-4 sm:px-5">
            <Spark className="h-5 w-5 shrink-0 text-indigo-600" />
            <label htmlFor="site-search" className="sr-only">
              Search or ask a question
            </label>
            <input
              ref={inputRef}
              id="site-search"
              type="text"
              role="combobox"
              aria-expanded={rows.length > 0}
              aria-controls="site-search-list"
              aria-activedescendant={rows[current]?.id}
              value={query}
              onChange={(e) => {
                request.current?.abort();
                request.current = null;
                setQuery(e.target.value);
                setAnswer(null);
                setAsking(false);
                setActive(0);
              }}
              onKeyDown={onInputKey}
              placeholder="Search or ask a question"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
              maxLength={200}
              className="h-16 min-w-0 flex-1 bg-transparent text-lg text-foreground outline-none placeholder:text-foreground-muted"
            />
            <button
              type="button"
              onClick={close}
              className="shrink-0 rounded-md border border-border-subtle px-2 py-1 text-xs font-medium text-foreground-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-indigo-600 max-sm:border-0 max-sm:text-sm"
            >
              <span className="max-sm:hidden">Esc</span>
              <span className="sm:hidden">Close</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-2 pb-3">
            {asking && (
              <div role="status" className="px-3 py-5">
                <p className="text-sm font-medium text-foreground-muted">Reading your question…</p>
                <div aria-hidden className="mt-3 space-y-2.5">
                  <div className="search-shimmer h-3 w-11/12 rounded-full" />
                  <div className="search-shimmer h-3 w-8/12 rounded-full" />
                </div>
              </div>
            )}

            {answer && (
              <div aria-live="polite" className="px-3 pt-4">
                {answer.reply ? (
                  <p className="text-[15px] leading-relaxed text-foreground">{answer.reply}</p>
                ) : answer.pages.length > 0 ? (
                  <p className="text-sm text-foreground-muted">Here are the pages that match.</p>
                ) : null}
                {answer.pages.length === 0 && (
                  <p className="mt-2 text-sm text-foreground-muted">
                    No matching page. Try other words, or email{" "}
                    <a href="mailto:info@thewarthens.com" className="font-semibold text-foreground underline underline-offset-2">
                      info@thewarthens.com
                    </a>
                    .
                  </p>
                )}
              </div>
            )}

            <div id="site-search-list" role="listbox" aria-label="Results">
              {!typed && !answer && !asking ? (
                <>
                  <p className={sectionLabel}>Try asking</p>
                  {rows.slice(0, asks).map(renderRow)}
                  <p className={sectionLabel}>Popular</p>
                  {rows.slice(asks).map((r, i) => renderRow(r, i + asks))}
                </>
              ) : (
                <>
                  {answer && rows.length > 0 && <p className={sectionLabel}>Pages</p>}
                  {!answer && <div className="pt-2" />}
                  {rows.map(renderRow)}
                </>
              )}
            </div>
          </div>

          <p className="border-t border-border-subtle px-4 text-sm sm:px-5">
            <Link href="/contact?topic=request#message" data-track="request-topic" onClick={close} className="inline-flex min-h-11 items-center font-semibold text-indigo-700 underline underline-offset-4">
              Not seeing what you need? Ask us for it
            </Link>
          </p>

          <p className="border-t border-border-subtle bg-background-elevated/60 px-4 py-2.5 text-xs leading-snug text-foreground-muted sm:px-5">
            AI answers point you to pages on this site. Please don&apos;t include personal details.
          </p>
        </div>
      )}
    </dialog>
  );
}
