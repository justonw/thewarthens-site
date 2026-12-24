import type { Metadata } from "next";
import Link from "next/link";
import { freeResources, techSections } from "@/lib/tech-links";
import { guides } from "@/lib/guides";
import { startHereGuides } from "@/lib/start-here";
import FoldOnPhone from "@/components/FoldOnPhone";
import Reveal from "@/components/Reveal";
import AskBox from "@/components/AskBox";
import TechHero from "@/components/TechHero";
import TechRail from "@/components/TechRail";
import CareerQuiz from "@/components/CareerQuiz";
import IncomeSnapshot from "@/components/IncomeSnapshot";
import JobTracker from "@/components/JobTracker";
import StarterChecklist from "@/components/StarterChecklist";
import EmailGatedDownload from "@/components/EmailGatedDownload";
import CourseSection from "@/components/CourseSection";
import ResumeBuilderCallout from "@/components/ResumeBuilderCallout";
import CoachingCallout from "@/components/coaching/CoachingCallout";
import ThisWeekCard from "@/components/ThisWeekCard";

const title = "Career Change to Tech: Free Quiz, Pay Data & Guides";
const description =
  "Switching careers to tech? Take the free 2-minute career quiz, see real 2026 pay data, and read honest Hype vs. Reality guides. No degree needed for most paths.";

const videoThumbnail = "https://img.youtube.com/vi/gQjj5E4SIlI/maxresdefault.jpg";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "career change to tech",
    "tech career pivot",
    "is it too late to switch careers to tech",
    "career change no experience no degree",
    "is tech sales worth it",
    "is software engineering still a good career",
    "coding bootcamp worth it",
    "tech journey warthen",
  ],
  alternates: { canonical: "/tech" },
  openGraph: {
    title,
    description,
    url: "/tech",
    images: [
      {
        url: videoThumbnail,
        width: 1280,
        height: 720,
        alt: "We Got It Wrong as Tech Influencers - Here's What We Missed",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [videoThumbnail],
  },
};

// Each Start Here path gets its own accent color so the four read as clearly different.
const startHereAccents = [
  "border-blue-500",
  "border-violet-500",
  "border-emerald-500",
  "border-amber-500",
];

const quickNav = [
  { href: "#quiz", label: "Find Your Path" },
  { href: "#pay", label: "See the Pay" },
  { href: "#guides", label: "Hype vs. Reality" },
  { href: "#start-here", label: "Start Here" },
  { href: "#get-hired", label: "Get Hired" },
  { href: "/tech/coaching", label: "1:1 Coaching" },
];

// A numbered heading, so the page reads as one path: find it, check it, start, get hired, go further.
function StepHeader({ n, label, title, text }: { n: number; label: string; title: string; text?: string }) {
  return (
    <div className="text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 py-1 pl-1.5 pr-3.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
        <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-blue-600 text-xs font-bold text-white">
          {n}
        </span>
        {label}
      </span>
      <h2 className="text-balance mx-auto mt-4 max-w-3xl text-2xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="text-balance mx-auto mt-3 max-w-2xl text-foreground-muted">{text}</p>}
    </div>
  );
}

const hubFaq = [
  {
    question: "How do I change careers into tech with no experience or degree?",
    answer:
      "Take the free career quiz to see which path fits how you work, then use that path's free Start Here guide before spending a dollar on any course. Most of the paths on this page, tech sales, IT, cybersecurity, coding, and the trades, don't require a degree, they require transferable skills and a real search.",
  },
  {
    question: "What tech career pays the most for beginners in 2026?",
    answer:
      "Based on the entry-level ranges in our Income Snapshot, IT & Cybersecurity ($78K-$100K) and Data Analytics ($85K-$100K) currently show the highest entry-level ranges, with Software Engineering ($60K-$75K) and Skilled Trades ($60K-$80K) close behind. Ranges vary by location and employer, and none of these are guarantees.",
  },
  {
    question: "Is it too late to switch careers to tech?",
    answer:
      "No, but the on-ramp looks different than it did a few years ago. Our Hype vs. Reality guides break down what's actually changed for tech sales, software engineering, and cybersecurity, so you can go in with realistic timelines instead of outdated marketing claims.",
  },
  {
    question: "How much does it cost to start a career in tech?",
    answer:
      "It can cost nothing to start. Every path's Start Here guide is a free, step-by-step way to test whether a field fits you before you consider a paid course or bootcamp. Paying only makes sense later, once you want a structured program and community on top of what you've already learned for free.",
  },
];

export default function TechJourneyPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "The Warthens", item: "https://thewarthens.com" },
      { "@type": "ListItem", position: 2, name: "Tech Journey", item: "https://thewarthens.com/tech" },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: hubFaq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <TechHero />
      <TechRail items={quickNav} watchId="tech-jump" />

      <div id="tech-jump" className="z-40 border-y border-border-subtle bg-background/95 backdrop-blur md:sticky md:top-16 xl:static">
        <nav
          aria-label="Page sections"
          className="mx-auto flex max-w-6xl flex-nowrap items-center gap-2 overflow-x-auto px-6 py-3 [-ms-overflow-style:none] [scrollbar-width:none] lg:flex-wrap lg:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-foreground-muted">
            Jump to
          </span>
          {quickNav.map((item) => {
            const className =
              "shrink-0 whitespace-nowrap rounded-full border border-border-subtle bg-background-elevated px-3.5 py-1.5 text-sm font-semibold text-foreground transition-colors hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-700";
            // In-page anchors use <a>; the coaching page is a separate route, so it uses <Link>.
            return item.href.startsWith("#") ? (
              <a key={item.href} href={item.href} className={className}>
                {item.label}
              </a>
            ) : (
              <Link key={item.href} href={`${item.href}?from=tech-hub`} className={className}>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <section id="quiz" className="scroll-mt-32 bg-gradient-to-b from-blue-500/[0.07] to-transparent px-6 pb-16 pt-14 sm:pt-20">
        <Reveal className="mx-auto max-w-3xl">
          <StepHeader
            n={1}
            label="Find your path"
            title="Not sure where to start? Take the 2-minute quiz"
            text="It looks at how you like to work, what's pulling you toward a change, and your pace. There's no wrong answer."
          />
          <div className="mt-8">
            <CareerQuiz />
          </div>
          <p className="mt-4 text-center text-sm text-foreground-muted">
            Want to share it? Here is the{" "}
            <Link href="/tech/career-quiz" className="font-semibold text-blue-700 underline underline-offset-4">free tech career quiz</Link>{" "}
            on its own page.
          </p>
        </Reveal>
      </section>

      <section id="ask" className="mx-auto max-w-3xl scroll-mt-32 px-6 pb-16">
        <AskBox heading="Not sure which path fits you? Ask us." intro="Ask a question, talk through your situation, or tell us what you want us to cover." />
      </section>

      <section id="pay" className="mx-auto max-w-3xl scroll-mt-32 px-6 pb-16 pt-6">
        <Reveal>
          <StepHeader n={2} label="See the pay" title="What each path pays, in real numbers" text="Entry-level ranges for 2026. Ranges vary by location and employer, and none of these are guarantees." />
          <div className="mt-8">
            <IncomeSnapshot />
          </div>
        </Reveal>
      </section>

      <section id="guides" className="mx-auto max-w-5xl scroll-mt-32 px-6 pb-16">
        <Reveal>
          <StepHeader
            n={3}
            label="Hype vs. Reality"
            title="What course marketing says, versus what the data and real people say"
            text="We researched what training programs, including our own partners, claim about these paths, then checked it against real labor data and accounts from people actually doing the job."
          />
          <div className="mx-auto mt-8 max-w-2xl overflow-hidden rounded-3xl border border-border-subtle shadow-xl shadow-blue-950/10">
            <div className="aspect-video w-full">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/gQjj5E4SIlI"
                title="We Got It Wrong as Tech Influencers - Here's What We Missed"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-foreground-muted">
            We Got It Wrong as Tech Influencers, Here&apos;s What We Missed,
            a transparent look at what we thought we knew but didn&apos;t.
          </p>
          <div className="-mx-6 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/tech/guides/${guide.slug}`}
                className="group flex w-[80%] shrink-0 snap-start flex-col justify-between rounded-3xl sm:w-auto border border-border-subtle bg-background-elevated p-6 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-950/5"
              >
                <div>
                  <p className="font-semibold">{guide.title}</p>
                  <p className="mt-2 text-sm text-foreground-muted">{guide.dek}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                  Read the guide
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-6">
            <Link href="/tech/guides" className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-600 hover:text-blue-700">
              See all Hype vs. Reality guides →
            </Link>
          </p>
        </Reveal>
      </section>

      <section
        id="start-here"
        className="relative mb-16 scroll-mt-32 overflow-hidden text-white"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 0%, rgba(56,189,248,0.35), transparent 45%), radial-gradient(circle at 92% 100%, rgba(167,139,250,0.4), transparent 45%), linear-gradient(135deg, #1d4ed8, #4338ca 55%, #6d28d9)",
        }}
      >
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <Reveal className="text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 py-1 pl-1.5 pr-3.5 text-xs font-semibold uppercase tracking-wider text-sky-100">
              <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-white text-xs font-bold text-blue-700">
                4
              </span>
              Start Here
            </p>
            <h2 className="text-balance mt-2 text-2xl font-semibold sm:text-4xl">
              Step-by-step paths to actually start learning
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-blue-100">
              Concrete first steps for four paths, including real video from
              people actually doing the job, what the work is really like,
              and where a paid program can take you further when you&apos;re
              ready.
            </p>
          </Reveal>
          <div className="-mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0">
            {startHereGuides.map((g, i) => (
              <Reveal key={g.slug} delay={Math.min(i, 3) * 60} className="w-[80%] shrink-0 snap-start sm:w-auto">
                <Link
                  href={`/tech/start-here/${g.slug}`}
                  className={`group flex h-full flex-col justify-between rounded-3xl border-t-4 ${startHereAccents[i % startHereAccents.length]} bg-white p-6 text-foreground shadow-xl shadow-black/15 transition-transform hover:-translate-y-1`}
                >
                  <div>
                    <span className="text-sm font-semibold tabular-nums text-foreground-muted/60">
                      0{i + 1}
                    </span>
                    <p className="mt-2 text-lg font-semibold">{g.title}</p>
                    <p className="mt-2 text-sm text-foreground-muted">{g.dek}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                    Start here
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link href="/tech/start-here" className="inline-flex min-h-11 items-center text-sm font-semibold text-sky-100 underline underline-offset-4 hover:text-white">
              See all step-by-step paths →
            </Link>
          </p>
        </div>
      </section>

      <section id="learn" className="mx-auto max-w-5xl scroll-mt-32 px-6 pb-4">
        <p className="mb-4 text-center text-sm text-foreground-muted">
          Would you rather start from what you want?{" "}
          <Link href="/careers" className="font-semibold text-blue-600 underline underline-offset-2 hover:text-blue-700">
            Pick your goal on the Careers page
          </Link>
          .
        </p>
        <Reveal>
          <CourseSection
            title={freeResources.title}
            links={freeResources.links}
            defaultOpen
          />
        </Reveal>
      </section>

      <section className="mx-auto max-w-5xl space-y-4 px-6 pb-16">
        {techSections.map((section, i) => (
          <Reveal key={section.title} delay={Math.min(i, 3) * 60}>
            <CourseSection
              title={section.title}
              note={section.note}
              links={section.links}
            />
          </Reveal>
        ))}
      </section>

      <section id="get-hired" className="scroll-mt-32 bg-gradient-to-b from-blue-500/[0.07] to-transparent px-6 pb-12 pt-14 sm:pt-20">
        <Reveal className="mx-auto max-w-3xl">
          <StepHeader
            n={5}
            label="Get hired"
            title="Once you're applying, stay organized"
            text="A resume tailored to each job, an interactive checklist, and a tracker for every application and follow-up. Use the live versions right here, or get both as files sent to your inbox."
          />
          <div className="mt-8">
            <ResumeBuilderCallout />
          </div>
          <p className="mt-5 text-center">
            <a href="#toolkit" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
              Or get the printable toolkit ↓
            </a>
          </p>
        </Reveal>
      </section>

      <section id="checklist" className="mx-auto max-w-3xl scroll-mt-32 px-6 pb-16">
        <Reveal>
          <FoldOnPhone id="checklist" title="Resume and LinkedIn checklist" hint="Check things off as you go. Tap to open.">
            <StarterChecklist />
          </FoldOnPhone>
        </Reveal>
      </section>

      <section id="tracker" className="mx-auto max-w-3xl scroll-mt-32 px-6 pb-16">
        <Reveal>
          <JobTracker />
        </Reveal>
      </section>

      <section id="toolkit" className="mx-auto max-w-3xl scroll-mt-32 px-6 pb-16">
        <Reveal>
          <EmailGatedDownload
            resourceId="job-search-toolkit"
            eyebrow="Free Download"
            title="Get the Printable PDF & Spreadsheet Versions"
            description="You just used the interactive checklist and tracker above. Prefer an offline copy? We'll email you the resume & LinkedIn checklist as a PDF and the job tracker as an editable spreadsheet (XLSX), so you can print it, fill it out by hand, or customize it in Excel or Google Sheets."
            files={[
              { label: "Resume Checklist (PDF)", href: "/downloads/career-changer-starter-kit.pdf" },
              { label: "Tracker (XLSX)", href: "/downloads/job-search-tracker.xlsx" },
            ]}
            ctaLabel="Email Me Both"
          />
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16 pt-6">
        <Reveal>
          <StepHeader n={6} label="Go further" title="Want someone in your corner?" />
          <div className="mt-8">
            <CoachingCallout from="tech-hub" />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <Reveal>
          <ThisWeekCard />
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <Reveal>
          <h2 className="text-balance text-center text-2xl font-semibold tracking-tight sm:text-3xl">Quick Answers</h2>
          <div className="mt-5 space-y-3">
            {hubFaq.map((f, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-border-subtle bg-background-elevated"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 font-semibold">
                  {f.question}
                  <span
                    aria-hidden
                    className="shrink-0 text-sm text-foreground-muted transition-transform group-open:rotate-180"
                  >
                    ⌄
                  </span>
                </summary>
                <p className="px-5 pb-5 text-sm text-foreground-muted">{f.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <Reveal>
          <Link
            href="/faith"
            className="group flex items-center justify-between gap-4 rounded-3xl border border-border-subtle bg-background-elevated p-6 text-left transition-all hover:-translate-y-0.5 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-950/5"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-purple-600">
                Also On This Site
              </p>
              <p className="mt-1 text-lg font-semibold">Faith Journey</p>
              <p className="mt-1 text-sm text-foreground-muted">
                Reliance on God for discovering, understanding, and living
                out truth, alongside the career side.
              </p>
            </div>
            <span
              aria-hidden
              className="shrink-0 text-purple-600 transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-20">
        <p className="text-center text-xs text-foreground-muted">
          Some links provide free content, while others offer paid
          opportunities that provide compensation for us. Some paid
          opportunities also offer you discounts or incentives on their
          platforms.
        </p>
      </section>
    </>
  );
}
