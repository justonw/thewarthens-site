// The Careers page is organized by what a person wants, not by who the provider is. Each goal that points to a field
// reuses the career paths the quiz and the resume "what's next" screen already use (lib/quiz.ts), so the programs, pay
// ranges, and partner links stay in one place and match everywhere on the site.
import type { PathId } from "@/lib/quiz";

export type CareerGoal = {
  id: string;
  // The card and section title, said the way a person would say it.
  title: string;
  // One line under the title on the card, and the intro of the section.
  summary: string;
  pathIds: PathId[];
};

export const careerGoals: CareerGoal[] = [
  {
    id: "switch-to-tech",
    title: "I want to switch into tech",
    summary: "Cybersecurity and IT, data, coding, or design. Start with the free path for the field, then decide whether a program is worth paying for.",
    pathIds: ["itsec", "data", "swe", "uxui"],
  },
  {
    id: "tech-sales",
    title: "I want to get into tech sales",
    summary: "Often the fastest way in for someone changing careers. Learn what the job really is before you spend anything.",
    pathIds: ["sales"],
  },
  {
    id: "skilled-trade",
    title: "I want a skilled trade",
    summary: "Electrician, HVAC, plumbing, and construction management. Hands-on work that is hard to automate.",
    pathIds: ["trades"],
  },
  {
    id: "business-career",
    title: "I want a steady business career",
    summary: "Accounting, operations, and supply chain. Good entry points if you are coming from retail, the military, or customer service.",
    pathIds: ["bizops", "supplychain"],
  },
  {
    id: "healthcare",
    title: "I want healthcare without a clinical degree",
    summary: "Medical billing and coding, health IT, and clinical operations. We do not have a partner here, so this points to a neutral source.",
    pathIds: ["healthcare"],
  },
];

// Notes that belong to one path's partner program (shown under its links).
export const programNotes: Partial<Record<PathId, string>> = {
  sales: "Higher Levels coupon code: JOURNEY",
};

export function formatEntryPay(low: number, high: number) {
  const k = (n: number) => `$${Math.round(n / 1000)}K`;
  return `${k(low)} to ${k(high)} a year`;
}
