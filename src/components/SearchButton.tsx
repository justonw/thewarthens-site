"use client";

import { useSyncExternalStore } from "react";

export const OPEN_SEARCH_EVENT = "warthens:search";

const never = () => () => {};
const shortcut = () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K");

// The search button in the header. The search window itself lives in SiteGuide.
export default function SearchButton() {
  const keys = useSyncExternalStore(never, shortcut, () => "");
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT))}
      aria-label="Search the site"
      aria-haspopup="dialog"
      className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full text-slate-700 transition-colors hover:bg-slate-900/5 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 xl:w-auto xl:justify-start xl:border xl:border-slate-900/10 xl:bg-white xl:pl-3 xl:pr-2"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <span className="hidden text-sm font-medium text-slate-500 group-hover:text-slate-800 xl:inline">Search</span>
      <kbd className="hidden min-w-8 rounded-md border border-slate-900/10 bg-slate-50 px-1.5 py-0.5 font-sans text-[11px] font-medium text-slate-500 xl:inline-block">
        {keys}
      </kbd>
    </button>
  );
}
