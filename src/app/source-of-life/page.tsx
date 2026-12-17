import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import Reveal from "@/components/Reveal";
import CopyLinkButton from "@/components/source/CopyLinkButton";
import ParadigmTest from "@/components/source/ParadigmTest";
import FoundationVisual from "@/components/source/FoundationVisual";
import HouseProgress from "@/components/source/HouseProgress";
import SectionNav, { type NavItem } from "@/components/source/SectionNav";
import SourceRail from "@/components/source/SourceRail";
import TeachMode, { TeachButton } from "@/components/source/TeachMode";
import VerseBlock from "@/components/source/VerseBlock";
import LibraryLoader from "@/components/source/LibraryLoader";
import OpenToVerse from "@/components/source/OpenToVerse";
import Worksheet from "@/components/source/Worksheet";
import {
  PAGE_MODIFIED,
  PAGE_PATH,
  PAGE_PUBLISHED,
  PAGE_TAGLINE,
  PAGE_TITLE,
  acts,
  devotionalPath,
  faq,
  featuredFor,
  hurtingVerses,
  notSaying,
  prayer,
  restFor,
  sections,
  seoDescription,
  seoKeywords,
  seoTitle,
  shareDescription,
  shareTitle,
  verseByRef,
  versesFor,
} from "@/lib/source-of-life";
import { NASB_NOTICE } from "@/lib/atiya-ministry";

const site = "https://thewarthens.com";

export const metadata: Metadata = {
  title: { absolute: seoTitle },
  description: seoDescription,
  alternates: { canonical: PAGE_PATH },
  authors: [{ name: "Juston Warthen" }],
  keywords: seoKeywords,
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    url: PAGE_PATH,
    siteName: "The Warthens",
    locale: "en_US",
    type: "article",
    publishedTime: PAGE_PUBLISHED,
    modifiedTime: PAGE_MODIFIED,
    authors: ["Juston Warthen"],
    section: "Faith Journey",
  },
  twitter: { card: "summary_large_image", title: shareTitle, description: shareDescription },
};

const LIGHT = "#fbf8f2";
const NIGHT = "#0b0d22";

// A soft hand-off between the warm paper and the navy bands, so the page changes mood without a hard edge.
function Fade({ from, to }: { from: string; to: string }) {
  return <div aria-hidden className="h-24 sm:h-36" style={{ background: `linear-gradient(to bottom, ${from}, ${to})` }} />;
}

const navItems: NavItem[] = [
  { id: "test", label: "Quick check" },
  { id: "foundation", label: "Foundation" },
  { id: "act-1", label: "Know Who God Is" },
  { id: "act-2", label: "See Him" },
  { id: "act-3", label: "Come to Him" },
  { id: "state", label: "Worksheet" },
  { id: "questions", label: "Questions" },
  { id: "hurting", label: "Hurting?" },
  { id: "library", label: "All verses" },
];

const gold = "text-sol-gold";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.22em] text-sol-gold";

function OurTake({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 rounded-2xl border border-sol-violet/30 bg-sol-violet/[0.07] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sol-violet">My take</p>
      <p className="mt-2 text-base leading-relaxed text-sol-ink sm:text-lg">{children}</p>
    </div>
  );
}

export default function SourceOfLifePage() {
  const url = `${site}${PAGE_PATH}`;
  const path = devotionalPath();
  const quotes = {
    job1: verseByRef("questions", "Job 1:12"),
    job2: verseByRef("questions", "Job 2:6"),
    daniel: verseByRef("wicked", "Daniel 9:14"),
    isaiah: verseByRef("source", "Isaiah 45:7"),
    romans: verseByRef("source", "Romans 11:36"),
    grace: verseByRef("questions", "Romans 8:28"),
    mystery: verseByRef("understand", "Isaiah 55:8-9"),
  };
  const pick = (v: { ref: string; text: string }) => ({ ref: v.ref, text: v.text });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "The Warthens", item: site },
          { "@type": "ListItem", position: 2, name: "Faith Journey", item: `${site}/faith` },
          { "@type": "ListItem", position: 3, name: PAGE_TITLE, item: url },
        ],
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline: shareTitle,
        description: seoDescription,
        image: `${url}/opengraph-image`,
        datePublished: PAGE_PUBLISHED,
        dateModified: PAGE_MODIFIED,
        inLanguage: "en-US",
        isAccessibleForFree: true,
        articleSection: "Faith Journey",
        keywords: seoKeywords.join(", "),
        about: [
          { "@type": "Thing", name: "Sovereignty of God" },
          { "@type": "Thing", name: "Problem of evil" },
          { "@type": "Thing", name: "Bible" },
        ],
        author: { "@type": "Person", name: "Juston Warthen", url: site },
        publisher: {
          "@type": "Organization",
          name: "The Warthens",
          logo: { "@type": "ImageObject", url: `${site}/brand/icon-square.png` },
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <article className="relative overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HouseProgress />
      <SourceRail
        watchId="path"
        items={[...path.steps, ...path.more].map((st) => ({ id: st.id, mark: st.mark ?? String(st.number), title: st.title, line: st.line, peek: st.peek, note: st.note }))}
      />
      <TeachMode />
      <OpenToVerse />

      {/* Always-available way to the hurting path */}
      <a
        href="#hurting"
        className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-full border border-sol-rose/30 bg-sol-paper/95 px-4 py-2.5 text-sm font-semibold text-sol-rose shadow-lg shadow-sol-ink/15 backdrop-blur transition-colors hover:border-sol-rose hover:bg-sol-card sm:bottom-6 sm:left-6"
      >
        <span aria-hidden>♡</span> Hurting right now?
      </a>

      {/* ------------------------------------------------ hero */}
      <header className="relative isolate">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, rgba(91,43,191,0.11), transparent), radial-gradient(40% 35% at 92% 18%, rgba(224,165,38,0.18), transparent), radial-gradient(38% 34% at 6% 62%, rgba(29,99,168,0.08), transparent)",
          }}
        />
        <div className="mx-auto max-w-5xl px-6 pt-16 pb-16 text-center sm:pt-24 sm:pb-24">
          <p className={eyebrow}>{PAGE_TITLE} · A devotional · Faith Journey with The Warthens</p>
          <h1 className="mt-7 font-sol font-semibold tracking-tight text-sol-ink">
            <span className="text-balance block text-4xl leading-[1.1] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.08]">Not everything that feels good is God.</span>
            <span className="text-balance mt-2 block pb-3 text-4xl italic leading-[1.2] text-sol-violet sm:text-6xl lg:text-[4.25rem] lg:leading-[1.15]">
              Not everything that feels bad is the devil.
            </span>
          </h1>
          <p className="text-balance mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sol-ink/80 sm:text-xl">
            Everything is held in God’s hands, so you can come to the Father in all of it. Read this as a devotional:
            Scripture first, in three acts, with a worksheet to take honest stock of where you are.
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm italic text-sol-muted">
            A study by Juston Warthen, not claiming the full picture and open to other views.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href="#foundation" className="rounded-full bg-sol-primary px-7 py-3.5 text-sm font-semibold text-sol-on-primary shadow-lg shadow-sol-primary/20 transition-colors hover:bg-sol-primary/90">
              Begin with the foundation →
            </a>
            <a href="#test" className="rounded-full border border-sol-line px-7 py-3.5 text-sm font-semibold text-sol-ink transition-colors hover:border-sol-gold/60">
              Take the 2-minute check
            </a>
            <a href="#library" className="rounded-full border border-sol-line px-7 py-3.5 text-sm font-semibold text-sol-ink transition-colors hover:border-sol-gold/60">
              Browse every verse
            </a>
          </div>
          <figure className="mx-auto mt-12 max-w-3xl">
            <a
              href="https://youtu.be/l_WtUTEn07g"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch the Source of Life video on YouTube (opens in a new tab)"
              className="group relative block aspect-video overflow-hidden rounded-3xl border border-sol-line bg-sol-card shadow-xl shadow-sol-ink/15 transition-shadow hover:shadow-2xl hover:shadow-sol-ink/25"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://i.ytimg.com/vi/l_WtUTEn07g/maxresdefault.jpg"
                alt="Thumbnail of the Source of Life video on YouTube"
                width={1280}
                height={720}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/20">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-sol-violet shadow-xl transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-7 w-7 sm:h-9 sm:w-9">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
            </a>
            <figcaption className="mt-3 text-center text-sm text-sol-muted">
              Prefer to watch first?{" "}
              <a href="https://youtu.be/l_WtUTEn07g" target="_blank" rel="noopener noreferrer" className="font-semibold text-sol-ink underline underline-offset-4 hover:text-sol-gold">
                Watch the video on YouTube
              </a>
              .
            </figcaption>
          </figure>
          <div id="path" className="mx-auto mt-12 max-w-3xl text-left">
            <p className={`${eyebrow} text-center`}>How this devotional is laid out</p>
            <p className="text-balance mx-auto mt-2 max-w-xl text-center text-sm text-sol-muted">
              Each part opens with Scripture (gold line, King James Version unless marked). My short take follows in a purple box, open to other views.
            </p>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2">
              {path.steps.map((st) => (
                <li key={st.id}>
                  <a href={`#${st.id}`} className="flex h-full gap-3 rounded-2xl border border-sol-line bg-sol-card p-4 transition-colors hover:border-sol-gold/60">
                    <span aria-hidden className="font-sol text-2xl leading-none text-sol-gold">{st.number}</span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-sol-ink">{st.title}</span>
                      <span className="mt-0.5 block text-sm text-sol-muted">{st.line}</span>
                      {st.note && <span className="mt-1 block text-xs font-semibold text-sol-gold">{st.note}</span>}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-center text-sm text-sol-muted">
              Also here:{" "}
              {path.more.map((m, i) => (
                <span key={m.id}>
                  {i > 0 && " · "}
                  <a href={`#${m.id}`} className="font-semibold text-sol-ink underline underline-offset-4 hover:text-sol-gold">{m.title}</a>
                </span>
              ))}
            </p>
          </div>
        </div>
      </header>

      <SectionNav items={navItems} />

      {/* ------------------------------------------------ paradigm test */}
      <Fade from={LIGHT} to={NIGHT} />
      <section id="test" className="sol-night scroll-mt-32 bg-sol-paper px-6 py-10 text-sol-ink sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>A quick self-check</p>
          <h2 className="mt-3 font-sol text-3xl font-semibold text-sol-ink sm:text-5xl">How do you read the moments in your life?</h2>
          <p className="text-balance mx-auto mt-4 max-w-xl text-lg text-sol-ink/80">
            Here are seven everyday situations. For each one, choose who you think is mainly behind what happened.
            There are no right or wrong answers. This only shows how you already sort good and
            bad, which is what the rest of this page is about.
          </p>
        </div>
        <div className="mt-10">
          <ParadigmTest
            quotes={{
              job1: pick(quotes.job1),
              job2: pick(quotes.job2),
              daniel: pick(quotes.daniel),
              isaiah: pick(quotes.isaiah),
              romans: pick(quotes.romans),
              grace: pick(quotes.grace),
              mystery: pick(quotes.mystery),
            }}
          />
        </div>
      </section>
      <Fade from={NIGHT} to={LIGHT} />

      {/* ------------------------------------------------ the foundation */}
      <section id="foundation" className="scroll-mt-32 px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="text-center">
              <p className={eyebrow}>The foundation</p>
              <h2 className="mt-3 font-sol text-3xl font-semibold text-sol-ink sm:text-5xl">Check the foundation before you build.</h2>
              <p className="text-balance mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-sol-ink/80">
                A wrong view of God, or of what good and bad really mean, means we begin on a cracked or unsettled
                foundation. Then the whole house goes up from there, and we have not yet truly lived in truth.
              </p>
            </div>
            <FoundationVisual
              cracked={{
                title: "A cracked foundation",
                lines: [
                  "What we perceive as good is God, and what we perceive as bad is the devil.",
                  "My own paradigm decides what is good and bad.",
                  "I chase what feels good and avoid the hard questions.",
                ],
              }}
              solid={{
                title: "A solid foundation",
                lines: [
                  "God is the source of life and in control of all things.",
                  "I see my current state honestly and take accountability.",
                  "I go to the Father by the blood of Jesus, in the good and the bad.",
                ],
              }}
            />
            <p className="text-balance mx-auto mt-8 max-w-2xl text-center text-lg leading-relaxed text-sol-ink/80">
              When we rightly see who God is, and where we are right now, we are in a better position to work toward a better future.
            </p>
            <div className="mt-10 space-y-8">
              <VerseBlock verse={verseByRef("foundation", "Matthew 7:24-27")} size="featured" />
              <VerseBlock verse={verseByRef("foundation", "1 Corinthians 3:11")} size="featured" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ the three acts */}
      {acts.map((act) => (
        <Fragment key={act.number}>
        {act.number === 2 && <Fade from={LIGHT} to={NIGHT} />}
        <div id={`act-${act.number}`} className={`scroll-mt-32 ${act.number === 2 ? "sol-night bg-sol-paper text-sol-ink" : ""}`}>
          <div className="relative px-6 py-24 text-center">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-0"
              style={{ background: "radial-gradient(45% 60% at 50% 50%, rgba(244,196,90,0.09), transparent)" }}
            />
            <Reveal>
              <p className={`${eyebrow} relative`}>Act {act.number === 1 ? "I" : act.number === 2 ? "II" : "III"}</p>
              <h2 className="relative mt-3 font-sol text-5xl font-semibold text-sol-ink sm:text-7xl">{act.name}</h2>
              <p className="relative mt-3 font-sol text-xl italic text-sol-gold sm:text-2xl">{act.line}</p>
              <p className="text-balance relative mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sol-ink/80">{act.intro}</p>
              {act.number === 2 && (
                <a href="#hurting" className="relative mt-6 inline-block text-sm font-semibold text-sol-rose underline underline-offset-4 hover:text-sol-rose">
                  I am hurting right now, take me to the hurting path
                </a>
              )}
            </Reveal>
          </div>

          <div className="mx-auto max-w-3xl space-y-24 px-6 pb-24">
            {sections
              .filter((s) => s.act === act.number)
              .map((s) => {
                const number = sections.findIndex((x) => x.id === s.id) + 1;
                const rest = restFor(s);
                const featured = featuredFor(s);
                let lastGroup: string | undefined;
                return (
                  <section key={s.id} id={s.id} className="scroll-mt-24">
                    <Reveal>
                      <div className="flex items-start gap-4">
                        <span className="font-sol text-5xl leading-none text-sol-gold/30 sm:text-6xl">{String(number).padStart(2, "0")}</span>
                        <h3 className="font-sol text-2xl font-semibold leading-snug text-sol-ink sm:text-3xl">{s.title}</h3>
                      </div>
                      <OurTake>{s.take}</OurTake>
                      {s.note && (
                        <p className="mt-4 rounded-2xl border border-sol-line bg-sol-card p-4 text-sm leading-relaxed text-sol-ink/80">
                          {s.note}
                          {s.noteSource ? (
                            <>
                              {" "}
                              <span className="font-semibold">Source:</span>{" "}
                              <a href={s.noteSource.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s.noteSource.label}</a>.
                            </>
                          ) : null}
                        </p>
                      )}
                    </Reveal>
                    <div className="mt-9 space-y-9">
                      {featured.map((v) => (
                        <Reveal key={v.id}>
                          <VerseBlock verse={v} size="featured" />
                        </Reveal>
                      ))}
                    </div>
                    {rest.length > 0 && (
                      <details className="group mt-10 rounded-2xl border border-sol-line bg-sol-card open:border-sol-gold/30">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-sol-ink">
                          <span>See all {versesFor(s.id).length} verses in this section</span>
                          <span aria-hidden className="text-sol-gold transition-transform duration-200 group-open:rotate-45">+</span>
                        </summary>
                        <div className="space-y-7 px-5 pb-6 pt-2">
                          {rest.map((v) => {
                            const heading = v.group && v.group !== lastGroup ? v.group : null;
                            lastGroup = v.group;
                            return (
                              <div key={v.id}>
                                {heading && <p className="mb-4 mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-sol-violet">{heading}</p>}
                                <VerseBlock verse={v} />
                              </div>
                            );
                          })}
                        </div>
                      </details>
                    )}
                    <div className="mt-5">
                      <TeachButton
                        sectionId={s.id}
                        className="rounded-full border border-sol-line px-4 py-2 text-xs font-semibold text-sol-ink/80 transition-colors hover:border-sol-gold/60 hover:text-sol-gold"
                      >
                        Teach this section, one verse at a time
                      </TeachButton>
                    </div>
                  </section>
                );
              })}
          </div>
        </div>
        {act.number === 2 && <Fade from={NIGHT} to={LIGHT} />}
        </Fragment>
      ))}

      {/* ------------------------------------------------ the one lens */}
      <section className="px-6 py-20">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className={eyebrow}>The one lens</p>
            <h2 className="mt-3 font-sol text-3xl font-semibold text-sol-ink sm:text-5xl">Why not turn to Christ as the singular focus?</h2>
            <p className="text-balance mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-sol-ink/80">
              God causes all things to work together for good for those who love Him. In Christ it all works out. In
              Christ every power, throne, and dominion was created by Christ and for Christ. So make Him the paradigm,
              the lens through which you view and approach all of life.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-3xl space-y-8">
            <VerseBlock verse={verseByRef("questions", "Romans 8:28")} size="featured" domId="lens-romans-8-28" />
            <VerseBlock verse={verseByRef("jesus", "Colossians 1:12-16")} size="featured" domId="lens-colossians-1-12-16" />
          </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------ current state */}
      <section id="state" className="scroll-mt-32 px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>Your worksheet · Take accountability</p>
          <h2 className="mt-3 font-sol text-3xl font-semibold text-sol-ink sm:text-5xl">Your current state</h2>
          <p className="text-balance mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-sol-ink/80">
            We take accountability because that is the current state. When we understand where we are and why, we can
            trust God into the next one. If we misread it, or forget that God is in control and that we can go to our
            Father by the blood of Jesus, we miss what our salvation is worth.
          </p>
        </div>
        <div className="mt-10">
          <Worksheet />
        </div>
      </section>

      {/* ------------------------------------------------ honest questions */}
      <section id="questions" className="scroll-mt-32 px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className={eyebrow}>Honest questions</p>
            <h2 className="mt-3 font-sol text-3xl font-semibold text-sol-ink sm:text-5xl">What a careful reader will ask</h2>
          </div>
          <div className="mt-10 space-y-3">
            {faq.map((f) => (
              <details key={f.question} className="group rounded-2xl border border-sol-line bg-sol-card open:border-sol-gold/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-sol-ink">
                  <span>{f.question}</span>
                  <span aria-hidden className="shrink-0 text-sol-gold transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <div className="px-5 pb-6">
                  <OurTake>{f.answer}</OurTake>
                  {f.source ? (
                    <p className="mt-3 text-sm text-sol-ink/70">
                      <span className="font-semibold">Source:</span>{" "}
                      <a href={f.source.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{f.source.label}</a>
                    </p>
                  ) : null}
                  <div className="mt-6 space-y-6">
                    {f.refs.map((r) => (
                      <VerseBlock key={`${f.question}-${r.ref}`} verse={verseByRef(r.section, r.ref)} domId={`q-${r.section}-${r.ref.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`} />
                    ))}
                  </div>
                </div>
              </details>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-sol-line bg-sol-card p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sol-ink/80">What I am not saying</p>
            <ul className="mt-4 space-y-3 text-base text-sol-ink/80">
              {notSaying.map((n) => (
                <li key={n} className="flex gap-3">
                  <span aria-hidden className={gold}>•</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ hurting path */}
      <section id="hurting" className="relative scroll-mt-32 px-6 py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(55% 60% at 50% 40%, rgba(251,113,133,0.10), transparent)" }}
        />
        <div className="relative mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sol-rose">If you are hurting right now</p>
            <h2 className="mt-3 font-sol text-3xl font-semibold text-sol-ink sm:text-5xl">Start here. You do not have to settle any debate first.</h2>
            <p className="text-balance mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-sol-ink/80">
              Nothing on this page asks you to pretend it does not hurt. Come as you are. David did, and so can you.
            </p>
          </div>
          <div className="mt-10 space-y-8">
            {hurtingVerses.map((h) => (
              <VerseBlock key={`${h.section}-${h.ref}`} verse={verseByRef(h.section, h.ref)} size="featured" domId={`h-${h.section}-${h.ref.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`} />
            ))}
          </div>
          <div className="mt-10 rounded-3xl border border-sol-rose/30 bg-sol-rose/10 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sol-rose">A simple prayer</p>
            <p className="mt-3 font-sol text-xl leading-relaxed text-sol-ink sm:text-2xl">{prayer}</p>
          </div>
          <div className="mt-6 rounded-3xl border border-sol-line bg-sol-card p-6 text-sol-ink/80 sm:p-8">
            <p>
              If you are in crisis or thinking about hurting yourself, please call or text <strong className="text-sol-ink">988</strong> (in
              the U.S.) or contact your local emergency number right now. This page is Scripture and my perspective. It is not counseling.
            </p>
            <p className="mt-3">
              You can also{" "}
              <Link href="/contact#message" className="font-semibold text-sol-gold underline underline-offset-4">write to us</Link>. We read every message.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ library */}
      <section id="library" className="scroll-mt-32 px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>Come back to it</p>
          <h2 className="mt-3 font-sol text-3xl font-semibold text-sol-ink sm:text-5xl">Every verse, searchable</h2>
          <p className="text-balance mx-auto mt-5 max-w-2xl text-lg text-sol-ink/80">
            Search a word, filter by section, copy a verse, or send one to someone who needs it today.
          </p>
        </div>
        <div className="mt-10">
          <LibraryLoader />
        </div>
      </section>

      {/* ------------------------------------------------ close */}
      <Fade from={LIGHT} to={NIGHT} />
      <section className="sol-night relative bg-sol-paper px-6 pb-28 text-center text-sol-ink">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(50% 60% at 50% 100%, rgba(244,196,90,0.14), transparent)" }}
        />
        <Reveal>
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-sol text-4xl font-semibold text-sol-ink sm:text-6xl">{PAGE_TAGLINE}</h2>
            <p className="text-balance mt-6 text-lg leading-relaxed text-sol-ink/80">
              Whatever happens, the Lord is in control and the Father is open to you by the blood of Jesus. Look to Him.
              If you see something here differently, I would genuinely like to hear it.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <CopyLinkButton url={url} className="rounded-full bg-sol-primary px-7 py-3.5 text-sm font-semibold text-sol-on-primary shadow-lg shadow-sol-primary/20 transition-colors hover:bg-sol-primary/90" />
              <Link href="/contact#message" className="rounded-full border border-sol-line px-7 py-3.5 text-sm font-semibold text-sol-ink transition-colors hover:border-sol-gold/60">
                Tell us what changed in your thinking
              </Link>
              <Link href="/faith" className="rounded-full border border-sol-line px-7 py-3.5 text-sm font-semibold text-sol-ink transition-colors hover:border-sol-gold/60">
                More from Faith Journey
              </Link>
            </div>
            <p className="mt-6 text-sm text-sol-muted">
              Leading a small group?{" "}
              <Link href="/source-of-life/leader-guide" className="font-semibold text-sol-gold underline underline-offset-4">
                Get the leader’s guide
              </Link>
              .
            </p>
            <p className="mt-12 text-xs text-sol-muted">
              Unless marked otherwise, Scripture quotations are from the King James Version of the Bible, which is in the public domain. {NASB_NOTICE}
            </p>
          </div>
        </Reveal>
      </section>
    </article>
  );
}
