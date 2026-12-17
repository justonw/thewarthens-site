import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Newsreader } from "next/font/google";
import Reveal from "@/components/Reveal";
import SectionNav from "@/components/source/SectionNav";
import StayInTouch from "@/components/StayInTouch";
import YouTubeFacade from "@/components/YouTubeFacade";
import ReadingShelf, { shelfAccents } from "@/components/faith/ReadingShelf";
import Icon, { type IconName } from "@/components/leaving/Icon";
import { pinnedVideo, shelves } from "@/lib/faith-featured";
import { LC_PATH, LC_THUMB, LC_THUMB_ALT, LC_VIDEO_ID, LC_VIDEO_TITLE } from "@/lib/leaving-church";

// The same warm paper and reading serif as the ministry page, Source of Life and the leaving-church guide.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-sol-serif",
  display: "swap",
});

const title = "Faith Journey: Bible Studies, Church Questions & Our Story";
const description =
  "Free Bible studies on tithing, ministry and trusting God, honest answers about church, and our story of why we believe in Jesus. From Juston and Atiya Warthen.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/faith" },
  openGraph: { title, description, url: "/faith", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

// The Faith Journey YouTube channel (separate from the Tech Journey channel in the footer). The sub_confirmation flag
// opens YouTube's "Subscribe to this channel?" prompt.
const FAITH_YOUTUBE_URL = "https://www.youtube.com/channel/UCJj_ar9Gs8YvcYK6jSh9a6g";
const FAITH_SUBSCRIBE_URL = `${FAITH_YOUTUBE_URL}?sub_confirmation=1`;

const heroBackground = {
  backgroundImage:
    "radial-gradient(55% 70% at 88% 12%, rgba(124,92,255,0.42), transparent 62%), radial-gradient(45% 55% at 6% 100%, rgba(244,196,90,0.20), transparent 62%), radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(180deg, #0b0d22 0%, #15163f 100%)",
  backgroundSize: "auto, auto, 24px 24px, auto",
} as const;

const eyebrow = "text-xs font-semibold uppercase tracking-[0.22em]";
const h2 = "text-balance font-sol text-3xl font-semibold leading-tight tracking-tight text-sol-ink sm:text-5xl sm:leading-[1.08]";

const navItems = [
  { id: "start", label: "Start here" },
  { id: "story", label: "Our story" },
  { id: "writings", label: "The library" },
  { id: "about", label: "About us" },
  { id: "faq", label: "Questions" },
];

// Where to start: worded as what a person is going through, not as what is wrong with them.
type Door = { icon: IconName; tone: "violet" | "sky" | "rose" | "gold"; title: string; text: string; href: string; go: string };
const doors: Door[] = [
  { icon: "exit", tone: "rose", title: "I am questioning my church", text: "Three signs we saw, the questions to ask before you decide, and what Scripture says.", href: LC_PATH, go: "Read the guide" },
  { icon: "coin", tone: "gold", title: "What does the Bible say about giving?", text: "A three-part study on tithing that builds in order. Start with the first.", href: "/faith/topical-study/is-tithing-biblical", go: "Start the study" },
  { icon: "heart", tone: "violet", title: "Why do you believe in Jesus?", text: "Atiya's story, Juston's story, and how we both needed him.", href: "/jesus", go: "Read our stories" },
  { icon: "sun", tone: "sky", title: "I am in a hard season", text: "Who is really in control? A short Scripture study with a worksheet.", href: "/source-of-life", go: "Start the study" },
  { icon: "users", tone: "rose", title: "I am a woman looking for community", text: "Women Who Seek, hosted by Atiya. Open to any woman, wherever she is with Jesus.", href: "/faith/women-who-seek", go: "Visit Women Who Seek" },
  { icon: "pen", tone: "violet", title: "I am a man who wants to go deeper", text: "Present but Missing: follow the Scripture, write your notes, and email yourself a PDF.", href: "/faith/present-but-missing", go: "Start the lesson" },
];

const tones: Record<Door["tone"], { solid: string; soft: string; text: string; hover: string }> = {
  violet: { solid: "bg-sol-violet", soft: "bg-sol-violet/10", text: "text-sol-violet", hover: "hover:border-sol-violet/50" },
  sky: { solid: "bg-sol-sky", soft: "bg-sol-sky/10", text: "text-sol-sky", hover: "hover:border-sol-sky/50" },
  rose: { solid: "bg-sol-rose", soft: "bg-sol-rose/10", text: "text-sol-rose", hover: "hover:border-sol-rose/50" },
  gold: { solid: "bg-sol-gold", soft: "bg-sol-gold/10", text: "text-sol-gold", hover: "hover:border-sol-gold/50" },
};

const faq = [
  {
    question: "What is Faith Journey?",
    answer:
      "Faith Journey is Juston and Atiya Warthen learning, understanding, and living out God's wisdom through faith, by His grace. That means not adopting cultural norms unless they're actually rooted in biblical, theological truth, being willing to question anything that looks counterfeit, and faithfully contributing that discernment within their own sphere and beyond. It's shaped in part by their own experience serving in local church leadership and later deconstructing what they thought faith was supposed to look like, where they found God faithful through all of it.",
  },
  {
    question: "How do I know if I should leave my church?",
    answer:
      "Look for a pattern, not a single problem. One sermon or one event that bothered you is not usually a reason to leave. A pattern you cannot raise or talk about is worth taking seriously. Our free guide, Should You Leave Your Church?, walks through three signs we saw, the questions to ask before you decide, how to tell if a church is controlling, and how to leave well if you do.",
  },
  {
    question: "What does the Bible say about tithing?",
    answer:
      "We have a free three-part study that looks at the passages in their context and builds in order. It starts with the question of whether tithing is biblical, then looks at the widow's mite in context, then answers common arguments about whether tithing is required.",
  },
  {
    question: "Where can I watch the videos?",
    answer:
      "On the Faith Journey with The Warthens YouTube channel. Many of the articles and guides on this page have a matching video, and you can subscribe so you do not miss a new one.",
  },
  {
    question: "Are the studies and articles free?",
    answer:
      "Yes. The articles, studies and lessons on Faith Journey are free to read, and you can sign up for an occasional note from us if you would like to hear when something new is added.",
  },
  {
    question: "Is there a community for women in Faith Journey?",
    answer:
      "Yes. Women Who Seek is a women's community, hosted by Atiya Warthen, open to any woman wherever she is in her journey with Jesus.",
  },
];

// How we approach it.
const faithPoints = [
  {
    icon: "eye" as IconName,
    title: "Question what looks counterfeit",
    body: "We are willing to question anything that looks or feels counterfeit, and we ask you to test what we say against Scripture too.",
  },
  {
    icon: "chat" as IconName,
    title: "Share what we are learning",
    body: "Lovingly and faithfully, we share what we are learning within our own sphere and beyond, toward the freedom that only truth brings.",
  },
  {
    icon: "compass" as IconName,
    title: "Where it comes from",
    body: "Our own experience serving in local church leadership, and later deconstructing what we thought faith was supposed to look like. God met us faithfully through all of it.",
  },
];

const readingCount = shelves.reduce((sum, shelf) => sum + shelf.items.length, 0);

export default function FaithJourneyPage() {
  const site = "https://thewarthens.com";
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "The Warthens", item: site },
      { "@type": "ListItem", position: 2, name: "Faith Journey", item: `${site}/faith` },
    ],
  };

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${site}/faith#page`,
    url: `${site}/faith`,
    name: title,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": `${site}/#website` },
    about: ["Bible study", "Christian faith", "Church leadership", "Tithing"],
    author: [{ "@id": `${site}/about#juston` }, { "@id": `${site}/about#atiya` }],
  };

  const readingListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Faith Journey reading library",
    itemListElement: shelves
      .flatMap((shelf) => shelf.items)
      .map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.title, url: `${site}${item.href}` })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className={`${newsreader.variable} sol-light overflow-x-clip bg-sol-paper text-sol-ink`}>
      {[breadcrumbJsonLd, collectionJsonLd, faqJsonLd, readingListJsonLd].map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}

      {/* ------------------------------------------------ hero: who this is, and the newest video */}
      <header className="sol-night relative isolate overflow-hidden bg-sol-paper text-sol-ink" style={heroBackground}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-14 pt-12 sm:pt-16 lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:pb-20 lg:pt-20">
          <div className="text-center lg:text-left">
            <p className={`inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 ${eyebrow} text-sol-spark`}>
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-sol-spark" />
              Faith Journey with The Warthens
            </p>
            <h1 className="text-balance mt-6 font-sol text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Learning, understanding, and living out{" "}
              <span className="bg-gradient-to-r from-sol-spark via-[#ffe6a6] to-sol-spark bg-clip-text text-transparent">God&apos;s wisdom</span>
              , through faith, by His grace
            </h1>
            <p className="text-balance mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl lg:mx-0">
              Free Bible studies, honest questions about church, and our story of why we believe in Jesus. We ask you to test everything, including what we say, against Scripture.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href="#start"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-sol-spark px-6 py-3 text-base font-semibold text-[#0b0d22] shadow-lg shadow-black/30 transition-transform hover:-translate-y-0.5"
              >
                Start here <Icon name="arrow" className="h-4 w-4" />
              </a>
              <a
                href={FAITH_SUBSCRIBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Icon name="play" className="h-4 w-4" /> Subscribe on YouTube
              </a>
            </div>
            <ul className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/65 lg:justify-start">
              {["Free to read", "Scripture first", `${readingCount} articles, studies and lessons`].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <Icon name="check" className="h-4 w-4 text-sol-spark" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div aria-hidden className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-sol-violet/45 via-transparent to-sol-spark/30 blur-2xl" />
            <div className="relative">
              <p className={`mb-3 flex items-center gap-2 ${eyebrow} text-sol-spark`}>
                <span aria-hidden className="h-2 w-2 animate-pulse rounded-full bg-rose-400" />
                Our newest video
              </p>
              <div className="overflow-hidden rounded-3xl border border-white/20 bg-black shadow-2xl shadow-black/50 ring-1 ring-white/10">
                <div className="aspect-video w-full">
                  <YouTubeFacade videoId={LC_VIDEO_ID} title={LC_VIDEO_TITLE} poster={LC_THUMB} alt={LC_THUMB_ALT} />
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <p className="font-sol text-lg font-semibold leading-snug text-white">{LC_VIDEO_TITLE}</p>
                <Link href={LC_PATH} className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-sol-spark hover:underline">
                  Read the full guide <Icon name="arrow" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <SectionNav items={navItems} />

      {/* ------------------------------------------------ start here: six doors */}
      <section id="start" className="scroll-mt-32 px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className={`${eyebrow} text-center text-sol-violet`}>Start here</p>
            <h2 className={`${h2} mt-3 text-center`}>What are you looking for today?</h2>
            <p className="text-balance mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-sol-muted">
              Pick whatever fits where you are. Each one goes straight to the right place.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doors.map((d, i) => {
              const t = tones[d.tone];
              return (
                <li key={d.href}>
                  <Reveal className="h-full" delay={(i % 3) * 60}>
                    <Link
                      href={d.href}
                      className={`group flex h-full flex-col rounded-3xl border border-sol-line bg-sol-card p-6 shadow-lg shadow-sol-ink/[0.05] transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-sol-ink/10 ${t.hover}`}
                    >
                      <span className={`grid h-12 w-12 place-items-center rounded-2xl text-white shadow-md ${t.solid}`}>
                        <Icon name={d.icon} className="h-6 w-6" />
                      </span>
                      <span className="mt-5 font-sol text-2xl font-semibold leading-snug text-sol-ink">{d.title}</span>
                      <span className="mt-2 flex-1 text-base leading-relaxed text-sol-muted">{d.text}</span>
                      <span className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${t.text}`}>
                        {d.go}
                        <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ our story */}
      <section id="story" className="scroll-mt-32 bg-gradient-to-b from-sol-violet/[0.06] to-transparent px-6 pb-16 pt-8 sm:pb-24">
        <Reveal className="mx-auto max-w-6xl">
          <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-sol-violet/20 bg-sol-card p-5 shadow-2xl shadow-sol-ink/10 sm:p-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:p-10">
            <Link href={pinnedVideo.href} className="group relative block aspect-video overflow-hidden rounded-2xl bg-black shadow-xl shadow-sol-ink/20" aria-label={`${pinnedVideo.title}: ${pinnedVideo.cta}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${pinnedVideo.id}/maxresdefault.jpg`} alt={pinnedVideo.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <span aria-hidden className="absolute inset-0 grid place-items-center bg-black/10 transition-colors group-hover:bg-black/20">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 shadow-xl shadow-black/40 transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
                  <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 text-[#0b0d22] sm:h-9 sm:w-9" fill="currentColor">
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                  </svg>
                </span>
              </span>
            </Link>
            <div>
              <p className={`${eyebrow} text-sol-violet`}>Our story of faith</p>
              <h2 className="text-balance mt-3 font-sol text-3xl font-semibold leading-tight tracking-tight text-sol-ink sm:text-4xl">{pinnedVideo.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-sol-muted">{pinnedVideo.blurb}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link href={pinnedVideo.href} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-sol-primary px-6 py-3 text-sm font-semibold text-sol-on-primary shadow-lg shadow-sol-violet/25 transition-transform hover:-translate-y-0.5">
                  {pinnedVideo.cta} <Icon name="arrow" className="h-4 w-4" />
                </Link>
                <a
                  href={FAITH_SUBSCRIBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-sol-line px-6 py-3 text-sm font-semibold text-sol-ink transition-colors hover:border-sol-violet/50 hover:text-sol-violet"
                >
                  <Icon name="play" className="h-4 w-4" /> Subscribe on YouTube
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------ the reading library */}
      <section id="writings" className="scroll-mt-32 px-6 pb-8 pt-4">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className={`${eyebrow} text-center text-sol-violet`}>The reading library</p>
            <h2 className={`${h2} mt-3 text-center`}>Everything to read, by topic</h2>
            <p className="text-balance mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-sol-muted">
              {readingCount} articles, studies, lessons and places to grow, arranged in {shelves.length} topics. All free to read.
            </p>
          </Reveal>
          <nav aria-label="Reading topics" className="mt-8">
            <ul className="flex flex-wrap justify-center gap-2.5">
              {shelves.map((shelf, i) => (
                <li key={shelf.id}>
                  <a
                    href={`#${shelf.id}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sol-line bg-sol-card px-4 py-2 text-sm font-semibold text-sol-ink shadow-sm transition-colors hover:border-sol-violet/50 hover:text-sol-violet"
                  >
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-sol-violet/10 text-xs font-bold text-sol-violet">{i + 1}</span>
                    {shelf.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-14 space-y-14">
            {shelves.map((shelf, i) => (
              <Reveal key={shelf.id}>
                <ReadingShelf shelf={shelf} number={i + 1} accent={shelfAccents[i % shelfAccents.length]} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ about us, and how we approach this */}
      <section id="about" className="sol-night scroll-mt-32 bg-sol-paper px-6 py-20 text-sol-ink sm:py-28" style={heroBackground}>
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <div className="flex -space-x-4">
                <span className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-[#15163f] bg-sol-paper shadow-xl sm:h-28 sm:w-28">
                  <Image src="/team/juston.jpg" alt="Juston Warthen" fill sizes="112px" className="object-cover object-top" />
                </span>
                <span className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-[#15163f] bg-sol-paper shadow-xl sm:h-28 sm:w-28">
                  <Image src="/team/atiya.png" alt="Atiya Warthen" fill sizes="112px" className="object-cover object-top" />
                </span>
              </div>
              <p className={`${eyebrow} mt-6 text-sol-spark`}>About Faith Journey</p>
              <h2 className="text-balance mt-3 font-sol text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
                Hi, we are Juston and Atiya
              </h2>
              <p className="text-balance mt-5 text-lg leading-relaxed text-white/80 sm:text-xl">
                We don&apos;t believe in adopting whatever culture hands us unless it&apos;s actually rooted in biblical, theological truth. Read it for yourself, and test it.
              </p>
              <Link href="/about" className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sol-spark hover:underline">
                More about us <Icon name="arrow" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {faithPoints.map((p, i) => (
              <li key={p.title}>
                <Reveal className="h-full" delay={i * 70}>
                  <div className="h-full rounded-3xl border border-white/15 bg-white/[0.05] p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sol-spark/15 text-sol-spark">
                      <Icon name={p.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-sol text-xl font-semibold leading-snug text-white">{p.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-white/75">{p.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ quick answers */}
      <section id="faq" className="scroll-mt-32 bg-gradient-to-b from-sol-violet/[0.06] to-transparent px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className={`${eyebrow} text-center text-sol-violet`}>Quick answers</p>
            <h2 className={`${h2} mt-3 text-center`}>Questions people ask</h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {faq.map((f, i) => (
              <details key={f.question} open={i === 0} className="group rounded-2xl border border-sol-line bg-sol-card shadow-md shadow-sol-ink/[0.04] transition-shadow open:shadow-xl open:shadow-sol-violet/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold text-sol-ink sm:px-7 sm:py-5 [&::-webkit-details-marker]:hidden">
                  <span className="text-lg leading-snug sm:text-xl">{f.question}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sol-violet/10 text-sol-violet transition-transform group-open:rotate-45">
                    <Icon name="plus" className="h-4 w-4" />
                  </span>
                </summary>
                <p className="px-5 pb-5 text-base leading-relaxed text-sol-ink/85 sm:px-7 sm:pb-6 sm:text-lg">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ stay in touch, subscribe, and the other half of the site */}
      <section className="px-6 pb-8">
        <Reveal className="mx-auto max-w-3xl">
          <div className="theme-light overflow-hidden rounded-3xl">
            <StayInTouch from="faith" />
          </div>
        </Reveal>
      </section>

      <section className="px-6 pb-20 sm:pb-24">
        <Reveal className="mx-auto max-w-3xl">
          <Link
            href="/tech"
            className="group flex items-center justify-between gap-4 rounded-3xl border border-sol-sky/25 bg-gradient-to-br from-sol-card to-sol-sky/[0.08] p-6 shadow-lg shadow-sol-ink/[0.05] transition-all hover:-translate-y-1 hover:border-sol-sky/50 hover:shadow-xl"
          >
            <div>
              <p className={`${eyebrow} text-sol-sky`}>Also on this site</p>
              <p className="mt-1.5 font-sol text-2xl font-semibold text-sol-ink">Tech Journey</p>
              <p className="mt-1 text-base text-sol-muted">Real steps for a career change into tech, alongside the faith side.</p>
            </div>
            <Icon name="arrow" className="h-5 w-5 shrink-0 text-sol-sky transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
