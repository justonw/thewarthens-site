import type { Metadata } from "next";
import Link from "next/link";
import ConnectCard from "@/components/ConnectCard";
import Reveal from "@/components/Reveal";
import { careerGoals, formatEntryPay, programNotes } from "@/lib/careers";
import { guides } from "@/lib/guides";
import { nextStepsFor, type NextStepLink } from "@/lib/next-steps";
import type { PathId } from "@/lib/quiz";

const SITE = "https://thewarthens.com";
const title = "Career Training by Goal: Free Paths and Partner Programs";
const description =
  "Pick your goal, from tech or sales to the trades or business, and see the free path first, real entry-level pay, and the training programs we partner with.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/careers" },
  openGraph: { title, description, url: "/careers", type: "website", images: [{ url: "/careers/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/careers/opengraph-image"] },
};

// The doors at the top: what a person wants, and where it leads on this page or the site.
const doors = [
  { title: "I'm not sure yet", go: "Take the 2-minute quiz", href: "/tech/career-quiz" },
  ...careerGoals.map((g) => ({ title: g.title, go: "See the free path and programs", href: `#${g.id}` })),
  { title: "I'm applying and need interviews", go: "Tailor your resume", href: "#get-interviews" },
  { title: "I want someone in my corner", go: "1:1 coaching", href: "#coaching" },
];

const linkRow =
  "group flex min-h-11 items-center justify-between gap-3 rounded-xl border border-border-subtle bg-background px-4 py-3 text-sm transition-colors hover:border-blue-500/40 hover:bg-background-elevated-2";
const arrow = <span aria-hidden className="text-foreground-muted transition-transform group-hover:translate-x-1 group-hover:text-blue-600">→</span>;

function Rows({ links, kind }: { links: NextStepLink[]; kind: "free" | "partner" | "neutral" }) {
  const rel = kind === "partner" ? "sponsored noopener noreferrer" : "noopener noreferrer";
  return (
    <ul className="space-y-2">
      {links.map((l) => (
        <li key={`${l.href}|${l.label}`}>
          <a href={l.href} target="_blank" rel={rel} className={linkRow}>
            <span>
              <span className="block font-medium">{l.label}</span>
              <span className="block text-xs text-foreground-muted">
                {kind === "free" ? `Free to start, by ${l.by}` : kind === "partner" ? `Partner link, by ${l.by}` : `Neutral source, by ${l.by}`}
              </span>
            </span>
            {arrow}
          </a>
        </li>
      ))}
    </ul>
  );
}

function PathCard({ pathId }: { pathId: PathId }) {
  const steps = nextStepsFor(pathId);
  const path = steps.path;
  if (!path) return null;
  const reality = guides.find((g) => g.pathId === pathId);
  const note = programNotes[pathId];
  return (
    <article className="rounded-3xl border border-border-subtle bg-background-elevated p-6 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-xl font-semibold tracking-tight">{path.title}</h3>
        <p className="text-sm font-semibold text-blue-700">Typical entry-level pay: {formatEntryPay(path.payLow, path.payHigh)}</p>
      </div>
      <p className="mt-3 text-foreground-muted">{path.blurb}</p>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground-muted">Start free</h4>
          <ul className="mt-3 space-y-2">
            {steps.guide ? (
              <li>
                <Link href={steps.guide.href} className={linkRow}>
                  <span>
                    <span className="block font-medium">{steps.guide.label}</span>
                    <span className="block text-xs text-foreground-muted">Free, from us</span>
                  </span>
                  {arrow}
                </Link>
              </li>
            ) : null}
            {reality ? (
              <li>
                <Link href={`/tech/guides/${reality.slug}`} className={linkRow}>
                  <span>
                    <span className="block font-medium">Hype vs. Reality: what to know first</span>
                    <span className="block text-xs text-foreground-muted">Free, from us</span>
                  </span>
                  {arrow}
                </Link>
              </li>
            ) : null}
            {steps.free.map((l) => {
              // A free tool can still be a referral link (Apollo is), so it gets the same label and rel as a partner link.
              const referral = l.href.includes("get.apollo.io");
              return (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel={referral ? "sponsored noopener noreferrer" : "noopener noreferrer"} className={linkRow}>
                    <span>
                      <span className="block font-medium">{l.label}</span>
                      <span className="block text-xs text-foreground-muted">
                        {referral ? `Free to start, partner link, by ${l.by}` : `Free to start, by ${l.by}`}
                      </span>
                    </span>
                    {arrow}
                  </a>
                </li>
              );
            })}
            {!steps.guide && !reality && steps.free.length === 0 ? (
              <li>
                <Link href="/tech/career-quiz" className={linkRow}>
                  <span>
                    <span className="block font-medium">Check the fit with the career quiz</span>
                    <span className="block text-xs text-foreground-muted">Free, from us</span>
                  </span>
                  {arrow}
                </Link>
              </li>
            ) : null}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground-muted">
            {steps.hasPartner ? "When you want structure" : "A neutral place to look"}
          </h4>
          <div className="mt-3">
            <Rows links={steps.programs} kind={steps.hasPartner ? "partner" : "neutral"} />
          </div>
          {note ? <p className="mt-3 text-xs font-semibold text-foreground-muted">{note}</p> : null}
        </div>
      </div>
    </article>
  );
}

export default function CareersPage() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE}/careers#webpage`,
        url: `${SITE}/careers`,
        name: title,
        description,
        dateModified: "2026-12-04",
        isPartOf: { "@id": `${SITE}/#website` },
        breadcrumb: { "@id": `${SITE}/careers#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: careerGoals.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/careers#${g.id}`, name: g.title })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE}/careers#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "The Warthens", item: SITE },
          { "@type": "ListItem", position: 2, name: "Careers", item: `${SITE}/careers` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />

      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(55% 45% at 15% 0%, rgba(56,189,248,0.22), transparent), radial-gradient(45% 40% at 95% 20%, rgba(139,92,246,0.14), transparent)",
          }}
        />
        <div className="mx-auto max-w-4xl px-6 pb-8 pt-12 text-center sm:pt-16">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              Careers · Free to start
            </p>
            <h1 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">What do you want your next job to give you?</h1>
            <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-foreground-muted">
              Pick the goal that sounds like you. Each one starts with what is free, shows real entry-level pay, then lists the training programs we partner with for when you want more structure.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Choose your goal" className="mx-auto max-w-5xl px-6 pb-8">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {doors.map((d) => {
            const className =
              "group flex h-full flex-col justify-between gap-2 rounded-2xl border border-border-subtle bg-background-elevated p-4 text-left sm:min-h-[5.5rem] sm:gap-3 sm:p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/10";
            const inner = (
              <>
                <span className="text-base font-semibold text-foreground">{d.title}</span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                  {d.go}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </>
            );
            return (
              <li key={d.title}>
                {d.href.startsWith("#") ? (
                  <a href={d.href} className={className}>
                    {inner}
                  </a>
                ) : (
                  <Link href={d.href} className={className}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-foreground-muted">
          Some links on this page are partner links. If you sign up through one, we may earn compensation, and some come with a discount for you. We list the free options first, and we only point to programs we would send a friend to.
        </p>
      </section>

      {careerGoals.map((goal) => (
        <section key={goal.id} id={goal.id} aria-labelledby={`${goal.id}-h`} className="mx-auto max-w-5xl scroll-mt-24 px-6 pb-12">
          <Reveal>
            <h2 id={`${goal.id}-h`} className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              {goal.title}
            </h2>
            <p className="mt-2 max-w-3xl text-foreground-muted">{goal.summary}</p>
          </Reveal>
          <div className="mt-6 space-y-5">
            {goal.pathIds.map((id) => (
              <PathCard key={id} pathId={id} />
            ))}
          </div>
        </section>
      ))}

      <section id="get-interviews" aria-labelledby="get-interviews-h" className="mx-auto max-w-5xl scroll-mt-24 px-6 pb-12">
        <Reveal>
          <h2 id="get-interviews-h" className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
            I&apos;m applying and need interviews
          </h2>
          <p className="mt-2 max-w-3xl text-foreground-muted">Our own tools, for whichever field you are going after.</p>
        </Reveal>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          <li>
            <Link href="/resume" className={linkRow}>
              <span>
                <span className="block font-medium">Resume Builder</span>
                <span className="block text-xs text-foreground-muted">Tailor your resume to a specific job</span>
              </span>
              {arrow}
            </Link>
          </li>
          <li>
            <Link href="/resume/keyword-matcher" className={linkRow}>
              <span>
                <span className="block font-medium">Free resume keyword scan</span>
                <span className="block text-xs text-foreground-muted">See which keywords from a posting your resume is missing</span>
              </span>
              {arrow}
            </Link>
          </li>
          <li>
            <Link href="/tech#checklist" className={linkRow}>
              <span>
                <span className="block font-medium">Resume and LinkedIn checklist</span>
                <span className="block text-xs text-foreground-muted">Check things off as you go</span>
              </span>
              {arrow}
            </Link>
          </li>
          <li>
            <Link href="/tech#tracker" className={linkRow}>
              <span>
                <span className="block font-medium">Application tracker</span>
                <span className="block text-xs text-foreground-muted">Keep every application and follow-up in one place</span>
              </span>
              {arrow}
            </Link>
          </li>
        </ul>
      </section>

      <section id="coaching" aria-labelledby="coaching-h" className="mx-auto max-w-5xl scroll-mt-24 px-6 pb-12">
        <div className="rounded-3xl border border-blue-500/30 bg-blue-500/5 p-6 sm:p-8">
          <h2 id="coaching-h" className="text-balance text-2xl font-semibold tracking-tight">
            I want someone in my corner
          </h2>
          <p className="mt-2 max-w-3xl text-foreground-muted">
            Not sure which path fits, or stuck partway through? Book a 1:1 session and talk it through with our team.
          </p>
          <Link href="/tech/coaching" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500">
            See 1:1 coaching
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <ConnectCard body="Ask us about any of these paths, or set up a time to talk. We read every message." />
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-20">
        <p className="text-center text-xs text-foreground-muted">
          Pay ranges are typical entry-level figures from 2026 sources. They vary by place and employer, and none of them are guarantees. Some links provide free content, while others offer paid opportunities that provide compensation for us, and some offer you discounts or incentives on their platforms.
        </p>
      </section>
    </>
  );
}
