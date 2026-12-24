import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/components/ContactBand";
import Reveal from "@/components/Reveal";
import SectionNav from "@/components/source/SectionNav";
import ScheduledVideo from "@/components/faith/ScheduledVideo";
import ArticleQuestion from "@/components/faith/ArticleQuestion";
import { MINISTRY_PATH, NLT_NOTICE } from "@/lib/atiya-ministry";
import { NKJV_NOTICE } from "@/lib/leaving-church";
import {
  AM_COVER,
  AM_COVER_ALT,
  AM_DESCRIPTION,
  AM_PATH,
  AM_PUBLISHED,
  AM_SEO_TITLE,
  AM_TITLE,
  AM_VIDEO_GOES_LIVE,
  AM_VIDEO_ID,
  AM_VIDEO_NOTICE,
  intro,
  lessons,
  today,
} from "@/lib/after-ministry";

const site = "https://thewarthens.com";

export const metadata: Metadata = {
  title: { absolute: AM_SEO_TITLE },
  description: AM_DESCRIPTION,
  alternates: { canonical: AM_PATH },
  authors: [{ name: "Atiya Warthen" }],
  openGraph: {
    title: AM_SEO_TITLE,
    description: AM_DESCRIPTION,
    url: AM_PATH,
    siteName: "The Warthens",
    locale: "en_US",
    type: "article",
    publishedTime: AM_PUBLISHED,
    authors: ["Atiya Warthen"],
    section: "Faith Journey",
    images: [{ url: AM_COVER, width: 1280, height: 720, alt: AM_COVER_ALT }],
  },
  twitter: { card: "summary_large_image", title: AM_SEO_TITLE, description: AM_DESCRIPTION, images: [AM_COVER] },
};

const eyebrow = "text-xs font-semibold uppercase tracking-[0.22em] text-sol-gold";
const linkCls = "font-semibold text-sol-violet underline decoration-sol-violet/30 underline-offset-4 hover:decoration-sol-violet";
const navItems = [
  { id: "lesson-1", label: "1. Obedience" },
  { id: "lesson-2", label: "2. Doubts" },
  { id: "lesson-3", label: "3. Mental health" },
  { id: "today", label: "Today" },
  { id: "ask", label: "Ask us" },
];

export default function AfterMinistryPage() {
  const url = `${site}${AM_PATH}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "The Warthens", item: site },
          { "@type": "ListItem", position: 2, name: "Faith Journey", item: `${site}/faith` },
          { "@type": "ListItem", position: 3, name: AM_TITLE, item: url },
        ],
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline: AM_TITLE,
        description: AM_DESCRIPTION,
        image: [`${site}${AM_COVER}`],
        datePublished: AM_PUBLISHED,
        inLanguage: "en-US",
        isAccessibleForFree: true,
        articleSection: "Faith Journey",
        author: { "@type": "Person", name: "Atiya Warthen", url: `${site}/about` },
        publisher: { "@type": "Organization", name: "The Warthens", logo: { "@type": "ImageObject", url: `${site}/brand/icon-square.png` } },
      },
      {
        "@type": "VideoObject",
        "@id": `${url}#video`,
        name: AM_TITLE,
        description: AM_DESCRIPTION,
        thumbnailUrl: [`${site}${AM_COVER}`],
        uploadDate: AM_VIDEO_GOES_LIVE,
        contentUrl: `https://www.youtube.com/watch?v=${AM_VIDEO_ID}`,
        embedUrl: `https://www.youtube.com/embed/${AM_VIDEO_ID}`,
        inLanguage: "en",
      },
    ],
  };

  return (
    <article className="relative overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="mx-auto max-w-4xl px-6 pb-10 pt-14 text-center sm:pt-20">
        <p className={eyebrow}>
          <Link href="/faith" className="hover:underline">Faith Journey</Link> · Atiya Warthen
        </p>
        <h1 className="text-balance mt-5 font-sol text-4xl font-semibold leading-[1.1] tracking-tight text-sol-ink sm:text-6xl">{AM_TITLE}</h1>
        <p className="text-balance mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-sol-ink/80 sm:text-xl">
          For anyone who has left a church or stepped back from serving, or is wondering whether to.
        </p>
        <figure className="mt-10 overflow-hidden rounded-3xl border border-sol-line bg-black shadow-2xl shadow-sol-ink/15">
          <ScheduledVideo videoId={AM_VIDEO_ID} title={AM_TITLE} poster={AM_COVER} alt={AM_COVER_ALT} goesLive={AM_VIDEO_GOES_LIVE} notice={AM_VIDEO_NOTICE} />
        </figure>
        <ol className="mx-auto mt-8 grid gap-3 text-left sm:grid-cols-3">
          {lessons.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="flex h-full flex-col rounded-2xl border border-sol-line bg-sol-card p-4 transition-colors hover:border-sol-gold/60">
                <span aria-hidden className="font-sol text-3xl leading-none text-sol-gold">{l.n}</span>
                <span className="mt-2 text-sm font-semibold text-sol-ink">{l.title}</span>
                <span className="mt-1 text-sm text-sol-muted">{l.summary}</span>
              </a>
            </li>
          ))}
        </ol>
      </header>

      <SectionNav items={navItems} />

      <section className="mx-auto max-w-3xl space-y-6 px-6 pt-12">
        {intro.map((p) => (
          <p key={p} className="text-xl leading-relaxed text-sol-ink/90">{p}</p>
        ))}
      </section>

      {lessons.map((l, i) => (
        <section key={l.id} id={l.id} className={`scroll-mt-32 px-6 py-14 sm:py-16 ${i % 2 === 1 ? "bg-sol-card/60" : ""}`}>
          <div className="mx-auto max-w-3xl space-y-7">
            <Reveal>
              <p className={eyebrow}>Lesson {l.n}</p>
              <h2 className="text-balance mt-1 font-sol text-3xl font-semibold leading-tight text-sol-ink sm:text-4xl">{l.title}</h2>
            </Reveal>
            {l.paragraphs.map((p) => (
              <p key={p} className="text-xl leading-relaxed text-sol-ink/90">{p}</p>
            ))}
            <aside aria-label="Scripture" className="space-y-5 rounded-3xl border border-sol-gold/30 bg-sol-paper p-5 shadow-sm shadow-sol-ink/5 sm:p-7">
              {l.verses.map((v) => (
                <figure key={v.ref}>
                  <blockquote className="whitespace-pre-line font-sol text-xl italic leading-relaxed text-sol-ink sm:text-2xl sm:leading-relaxed">{v.text}</blockquote>
                  <figcaption className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-sol-gold">
                    {v.ref} <span className="font-normal text-sol-muted">{v.version}</span>
                  </figcaption>
                </figure>
              ))}
            </aside>
            {l.after ? <p className="text-xl leading-relaxed text-sol-ink/90">{l.after}</p> : null}
            <div className="rounded-2xl border-l-4 border-sol-gold bg-sol-violet/[0.07] px-5 py-4">
              <p className={eyebrow}>Ask yourself</p>
              <p className="mt-2 font-sol text-2xl leading-snug text-sol-ink">{l.question}</p>
            </div>
            {l.id === "lesson-3" ? (
              <div className="rounded-2xl border border-sol-line bg-sol-card p-5 text-base leading-relaxed text-sol-ink/85">
                <p>
                  If you are thinking about harming yourself, you do not have to carry that alone. In the US, call or text <strong>988</strong> to reach the{" "}
                  <a href="https://988lifeline.org/" target="_blank" rel="noopener noreferrer" className={linkCls}>Suicide and Crisis Lifeline</a>, any time.
                </p>
                <p className="mt-3">
                  To look for treatment near you, the US government runs{" "}
                  <a href="https://findtreatment.gov/" target="_blank" rel="noopener noreferrer" className={linkCls}>FindTreatment.gov</a>.
                </p>
              </div>
            ) : null}
          </div>
        </section>
      ))}

      <section id="today" className="sol-night scroll-mt-32 bg-sol-paper px-6 py-20 text-sol-ink">
        <div className="mx-auto max-w-2xl space-y-6 text-center">
          <p className={eyebrow}>Where I am today</p>
          <h2 className="font-sol text-4xl font-semibold sm:text-5xl">God did not forsake me</h2>
          {today.map((p) => (
            <p key={p} className="text-balance text-lg leading-relaxed text-sol-ink/90 sm:text-xl">{p}</p>
          ))}
        </div>
      </section>

      <section id="ask" data-connect className="mx-auto max-w-2xl scroll-mt-32 px-6 py-16">
        <p className={eyebrow}>Your turn</p>
        <h2 className="mt-2 font-sol text-3xl font-semibold text-sol-ink">Have a hard question? Ask us.</h2>
        <p className="mt-3 text-lg leading-relaxed text-sol-ink/80">
          We will do our best to answer. You can also email us at <a href={`mailto:${CONTACT_EMAIL}`} data-track="connect-email" className={linkCls}>{CONTACT_EMAIL}</a> or <Link href="/contact" className={linkCls}>contact us</Link> to share your story or set up a time to talk.
        </p>
        <div className="mt-6 rounded-3xl border border-sol-line bg-sol-card p-5 sm:p-7">
          <ArticleQuestion title={AM_TITLE} />
        </div>
      </section>

      <section aria-label="Keep going" className="mx-auto max-w-3xl px-6 pb-12">
        <p className="mb-5 text-lg text-sol-ink/80">
          Still weighing it? Read <Link href="/faith/leaving-your-church" className={linkCls}>should you leave your church: 3 signs and questions to ask</Link>.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link href={MINISTRY_PATH} className="rounded-3xl border border-sol-line bg-sol-card p-6 transition-colors hover:border-sol-gold/60">
            <p className={eyebrow}>Start of the story</p>
            <p className="mt-2 font-sol text-2xl font-semibold text-sol-ink">Why I left after 15 years</p>
            <p className="mt-2 text-sm text-sol-muted">Three lessons from ministry, with the video.</p>
          </Link>
          <Link href="/faith/women-who-seek" className="rounded-3xl border border-sol-line bg-sol-card p-6 transition-colors hover:border-sol-gold/60">
            <p className={eyebrow}>For women</p>
            <p className="mt-2 font-sol text-2xl font-semibold text-sol-ink">Women Who Seek</p>
            <p className="mt-2 text-sm text-sol-muted">A community finding Jesus in the Scriptures.</p>
          </Link>
        </div>
      </section>

      <footer className="mx-auto max-w-3xl px-6 pb-12 text-xs leading-relaxed text-sol-muted">
        <p>By Atiya Warthen. More from <Link href="/faith" className="font-semibold underline underline-offset-4">Faith Journey</Link>.</p>
        <p className="mt-3">{NLT_NOTICE}</p>
        <p className="mt-3">{NKJV_NOTICE}</p>
      </footer>
    </article>
  );
}
