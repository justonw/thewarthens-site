import { faithWritings, type FaithWriting } from "./faith-writings";
import type { NextStep } from "@/components/NextSteps";

// What each article offers at the end. A new article with no entry here still gets a next read and the church guide.
const NEXT_READ: Record<string, string> = {
  "is-tithing-biblical": "the-widows-mite-in-context",
  "the-widows-mite-in-context": "answering-common-tithing-arguments",
  "answering-common-tithing-arguments": "did-paul-wait-14-years-to-preach",
  "did-paul-wait-14-years-to-preach": "this-thing-is-spiritual",
  "this-thing-is-spiritual": "is-tithing-biblical",
};

const CHURCH_GUIDE = { href: "/faith/leaving-your-church", note: "Signs to weigh, with Scripture and sources." };

const SITUATION: Record<string, Omit<NextStep, "track">> = {
  "is-tithing-biblical": { ...CHURCH_GUIDE, label: "Giving at my church feels like pressure" },
  "the-widows-mite-in-context": { ...CHURCH_GUIDE, label: "Church has felt heavy or controlling" },
  "answering-common-tithing-arguments": { ...CHURCH_GUIDE, label: "I'm weighing whether to stay at my church" },
  "did-paul-wait-14-years-to-preach": { ...CHURCH_GUIDE, label: "Someone's authority is holding me back" },
  "this-thing-is-spiritual": { href: "/source-of-life", label: "I want to know Jesus for myself", note: "A guided walk through Scripture." },
};

export function articleSteps(writing: FaithWriting): { next: NextStep; situation: NextStep } {
  const read =
    faithWritings.find((w) => w.slug === NEXT_READ[writing.slug]) ?? faithWritings.find((w) => w.slug !== writing.slug)!;
  const situation = SITUATION[writing.slug] ?? { ...CHURCH_GUIDE, label: "Church has felt heavy or controlling" };
  return {
    next: { href: `/faith/${read.category}/${read.slug}`, label: "Keep studying", note: read.title, track: "next-read" },
    situation: { ...situation, track: "next-situation" },
  };
}
