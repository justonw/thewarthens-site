import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Great_Vibes } from "next/font/google";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-gift-serif", display: "swap" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-gift-script", display: "swap" });

const title = "Ladies, you're invited: The Gift";
const description = "A Bible study brunch. Tap to see the details and RSVP.";

// A private link: search engines are told not to list it, and it is not in the sitemap.
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false, nocache: true },
  openGraph: { title, description, type: "website", url: "https://thewarthens.com/thegift" },
  twitter: { card: "summary_large_image", title, description },
};

export default function TheGiftLayout({ children }: { children: ReactNode }) {
  return <div className={`${serif.variable} ${script.variable} min-h-screen bg-[#fbf3e8] text-[#3b1416]`}>{children}</div>;
}
