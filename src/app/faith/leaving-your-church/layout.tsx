import type { ReactNode } from "react";
import { Newsreader } from "next/font/google";

// The same warm paper and reading serif as the ministry page and Source of Life, so the sol-* colors work here.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-sol-serif",
  display: "swap",
});

export default function LeavingChurchLayout({ children }: { children: ReactNode }) {
  return <div className={`${newsreader.variable} sol-light min-h-screen bg-sol-paper text-sol-ink`}>{children}</div>;
}
