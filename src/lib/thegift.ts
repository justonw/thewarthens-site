// "The Gift", a ladies' Bible study brunch (/thegift). A private link: not in the sitemap, not linked from the site,
// and search engines are told not to list it. Plain data and pure functions, so it can be tested without a server.
//
// This code is public, so two things are deliberately NOT written here. They are set in the host's settings:
//   GIFT_ADDRESS   the street address, given only to someone who answers yes or maybe
//   GIFT_RSVP_TO   where each RSVP is sent
import { cleanName } from "@/lib/birthday";

export const EVENT = {
  theme: "The Gift",
  title: "The Gift: Ladies' Bible Study Brunch",
  dateLabel: "Saturday, December 12",
  timeLabel: "2:00 PM",
  town: "McDonough, Georgia",
  // 2:00 PM Eastern on Dec 12, 2026 (Eastern Standard Time, UTC-5). RSVPs stay open until the brunch begins.
  startUtc: "2026-12-12T19:00:00Z",
} as const;

export type RsvpStatus = "yes" | "maybe" | "no";

export type Rsvp = {
  email: string;
  status: RsvpStatus;
  /** Everyone coming, the person who answered first. */
  names: string[];
  createdAt: string;
  updatedAt: string;
};

export const MAX_NAMES = 6;
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

export type Parsed = { ok: true; email: string; status: RsvpStatus; names: string[] } | { ok: false; error: string };

export function parseRsvp(body: unknown): Parsed {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const status = b.status === "yes" || b.status === "maybe" || b.status === "no" ? b.status : null;
  const names = (Array.isArray(b.names) ? b.names : []).map(cleanName).filter(Boolean).slice(0, MAX_NAMES);
  if (names.length === 0) return { ok: false, error: "Please type your name." };
  if (!status) return { ok: false, error: "Please choose Yes, Maybe, or No." };
  const email = typeof b.email === "string" ? b.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 200) return { ok: false, error: "Please enter a valid email address, so we can send your confirmation." };
  const unique = names.filter((n, i) => names.findIndex((m) => m.toLowerCase() === n.toLowerCase()) === i);
  return { ok: true, email, status, names: status === "no" ? unique.slice(0, 1) : unique };
}

export const isClosed = (now = new Date()) => now.getTime() >= new Date(EVENT.startUtc).getTime();

// The whole list, so the newest alert is always a complete guest list even if an earlier email was missed.
export function guestList(all: Rsvp[]): { yes: string[]; maybe: string[]; no: string[] } {
  const out = { yes: [] as string[], maybe: [] as string[], no: [] as string[] };
  for (const r of [...all].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) out[r.status].push(...r.names);
  return out;
}
