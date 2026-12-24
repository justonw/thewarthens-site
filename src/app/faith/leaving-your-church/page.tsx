import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ConnectCard from "@/components/ConnectCard";
import Reveal from "@/components/Reveal";
import SectionNav from "@/components/source/SectionNav";
import StayInTouch from "@/components/StayInTouch";
import YouTubeFacade from "@/components/YouTubeFacade";
import Icon, { type IconName } from "@/components/leaving/Icon";
import { NASB_NOTICE } from "@/lib/atiya-ministry";
import {
  LC_MODIFIED,
  LC_PATH,
  LC_PUBLISHED,
  LC_THUMB,
  LC_THUMB_ALT,
  LC_TITLE,
  LC_VIDEO_DURATION,
  LC_VIDEO_ID,
  LC_VIDEO_SECONDS,
  LC_VIDEO_TITLE,
  LC_VIDEO_UPLOADED,
  NKJV_NOTICE,
  WEB_NOTICE,
  apostleScripture,
  chapters,
  clock,
  faqs,
  givingScripture,
  lcDek,
  lcSeoDescription,
  lcSeoTitle,
  leaveWell,
  markerScripture,
  markers,
  related,
  signs,
  sourceNumber,
  sources,
  testScripture,
  threeQuestions,
  videoIntro,
  type Accent,
  type Block,
  type Passage,
} from "@/lib/leaving-church";

const site = "https://thewarthens.com";
const FAITH_YOUTUBE_URL = "https://www.youtube.com/channel/UCJj_ar9Gs8YvcYK6jSh9a6g";

export const metadata: Metadata = {
  title: { absolute: lcSeoTitle },
  description: lcSeoDescription,
  alternates: { canonical: LC_PATH },
  authors: [{ name: "Juston Warthen" }, { name: "Atiya Warthen" }],
  openGraph: {
    title: lcSeoTitle,
    description: lcSeoDescription,
    url: LC_PATH,
    siteName: "The Warthens",
    locale: "en_US",
    type: "article",
    publishedTime: LC_PUBLISHED,
    modifiedTime: LC_MODIFIED,
    authors: ["Juston Warthen", "Atiya Warthen"],
    section: "Faith Journey",
    images: [{ url: LC_THUMB, width: 1280, height: 720, alt: LC_THUMB_ALT }],
  },
  twitter: { card: "summary_large_image", title: lcSeoTitle, description: lcSeoDescription, images: [LC_THUMB] },
};

/* ------------------------------------------------------------------ look and feel */

// Full class names are written out so Tailwind can see them.
const accents: Record<Accent, { text: string; solid: string; soft: string; border: string; lead: string; bar: string; band: string }> = {
  violet: { text: "text-sol-violet", solid: "bg-sol-violet", soft: "bg-sol-violet/[0.07]", border: "border-sol-violet/25", lead: "border-sol-violet", bar: "bg-sol-violet", band: "from-sol-violet/[0.09]" },
  sky: { text: "text-sol-sky", solid: "bg-sol-sky", soft: "bg-sol-sky/[0.08]", border: "border-sol-sky/25", lead: "border-sol-sky", bar: "bg-sol-sky", band: "from-sol-sky/[0.10]" },
  rose: { text: "text-sol-rose", solid: "bg-sol-rose", soft: "bg-sol-rose/[0.07]", border: "border-sol-rose/25", lead: "border-sol-rose", bar: "bg-sol-rose", band: "from-sol-rose/[0.08]" },
};

const eyebrow = "text-xs font-semibold uppercase tracking-[0.22em]";
const h2 = "text-balance font-sol text-3xl font-semibold leading-tight tracking-tight text-sol-ink sm:text-5xl sm:leading-[1.08]";
const body = "text-lg leading-relaxed text-sol-ink/85 sm:text-xl sm:leading-relaxed";
const linkCls = "font-semibold text-sol-violet underline decoration-sol-violet/30 underline-offset-4 transition-colors hover:decoration-sol-violet";

const heroBackground = {
  backgroundImage:
    "radial-gradient(55% 70% at 88% 12%, rgba(124,92,255,0.42), transparent 62%), radial-gradient(45% 55% at 6% 100%, rgba(244,196,90,0.20), transparent 62%), radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(180deg, #0b0d22 0%, #15163f 100%)",
  backgroundSize: "auto, auto, 24px 24px, auto",
} as const;

const nightBackground = {
  backgroundImage:
    "radial-gradient(50% 45% at 100% 0%, rgba(124,92,255,0.28), transparent 65%), radial-gradient(40% 40% at 0% 100%, rgba(244,196,90,0.12), transparent 65%), linear-gradient(180deg, #0b0d22 0%, #12143a 100%)",
} as const;

const navItems = [
  { id: "watch", label: "Watch" },
  { id: "short-answer", label: "Stay or go?" },
  { id: "sign-1", label: "The 3 signs" },
  { id: "controlling", label: "Controlling church?" },
  { id: "nar", label: "NAR" },
  { id: "word-of-faith", label: "Word of Faith" },
  { id: "leave-well", label: "Leaving well" },
  { id: "faq", label: "Questions" },
  { id: "sources", label: "Sources" },
];

const stayItems = [
  "One sermon or one event bothered you.",
  "Leaders welcome questions and can say they were wrong.",
  "You can disagree and still belong.",
  "Most of the struggle is about your own season of life.",
  "A group of elders has real say over decisions.",
];

const warningItems = [
  "Questions are treated as rebellion.",
  "Scripture is used again and again to push money or obedience.",
  "Leaders answer to no one.",
  "People who leave are shunned or talked about.",
  "Your health, your marriage or your children are suffering.",
];

const markerIcons: IconName[] = ["question", "book", "scale", "exit", "lock", "coin", "eye", "heart", "flag"];

const takeaways: { icon: IconName; accent: Accent; title: string; text: string }[] = [
  { icon: "compass", accent: "violet", title: "Look for a pattern", text: "One thing that bothers you is not a reason to leave. A pattern you cannot raise or talk about is worth taking seriously." },
  { icon: "book", accent: "sky", title: "Test everything", text: "Check every claim against Scripture for yourself, the way the Bereans did. A good leader will welcome that." },
  { icon: "heart", accent: "rose", title: "Decide with care", text: "Take time with God, talk with people you trust, and think about your health, your marriage and your children." },
];

const relatedIcons: Record<string, IconName> = {
  "/faith/topical-study/is-tithing-biblical": "coin",
  "/faith/topical-study/answering-common-tithing-arguments": "scale",
  "/faith/topical-study/the-widows-mite-in-context": "heart",
  "/faith/15-years-in-ministry": "users",
  "/faith/after-leaving-ministry": "heart",
  "/faith/women-who-seek": "users",
  "/source-of-life": "book",
  "/jesus": "sun",
};

const apostolicQuestions = [
  "Who is this leader accountable to, and can that group overrule them?",
  "Can a member disagree with a leader's 'word' without being treated as rebellious?",
  "Is a 'word from God' about your life ever used to require obedience, money or silence?",
  "Does anything said from the stage add to or replace Scripture?",
  "What does the church teach about politics and government, and can you disagree?",
];

/* ------------------------------------------------------------------ small pieces */

function Bullet({ children, accent = "violet" }: { children: React.ReactNode; accent?: Accent }) {
  return (
    <li className="flex gap-3 text-base leading-relaxed text-sol-ink/90 sm:text-[1.05rem]">
      <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${accents[accent].soft} ${accents[accent].text}`}>
        <Icon name="check" className="h-3.5 w-3.5" />
      </span>
      <span>{children}</span>
    </li>
  );
}

function PassageCard({ passages, why, accent = "violet" }: { passages: Passage[]; why?: string; accent?: Accent }) {
  const a = accents[accent];
  return (
    <aside aria-label="Scripture" className="overflow-hidden rounded-3xl border border-sol-line bg-sol-card shadow-xl shadow-sol-ink/[0.07]">
      <div className={`flex items-center gap-2 border-b border-sol-line bg-sol-paper/70 px-5 py-2.5 ${eyebrow} ${a.text}`}>
        <Icon name="book" className="h-4 w-4" /> Scripture
      </div>
      <div className="space-y-7 p-5 sm:p-8">
        {passages.map((p) => (
          <figure key={`${p.ref}-${p.version}`} className="relative pl-5 sm:pl-6">
            <span aria-hidden className={`absolute bottom-1 left-0 top-1 w-1 rounded-full ${a.bar}`} />
            <blockquote className="whitespace-pre-line font-sol text-xl italic leading-relaxed text-sol-ink sm:text-[1.6rem] sm:leading-[1.5]">{p.text}</blockquote>
            <figcaption className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-sol-ink">
              <span>{p.ref}</span>
              <span className={`rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider ${a.soft} ${a.text}`}>{p.version}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {why ? (
        <div className={`flex gap-3 border-t border-sol-line px-5 py-4 sm:px-8 sm:py-5 ${a.soft}`}>
          <Icon name="sun" className={`mt-0.5 h-5 w-5 shrink-0 ${a.text}`} />
          <p className="text-base leading-relaxed text-sol-ink sm:text-[1.05rem]">{why}</p>
        </div>
      ) : null}
    </aside>
  );
}

function BlockView({ b, accent }: { b: Block; accent: Accent }) {
  const a = accents[accent];
  if (b.kind === "p") {
    return b.lead ? (
      <p className={`rounded-r-2xl border-l-4 py-1 pl-5 font-sol text-2xl leading-snug text-sol-ink sm:text-[1.9rem] sm:leading-snug ${a.lead}`}>{b.text}</p>
    ) : (
      <p className={body}>{b.text}</p>
    );
  }
  if (b.kind === "scripture") return <PassageCard passages={b.passages} why={b.why} accent={accent} />;
  return (
    <div className={`rounded-3xl border p-5 sm:p-7 ${a.border} ${a.soft}`}>
      <p className="flex items-center gap-2.5 font-sol text-xl font-semibold text-sol-ink sm:text-2xl">
        <span className={`grid h-8 w-8 place-items-center rounded-full ${a.solid} text-white`}>
          <Icon name="check" className="h-4 w-4" />
        </span>
        {b.title}
      </p>
      <ul className="mt-4 space-y-3">
        {b.items.map((item) => (
          <Bullet key={item} accent={accent}>
            {item}
          </Bullet>
        ))}
      </ul>
    </div>
  );
}

function ReadMore({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full border border-sol-line bg-sol-card px-3.5 py-1.5 text-sm font-semibold text-sol-ink transition-colors hover:border-sol-violet/50 hover:text-sol-violet"
    >
      {children} <Icon name="arrow" className="h-3.5 w-3.5" />
    </a>
  );
}

/** Small numbered links to the sources list at the bottom of the page. `dark` is for text on the dark navy bands. */
function Cites({ ids, dark = false }: { ids: string[]; dark?: boolean }) {
  return (
    <sup className="ml-1 whitespace-nowrap text-[0.72em] font-semibold">
      {ids.map((id, i) => (
        <span key={id}>
          {i > 0 ? <span aria-hidden>, </span> : null}
          <a
            href={`#src-${id}`}
            aria-label={`Source ${sourceNumber(id)}`}
            className={`underline decoration-dotted underline-offset-2 ${dark ? "text-sol-spark hover:text-white" : "text-sol-violet hover:text-sol-ink"}`}
          >
            {sourceNumber(id)}
          </a>
        </span>
      ))}
    </sup>
  );
}

function InfoCard({ icon, accent, title, children }: { icon: IconName; accent: Accent; title: string; children: React.ReactNode }) {
  const a = accents[accent];
  return (
    <div className={`flex h-full flex-col rounded-3xl border bg-sol-card p-6 shadow-lg shadow-sol-ink/[0.05] ${a.border}`}>
      <span className={`grid h-11 w-11 place-items-center rounded-2xl ${a.soft} ${a.text}`}>
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <p className="mt-4 font-sol text-2xl font-semibold text-sol-ink">{title}</p>
      <div className="mt-3 flex-1 space-y-3 text-base leading-relaxed text-sol-ink/85">{children}</div>
    </div>
  );
}

function BulletList({ items, accent }: { items: string[]; accent: Accent }) {
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <Bullet key={i} accent={accent}>
          {i}
        </Bullet>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ the page */

export default function LeavingYourChurchPage() {
  const url = `${site}${LC_PATH}`;
  const thumbUrl = `${site}${LC_THUMB}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "The Warthens", item: site },
          { "@type": "ListItem", position: 2, name: "Faith Journey", item: `${site}/faith` },
          { "@type": "ListItem", position: 3, name: LC_TITLE, item: url },
        ],
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline: lcSeoTitle,
        description: lcSeoDescription,
        image: [thumbUrl],
        datePublished: LC_PUBLISHED,
        dateModified: LC_MODIFIED,
        inLanguage: "en-US",
        isAccessibleForFree: true,
        articleSection: "Faith Journey",
        citation: sources.filter((x) => x.href).map((x) => ({ "@type": "CreativeWork", name: x.label, url: x.href })),
        author: [{ "@id": `${site}/about#juston` }, { "@id": `${site}/about#atiya` }],
        publisher: { "@id": `${site}/#organization` },
        isPartOf: { "@id": `${site}/#website` },
      },
      {
        "@type": "VideoObject",
        "@id": `${url}#video`,
        name: LC_VIDEO_TITLE,
        description: videoIntro,
        thumbnailUrl: [thumbUrl, `https://i.ytimg.com/vi/${LC_VIDEO_ID}/maxresdefault.jpg`],
        uploadDate: LC_VIDEO_UPLOADED,
        duration: LC_VIDEO_DURATION,
        contentUrl: `https://www.youtube.com/watch?v=${LC_VIDEO_ID}`,
        embedUrl: `https://www.youtube.com/embed/${LC_VIDEO_ID}`,
        inLanguage: "en",
        author: { "@id": `${site}/about#juston` },
        publisher: { "@id": `${site}/#organization` },
        hasPart: chapters.map((c, i) => ({
          "@type": "Clip",
          name: c.label,
          startOffset: c.t,
          // Google wants an end for each chapter: the next chapter's start, or the end of the video for the last one.
          endOffset: chapters[i + 1]?.t ?? LC_VIDEO_SECONDS,
          url: `https://www.youtube.com/watch?v=${LC_VIDEO_ID}&t=${c.t}s`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <article className="relative overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ------------------------------------------------ hero */}
      <header className="sol-night relative isolate overflow-hidden bg-sol-paper text-sol-ink" style={heroBackground}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-14 pt-12 sm:pt-16 lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:pb-20 lg:pt-20">
          <div className="text-center lg:text-left">
            <p className={`inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 ${eyebrow} text-sol-spark`}>
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-sol-spark" />
              <Link href="/faith" className="hover:underline">Faith Journey</Link> · Resource guide
            </p>
            <h1 className="text-balance mt-6 font-sol text-5xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Should You Leave{" "}
              <span className="bg-gradient-to-r from-sol-spark via-[#ffe6a6] to-sol-spark bg-clip-text text-transparent">Your Church?</span>
            </h1>
            <p className="text-balance mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl lg:mx-0">{lcDek}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href="#short-answer"
                className="inline-flex items-center gap-2 rounded-full bg-sol-spark px-6 py-3 text-base font-semibold text-[#0b0d22] shadow-lg shadow-black/30 transition-transform hover:-translate-y-0.5"
              >
                Start with the 3 questions <Icon name="arrow" className="h-4 w-4" />
              </a>
              <a
                href="#sign-1"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
              >
                Read the 3 signs
              </a>
            </div>
            <p className="mt-6 text-sm text-white/60">
              By Juston and Atiya Warthen · <time dateTime={LC_PUBLISHED}>December 16, 2026</time>
            </p>
          </div>

          <div id="watch" className="relative scroll-mt-32">
            <div aria-hidden className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-sol-violet/45 via-transparent to-sol-spark/30 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-black shadow-2xl shadow-black/50 ring-1 ring-white/10">
              <div className="aspect-video w-full">
                <YouTubeFacade videoId={LC_VIDEO_ID} title={LC_VIDEO_TITLE} poster={LC_THUMB} alt={LC_THUMB_ALT} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <SectionNav items={navItems} />

      {/* ------------------------------------------------ the short version */}
      <section className="px-6 pb-6 pt-14 sm:pt-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <p className={`${eyebrow} text-center text-sol-violet`}>The short version</p>
            <h2 className={`${h2} mt-3 text-center`}>Three things to hold onto</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {takeaways.map((t, i) => (
              <Reveal key={t.title} delay={i * 70}>
                <div className={`h-full rounded-3xl border bg-sol-card p-7 shadow-lg shadow-sol-ink/[0.05] ${accents[t.accent].border}`}>
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${accents[t.accent].solid} text-white shadow-md`}>
                    <Icon name={t.icon} className="h-6 w-6" />
                  </span>
                  <p className="mt-5 font-sol text-2xl font-semibold text-sol-ink">{t.title}</p>
                  <p className="mt-2 text-base leading-relaxed text-sol-ink/80">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ chapters and who we are */}
      <section id="video" className="scroll-mt-32 px-6 py-14 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <div className="h-full rounded-3xl border border-sol-line bg-sol-card p-6 shadow-lg shadow-sol-ink/[0.05] sm:p-8">
              <p className={`${eyebrow} text-sol-violet`}>In the video</p>
              <p className="mt-2 text-base leading-relaxed text-sol-ink/80">{videoIntro}</p>
              <ol className="relative mt-6 space-y-1">
                {chapters.map((c) => (
                  <li key={c.t}>
                    <a
                      href={`https://www.youtube.com/watch?v=${LC_VIDEO_ID}&t=${c.t}s`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-2xl px-3 py-2.5 transition-colors hover:bg-sol-violet/[0.06]"
                    >
                      <span className="w-14 shrink-0 rounded-full bg-sol-violet/10 py-1 text-center text-sm font-semibold tabular-nums text-sol-violet">{clock(c.t)}</span>
                      <span className="flex-1 text-base font-medium text-sol-ink">{c.label}</span>
                      <Icon name="arrow" className="h-4 w-4 shrink-0 text-sol-muted opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="h-full rounded-3xl border border-sol-gold/30 bg-gradient-to-br from-sol-spark/[0.14] to-sol-card p-6 shadow-lg shadow-sol-ink/[0.05] sm:p-8">
              <p className={`${eyebrow} text-sol-gold`}>Who this is from</p>
              <div className="mt-4 flex -space-x-3">
                <span className="relative h-16 w-16 overflow-hidden rounded-full border-4 border-sol-card bg-sol-paper shadow-md">
                  <Image src="/team/juston.jpg" alt="Juston Warthen" fill sizes="64px" className="object-cover object-top" />
                </span>
                <span className="relative h-16 w-16 overflow-hidden rounded-full border-4 border-sol-card bg-sol-paper shadow-md">
                  <Image src="/team/atiya.png" alt="Atiya Warthen" fill sizes="64px" className="object-cover object-top" />
                </span>
              </div>
              <p className="mt-4 font-sol text-2xl font-semibold text-sol-ink">Juston and Atiya Warthen</p>
              <p className="mt-3 text-base leading-relaxed text-sol-ink/85">
                Juston was a pastor in a ministry for about 15 years. He and Atiya left with their children. We are not naming the church or the people. This is about the teaching, not a person, and we want to be fair to the people who are still there.
              </p>
              <Link href="/about" className={`${linkCls} mt-4 inline-block text-sm`}>More about us</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ stay or go */}
      <section id="short-answer" className="scroll-mt-32 bg-gradient-to-b from-sol-violet/[0.05] to-transparent px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <p className={`${eyebrow} text-center text-sol-violet`}>Should you stay or go?</p>
            <h2 className={`${h2} mt-3 text-center`}>When should you leave your church?</h2>
            <p className={`${body} mx-auto mt-5 max-w-3xl text-center`}>
              We are not here to tell you what to do. Here is how we would think about it. A single thing that bothers you is not a reason to leave. A pattern that you cannot raise or talk about is.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full overflow-hidden rounded-3xl border border-sol-sky/25 bg-sol-card shadow-xl shadow-sol-ink/[0.06]">
                <div className="flex items-center gap-3 bg-sol-sky px-6 py-4 text-white">
                  <Icon name="compass" className="h-6 w-6" />
                  <p className="font-sol text-2xl font-semibold">Often worth working through</p>
                </div>
                <ul className="space-y-3.5 p-6 sm:p-7">
                  {stayItems.map((i) => (
                    <Bullet key={i} accent="sky">{i}</Bullet>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="h-full overflow-hidden rounded-3xl border border-sol-rose/25 bg-sol-card shadow-xl shadow-sol-ink/[0.06]">
                <div className="flex items-center gap-3 bg-sol-rose px-6 py-4 text-white">
                  <Icon name="alert" className="h-6 w-6" />
                  <p className="font-sol text-2xl font-semibold">Serious signs to take seriously</p>
                </div>
                <ul className="space-y-3.5 p-6 sm:p-7">
                  {warningItems.map((i) => (
                    <Bullet key={i} accent="rose">{i}</Bullet>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="relative mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#241057] via-[#3a1a85] to-[#4c1d95] p-7 text-white shadow-2xl shadow-sol-violet/25 sm:p-10">
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sol-spark/20 blur-3xl" />
              <p className={`${eyebrow} relative text-[#f4c45a]`}>If you are in the valley of decision</p>
              <p className="relative mt-3 max-w-2xl font-sol text-2xl leading-snug sm:text-3xl sm:leading-snug">
                Take a step back and take time with God. Be still, be in prayer, and speak with different people you trust. Then ask yourself:
              </p>
              <ol className="relative mt-7 space-y-5">
                {threeQuestions.map((q, i) => (
                  <li key={q} className="flex gap-4">
                    <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f4c45a] font-sol text-xl font-semibold text-[#241057]">{i + 1}</span>
                    <span className="pt-1.5 text-lg leading-snug text-white/95 sm:text-xl sm:leading-snug">{q}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ the three signs */}
      {signs.map((s) => {
        const a = accents[s.accent];
        return (
          <section key={s.id} id={s.id} className={`scroll-mt-32 bg-gradient-to-b ${a.band} to-transparent px-6 py-16 sm:py-24`}>
            <div className="mx-auto max-w-3xl">
              <Reveal>
                <div className="flex items-center gap-5 sm:gap-6">
                  <span aria-hidden className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl font-sol text-4xl font-semibold text-white shadow-lg sm:h-20 sm:w-20 sm:text-5xl ${a.solid}`}>{s.n}</span>
                  <div>
                    <p className={`${eyebrow} ${a.text}`}>Sign {s.n} of {signs.length}</p>
                    <h2 className="text-balance mt-1 font-sol text-3xl font-semibold leading-tight tracking-tight text-sol-ink sm:text-5xl sm:leading-[1.08]">{s.title}</h2>
                  </div>
                </div>
                <p className="mt-4 text-lg text-sol-muted sm:text-xl">{s.summary}</p>
                <div aria-hidden className={`mt-6 h-1 w-24 rounded-full ${a.bar}`} />
              </Reveal>
              <div className="mt-10 space-y-8">
                {s.blocks.map((b, bi) => (
                  <Reveal key={bi}>
                    <BlockView b={b} accent={s.accent} />
                  </Reveal>
                ))}
              </div>
              {s.n === signs.length ? (
                <Reveal>
                  <div className="mt-10 flex gap-4 rounded-3xl border border-sol-line bg-sol-card p-5 shadow-lg shadow-sol-ink/[0.05] sm:p-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sol-rose/10 text-sol-rose">
                      <Icon name="heart" className="h-5 w-5" />
                    </span>
                    <p className="text-base leading-relaxed text-sol-ink/90">
                      If you are thinking about harming yourself, you do not have to carry that alone. In the US, call or text <strong className="font-semibold">988</strong> to reach the Suicide and Crisis Lifeline, any time.
                    </p>
                  </div>
                </Reveal>
              ) : null}
            </div>
          </section>
        );
      })}

      {/* ------------------------------------------------ controlling church */}
      <section id="controlling" className="sol-night scroll-mt-32 bg-sol-paper px-6 py-20 text-sol-ink sm:py-28" style={nightBackground}>
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className={`${eyebrow} text-center text-sol-spark`}>Is my church a cult?</p>
            <h2 className={`${h2} mt-3 text-center text-white`}>Signs of a controlling church</h2>
            <p className="text-balance mx-auto mt-6 max-w-3xl text-center text-lg leading-relaxed text-white/80 sm:text-xl">
              &ldquo;Cult&rdquo; is a heavy word, and we are not using it about any church. A more useful question is whether a group controls people. Researchers who study high-control groups and pastors who write about spiritual abuse describe many of the same things. These are the ones that come up most.
            </p>
          </Reveal>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {markers.map((m, i) => (
              <li key={m.title} className="list-none">
                <Reveal className="h-full" delay={(i % 3) * 60}>
                  <div className="group relative h-full overflow-hidden rounded-3xl border border-white/15 bg-white/[0.05] p-6 transition-colors hover:border-sol-spark/50 hover:bg-white/[0.08]">
                    <span aria-hidden className="absolute right-5 top-4 font-sol text-5xl font-semibold leading-none text-white/[0.08]">{i + 1}</span>
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sol-spark/15 text-sol-spark">
                      <Icon name={markerIcons[i]} className="h-6 w-6" />
                    </span>
                    <p className="mt-4 font-sol text-xl font-semibold leading-snug text-white">{m.title}</p>
                    <p className="mt-2 text-base leading-relaxed text-white/75">{m.text}</p>
                    <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-white/60">
                      Sources:
                      {m.cite.map((id) => (
                        <a
                          key={id}
                          href={`#src-${id}`}
                          aria-label={`Source ${sourceNumber(id)}`}
                          className="grid h-8 min-w-8 place-items-center rounded-full border border-white/25 px-2 text-sm font-semibold text-sol-spark transition-colors hover:border-sol-spark hover:bg-white/10"
                        >
                          {sourceNumber(id)}
                        </a>
                      ))}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal>
            <div className="mt-10 flex gap-4 rounded-3xl border border-white/15 bg-white/[0.05] p-6 sm:p-8">
              <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sol-spark/15 text-sol-spark sm:grid">
                <Icon name="scale" className="h-6 w-6" />
              </span>
              <p className="text-lg leading-relaxed text-white/85">
                <strong className="font-semibold text-white">How to read this list.</strong> One or two of these does not make a church controlling, and every church has flaws. Several of them at once, over a long time, with no safe way to raise them, is a pattern to take seriously. Each card shows the numbered sources it draws on, listed in full under <a href="#sources" className="font-semibold text-sol-spark underline underline-offset-4">Sources</a> at the bottom of the page. They include a review of David Johnson and Jeff VanVonderen&apos;s book on spiritual abuse,<Cites ids={["voros", "jv"]} dark /> two summaries of Ronald Enroth&apos;s <em>Churches That Abuse</em>,<Cites ids={["enroth-ai", "enroth-probe", "enroth-book"]} dark /> and Robert Jay Lifton&apos;s eight criteria of thought reform.<Cites ids={["lifton-page", "lifton-book"]} dark /> The wording of each card is ours. The money card (6) also comes from our own reading of Scripture, quoted below.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="mx-auto mt-8 max-w-3xl">
              <PassageCard
                passages={markerScripture}
                accent="violet"
                why="Jesus and the apostles describe leaders who pile on heavy burdens, take people captive, throw people out, or lord it over them. Then they describe the opposite: a leader who serves."
              />
            </div>
          </Reveal>

          <Reveal>
            <p className={`${eyebrow} mt-14 text-center text-sol-spark`}>If this sounds like where you are</p>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { icon: "users" as IconName, title: "Talk to someone outside", text: "Reach out to a counselor, a family member or a friend who is not part of your church." },
              { icon: "shield" as IconName, title: "Learn from people who have left", text: "The International Cultic Studies Association collects information for people who are in or have left high-control groups.", href: "https://www.icsahome.com", cta: "Visit ICSA" },
              { icon: "alert" as IconName, title: "If you are not safe", text: "If you are being threatened or you fear for your safety, contact your local authorities." },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 70}>
                <div className="flex h-full flex-col rounded-3xl border border-white/15 bg-white/[0.05] p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sol-spark/15 text-sol-spark">
                    <Icon name={c.icon} className="h-5 w-5" />
                  </span>
                  <p className="mt-4 font-sol text-xl font-semibold text-white">{c.title}</p>
                  <p className="mt-2 flex-1 text-base leading-relaxed text-white/75">
                    {c.text}
                    {c.href ? <Cites ids={["icsa"]} dark /> : null}
                  </p>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sol-spark underline-offset-4 hover:underline">
                      {c.cta} <Icon name="arrow" className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ terms you may hear */}
      <section className="bg-gradient-to-b from-sol-sky/[0.07] via-transparent to-transparent px-6 pb-6 pt-20 sm:pt-28">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className={`${eyebrow} text-center text-sol-sky`}>Terms you may run into</p>
            <h2 className={`${h2} mt-3 text-center`}>NAR, Word of Faith and what they mean</h2>
            <p className={`${body} mx-auto mt-5 max-w-3xl text-center`}>
              When people search about church, these two names come up a lot. They are not good or bad on their own, and plenty of sincere, caring believers are part of churches that use them. We are not saying any of this is all bad. Here is what the terms mean, what people appreciate, and where we would be mindful.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ NAR */}
      <section id="nar" className="scroll-mt-32 px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sol-sky text-white shadow-lg">
                <Icon name="compass" className="h-7 w-7" />
              </span>
              <div>
                <p className={`${eyebrow} text-sol-sky`}>NAR</p>
                <h3 className="text-balance font-sol text-3xl font-semibold leading-tight text-sol-ink sm:text-4xl">What is the New Apostolic Reformation (NAR)?</h3>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <Reveal className="h-full">
              <InfoCard icon="question" accent="sky" title="What it is">
                <p>
                  NAR is a name people use for a loose network of charismatic churches and leaders. They teach that God is restoring the offices of apostle and prophet today, and that these leaders carry real authority in the church. The term is usually credited to the late C. Peter Wagner (1930-2016) and dates from the 1990s.<Cites ids={["faithtoday", "wiki-nar"]} />
                </p>
                <p>
                  Wagner&apos;s 2008 book <em>Dominion!</em> moved the movement toward cultural and political influence. A related idea, the Seven Mountain Mandate, says Christians should lead in seven areas of society: religion, family, education, government, media, arts and entertainment, and business.<Cites ids={["wiki-nar"]} />
                </p>
              </InfoCard>
            </Reveal>
            <Reveal className="h-full" delay={70}>
              <InfoCard icon="heart" accent="violet" title="What many people value">
                <BulletList accent="violet" items={["Passionate prayer and worship.", "A belief that God still speaks and works today.", "Energy for sharing the gospel and serving the community."]} />
                <p>Many sincere, caring believers are part of these churches.</p>
              </InfoCard>
            </Reveal>
            <Reveal className="h-full" delay={140}>
              <InfoCard icon="eye" accent="rose" title="What to be mindful of">
                <BulletList accent="rose" items={["Whether a leader can be questioned and held accountable.", "Whether a personal word from a leader is ever treated as more than Scripture.", "That the label is disputed, so ask about specific practices instead of relying on it."]} />
              </InfoCard>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-6 rounded-3xl border border-sol-line bg-sol-card p-6 shadow-lg shadow-sol-ink/[0.05] sm:p-8">
              <p className="font-sol text-xl font-semibold text-sol-ink sm:text-2xl">Is it one organization?</p>
              <p className="mt-2 text-base leading-relaxed text-sol-ink/85 sm:text-lg">
                No. It is not a denomination and it has no formal membership.<Cites ids={["wiki-nar", "mattera"]} /> Some leaders who are described this way do not use the label, and writers disagree about who belongs and whether it is one movement at all. So a church is not part of NAR just because it has a leader who is called an apostle. We are not calling any church NAR.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <ReadMore href="https://faithtoday.ca/Magazines/2021-May-Jun/New-Apostolic-Reformation">Faith Today (a critical look)</ReadMore>
                <ReadMore href="https://christianpost.com/voices/10-new-apostolic-reformation-myths.html">Christian Post op-ed (a defense)</ReadMore>
              </div>
            </div>
          </Reveal>

          <div className="mx-auto mt-10 max-w-3xl space-y-6">
            <Reveal>
              <p className={body}>
                Scripture does list apostles and prophets among the gifts Christ gave to the church. Believers disagree in good faith about whether those offices continue today. Some say they ended with the first generation. Others say they go on. You do not have to settle that debate to decide what to do in your own church.
              </p>
            </Reveal>
            <Reveal>
              <PassageCard passages={apostleScripture} accent="sky" />
            </Reveal>
            <Reveal>
              <p className={body}>
                The question that matters is not &ldquo;does this church believe in apostles?&rdquo; It is whether the leader can be questioned, tested by Scripture and held accountable. Scripture tells every believer to test what they hear.
              </p>
            </Reveal>
            <Reveal>
              <PassageCard passages={testScripture} accent="sky" />
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-6 rounded-3xl border border-sol-sky/25 bg-sol-sky/[0.06] p-6 sm:p-8">
              <p className="font-sol text-xl font-semibold text-sol-ink sm:text-2xl">Questions to ask about apostolic or prophetic authority</p>
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {apostolicQuestions.map((q) => (
                  <Bullet key={q} accent="sky">{q}</Bullet>
                ))}
              </ul>
              <p className="mt-5 text-base leading-relaxed text-sol-ink/75">
                In our own story, a leader the organization calls an apostle told us what the threefold cord in Scripture meant (see <a href="#sign-2" className={linkCls}>Sign 2</a>). We share that as our experience, not as a label for any church.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ Word of Faith */}
      <section id="word-of-faith" className="scroll-mt-32 bg-gradient-to-b from-sol-spark/[0.08] to-transparent px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sol-gold text-white shadow-lg">
                <Icon name="coin" className="h-7 w-7" />
              </span>
              <div>
                <p className={`${eyebrow} text-sol-gold`}>Word of Faith</p>
                <h3 className="text-balance font-sol text-3xl font-semibold leading-tight text-sol-ink sm:text-4xl">What is the Word of Faith movement?</h3>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <Reveal className="h-full">
              <InfoCard icon="question" accent="sky" title="What it is">
                <p>
                  Word of Faith is a charismatic stream that teaches that faith, and the words you speak out loud, release God&apos;s promises, especially health and money.<Cites ids={["wiki-wof"]} /> It overlaps with the prosperity gospel, the health and wealth gospel and seed-faith giving, but those terms do not all mean the same thing.
                </p>
                <p>
                  Many scholars trace it to E. W. Kenyon (1867-1948), a Baptist minister, though writers disagree about how much of it came from him.<Cites ids={["wiki-kenyon", "wiki-wof"]} /> Kenneth Hagin (1917-2003) started his own ministry in 1963 and is widely credited with spreading it.<Cites ids={["wiki-hagin"]} /> Oral Roberts helped popularize seed-faith giving. His 1970 book <em>Miracle of Seed-Faith</em> taught that a gift is a seed that returns a harvest.<Cites ids={["roberts"]} />
                </p>
              </InfoCard>
            </Reveal>
            <Reveal className="h-full" delay={70}>
              <InfoCard icon="heart" accent="violet" title="What many people value">
                <BulletList accent="violet" items={["Faith in God's promises, and the courage to ask him for big things.", "Generosity toward others and toward the church.", "Hope and encouragement in hard seasons."]} />
                <p>Many people in these churches are sincere and generous.</p>
              </InfoCard>
            </Reveal>
            <Reveal className="h-full" delay={140}>
              <InfoCard icon="eye" accent="rose" title="What to be mindful of">
                <BulletList
                  accent="rose"
                  items={[
                    "A gift treated as a seed that makes God owe you a return.",
                    "Keeping your first fruits called a curse on the rest of your money.",
                    "A bigger gift said to earn a higher level of favor.",
                    "Lack or sickness taken as a sign of little faith.",
                  ]}
                />
              </InfoCard>
            </Reveal>
          </div>

          <div className="mx-auto mt-10 max-w-3xl space-y-6">
            <Reveal>
              <p className={body}>
                Scripture does welcome generous giving. Where we stop and test is when a gift is treated as a way to make God owe you, when keeping your money is called a curse, or when someone with less is told they lack faith. Not everyone who uses these words teaches the same things, so judge each claim on its own.
              </p>
            </Reveal>
            <Reveal>
              <PassageCard
                passages={givingScripture}
                accent="violet"
                why="Giving is meant to be cheerful and free, not forced. And Paul warns about treating godliness as a way to make money."
              />
            </Reveal>
            <Reveal>
              <div className="flex flex-wrap gap-2.5">
                <ReadMore href="https://slate.com/news-and-politics/2009/12/oral-roberts-launched-the-prosperity-gospel.html">Read more: Slate on Oral Roberts and seed-faith</ReadMore>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-6 rounded-3xl border border-sol-gold/30 bg-sol-card p-6 shadow-lg shadow-sol-ink/[0.05] sm:p-8">
              <p className="font-sol text-xl font-semibold text-sol-ink sm:text-2xl">Want to go deeper on giving?</p>
              <p className="mt-2 text-base leading-relaxed text-sol-ink/85">We have three studies that build on each other. Start with the first.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { href: "/faith/topical-study/is-tithing-biblical", t: "1. Is Tithing Biblical?" },
                  { href: "/faith/topical-study/the-widows-mite-in-context", t: "2. The Widow's Mite in Context" },
                  { href: "/faith/topical-study/answering-common-tithing-arguments", t: "3. Is Tithing Required?" },
                ].map((l) => (
                  <Link key={l.href} href={l.href} className="group flex items-center justify-between gap-2 rounded-2xl border border-sol-line bg-sol-paper px-4 py-3.5 text-sm font-semibold text-sol-ink transition-colors hover:border-sol-gold/60">
                    {l.t}
                    <Icon name="arrow" className="h-4 w-4 shrink-0 text-sol-gold transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ leaving well */}
      <section id="leave-well" className="scroll-mt-32 px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className={`${eyebrow} text-center text-sol-violet`}>If you decide to go</p>
            <h2 className={`${h2} mt-3 text-center`}>How to leave a church well</h2>
          </Reveal>
          <ol className="relative mt-12 space-y-6">
            <span aria-hidden className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-sol-violet/50 via-sol-sky/40 to-sol-rose/40" />
            {leaveWell.map((step, i) => (
              <li key={step.title} className="relative list-none pl-0">
                <Reveal delay={(i % 3) * 50}>
                  <div className="flex gap-5">
                    <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sol-violet font-sol text-xl font-semibold text-white shadow-lg shadow-sol-violet/30 ring-4 ring-sol-paper">{i + 1}</span>
                    <div className="flex-1 rounded-3xl border border-sol-line bg-sol-card p-5 shadow-lg shadow-sol-ink/[0.05] sm:p-6">
                      <p className="font-sol text-xl font-semibold text-sol-ink sm:text-2xl">{step.title}</p>
                      <p className="mt-1.5 text-base leading-relaxed text-sol-ink/80">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal>
            <p className="text-balance mt-14 text-center font-sol text-2xl leading-snug text-sol-ink sm:text-3xl sm:leading-snug">
              No church is perfect and no group of people is perfect. It is the Lord who works it all out for good in the end.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ FAQ */}
      <section id="faq" className="scroll-mt-32 bg-gradient-to-b from-sol-violet/[0.06] to-transparent px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className={`${eyebrow} text-center text-sol-violet`}>Quick answers</p>
            <h2 className={`${h2} mt-3 text-center`}>Questions people ask about leaving a church</h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0} className="group rounded-2xl border border-sol-line bg-sol-card shadow-md shadow-sol-ink/[0.04] transition-shadow open:shadow-xl open:shadow-sol-violet/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold text-sol-ink sm:px-7 sm:py-5 [&::-webkit-details-marker]:hidden">
                  <span className="text-lg leading-snug sm:text-xl">{f.q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sol-violet/10 text-sol-violet transition-transform group-open:rotate-45">
                    <Icon name="plus" className="h-4 w-4" />
                  </span>
                </summary>
                <p className="px-5 pb-5 text-base leading-relaxed text-sol-ink/85 sm:px-7 sm:pb-6 sm:text-lg">
                  {f.a}
                  {f.cite ? <Cites ids={f.cite} /> : null}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ keep reading */}
      <section className="px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <p className={`${eyebrow} text-center text-sol-violet`}>Keep going</p>
            <h2 className={`${h2} mt-3 text-center`}>More from Faith Journey</h2>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => (
              <li key={r.href} className="list-none">
                <Reveal className="h-full" delay={(i % 3) * 60}>
                  <Link href={r.href} className="group flex h-full flex-col rounded-3xl border border-sol-line bg-sol-card p-6 shadow-lg shadow-sol-ink/[0.05] transition-all hover:-translate-y-1 hover:border-sol-violet/40 hover:shadow-xl">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sol-violet/10 text-sol-violet">
                      <Icon name={relatedIcons[r.href] ?? "book"} className="h-5 w-5" />
                    </span>
                    <span className="mt-4 font-sol text-xl font-semibold leading-snug text-sol-ink">{r.title}</span>
                    <span className="mt-2 flex-1 text-sm leading-relaxed text-sol-muted">{r.blurb}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sol-violet">
                      Read it <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
            <li className="list-none sm:col-span-2 lg:col-span-3">
              <Reveal>
                <a
                  href="https://www.youtube.com/watch?v=PEkMWMt8Q6Q"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5 rounded-3xl border border-sol-line bg-sol-card p-6 shadow-lg shadow-sol-ink/[0.05] transition-all hover:-translate-y-1 hover:border-sol-violet/40"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-sol-rose text-white shadow-md">
                    <Icon name="play" className="ml-0.5 h-6 w-6" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-sol text-xl font-semibold text-sol-ink">We Stepped Back From Church then Learned THIS</span>
                    <span className="mt-1 block text-sm text-sol-muted">Another video on our YouTube channel, about the time after we stepped back.</span>
                  </span>
                  <Icon name="arrow" className="hidden h-5 w-5 text-sol-violet transition-transform group-hover:translate-x-1 sm:block" />
                </a>
              </Reveal>
            </li>
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ closing band */}
      <section className="sol-night bg-sol-paper px-6 py-20 text-sol-ink sm:py-28" style={heroBackground}>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className={`${eyebrow} text-sol-spark`}>Take your time</p>
            <p className="text-balance mt-4 font-sol text-4xl font-semibold leading-tight text-white sm:text-5xl sm:leading-[1.1]">
              Talk to God. Talk to people you trust. Check every word against Scripture.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href={FAITH_YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-sol-spark px-6 py-3 text-base font-semibold text-[#0b0d22] shadow-lg shadow-black/30 transition-transform hover:-translate-y-0.5"
              >
                <Icon name="play" className="h-4 w-4" /> Watch more on YouTube
              </a>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10">
                <Icon name="chat" className="h-4 w-4" /> Send us a message
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-14">
        <Reveal className="mx-auto max-w-3xl">
          <div className="theme-light overflow-hidden rounded-3xl">
            <StayInTouch from="faith" />
          </div>
        </Reveal>
      </section>

      <section className="theme-light bg-transparent px-6 pb-12">
        <ConnectCard body="Ask us about this page, share your story, or set up a time to talk. We read every message." className="mx-auto max-w-3xl" />
      </section>

      {/* ------------------------------------------------ sources */}
      <section id="sources" className="scroll-mt-32 px-6 pb-6 pt-2">
        <Reveal className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-sol-line bg-sol-card p-6 shadow-lg shadow-sol-ink/[0.05] sm:p-8">
            <p className={`${eyebrow} text-sol-violet`}>Where our facts come from</p>
            <h2 className="mt-2 font-sol text-3xl font-semibold leading-tight text-sol-ink">Sources</h2>
            <p className="mt-3 text-base leading-relaxed text-sol-ink/80">
              Everything on this page that did not come from our own story or from Scripture is listed here. The small numbers in the text match this list. Each entry says what it supports, and we say when a source is an opinion piece or a summary. Scripture is quoted in the text, with the translation shown.
            </p>
            <ol className="mt-6 space-y-5">
              {sources.map((s, i) => (
                <li key={s.id} id={`src-${s.id}`} className="scroll-mt-28 flex gap-3">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sol-violet/10 text-sm font-semibold text-sol-violet">{i + 1}</span>
                  <div className="min-w-0">
                    {s.href ? (
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-semibold leading-snug text-sol-ink underline decoration-sol-violet/40 underline-offset-4 hover:text-sol-violet">
                        {s.label}
                      </a>
                    ) : (
                      <p className="font-semibold leading-snug text-sol-ink">{s.label}</p>
                    )}
                    <p className="mt-1 text-sm leading-relaxed text-sol-ink/80">
                      <span className="font-semibold">Used for:</span> {s.used}
                    </p>
                    {s.note ? <p className="mt-1 text-sm leading-relaxed text-sol-muted">{s.note}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------ notes */}
      <footer className="mx-auto max-w-3xl px-6 pb-14 pt-4 text-xs leading-relaxed text-sol-muted">
        <p>
          This page shares our experience and our reading of Scripture. It does not rate or name any church, and it is not counseling. Please check what we say against the Bible, as the Bereans did.
        </p>
        <p className="mt-4">{NASB_NOTICE}</p>
        <p className="mt-3">{NKJV_NOTICE}</p>
        <p className="mt-3">{WEB_NOTICE}</p>
        <p className="mt-3">
          More from <Link href="/faith" className="font-semibold underline underline-offset-4">Faith Journey</Link>.
        </p>
      </footer>
    </article>
  );
}
