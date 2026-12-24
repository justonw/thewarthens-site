import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, getGuide } from "@/lib/guides";
import { getStartHereForPath } from "@/lib/start-here";
import { searchTitle, techGuideSeo } from "@/lib/seo";
import ConnectCard from "@/components/ConnectCard";
import Reveal from "@/components/Reveal";
import CoachingCallout from "@/components/coaching/CoachingCallout";
import SourcesToggle from "@/components/SourcesToggle";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const seo = techGuideSeo[guide.slug];
  const title = seo?.title ?? guide.title;
  const description = seo?.description ?? guide.dek;
  return {
    title: { absolute: searchTitle(title) },
    description,
    alternates: { canonical: `/tech/guides/${guide.slug}` },
    openGraph: { title, description, url: `/tech/guides/${guide.slug}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-10">
      <Reveal>
        <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>
        <div className="mt-5">{children}</div>
      </Reveal>
    </section>
  );
}

// A source line: a link to the source's own page when the guide gives one.
function SourceText({ source, url }: { source: string; url?: string }) {
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
      {source}
    </a>
  ) : (
    <>{source}</>
  );
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const startHere = getStartHereForPath(guide.pathId);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Tech Journey", item: "https://thewarthens.com/tech" },
      { "@type": "ListItem", position: 2, name: "Hype vs. Reality", item: "https://thewarthens.com/tech/guides" },
      { "@type": "ListItem", position: 3, name: guide.title, item: `https://thewarthens.com/tech/guides/${guide.slug}` },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.dek,
    author: { "@type": "Organization", name: "The Warthens", alternateName: "Tech Journey" },
    publisher: {
      "@type": "Organization",
      name: "The Warthens",
      logo: { "@type": "ImageObject", url: "https://thewarthens.com/brand/icon-square.png" },
    },
    mainEntityOfPage: `https://thewarthens.com/tech/guides/${guide.slug}`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map((f) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="border-b border-border-subtle/60 bg-background-elevated/30">
        <div className="mx-auto max-w-3xl px-6 py-3 text-sm text-foreground-muted">
          <Link href="/tech" className="hover:text-foreground">
            Tech Journey
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Hype vs. Reality</span>
        </div>
      </div>

      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(50% 40% at 20% 0%, rgba(56,189,248,0.14), transparent)",
          }}
        />
        <Reveal className="mx-auto max-w-3xl px-6 pt-14 pb-10 sm:pt-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Hype vs. Reality &middot; Updated {guide.updated}
          </p>
          <h1 className="text-balance mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-foreground-muted">
            {guide.dek}
          </p>
          <div>
          <a href="#ask" data-track="hero-ask" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-purple-800 underline decoration-purple-300 underline-offset-4">
            Have a question about this? Ask us
          </a>
          </div>
          {startHere && (
            <Link
              href={`/tech/start-here/${startHere.slug}`}
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-foreground-muted underline decoration-border-subtle underline-offset-4 hover:text-foreground"
            >
              Ready to actually start? Free step-by-step path
              <span aria-hidden>→</span>
            </Link>
          )}
        </Reveal>
      </section>

      {guide.shortAnswer && (
        <section className="mx-auto max-w-3xl px-6 pb-4">
          <div className="rounded-3xl border border-blue-500/30 bg-blue-500/5 p-6 sm:p-8">
            <h2 className="text-xl font-semibold sm:text-2xl">{guide.shortAnswer.heading}</h2>
            <p className="mt-3 text-base">{guide.shortAnswer.text}</p>
          </div>
        </section>
      )}

      {guide.pairs && (
        <section className="mx-auto max-w-3xl px-6 py-10">
          <Reveal>
            <h2 className="text-xl font-semibold sm:text-2xl">Hype vs. Reality, one expectation at a time</h2>
            {guide.hypeIntro && <p className="mt-2 text-sm text-foreground-muted">{guide.hypeIntro}</p>}
          </Reveal>
          <div className="mt-8 space-y-14">
            {guide.pairs.map((pair, n) => {
              const hype = guide.hype[pair.hype];
              return (
                <Reveal key={n}>
                  <div id={`pair-${n + 1}`} className="scroll-mt-24">
                    <div className="rounded-2xl border border-border-subtle bg-background-elevated p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                        The hype &middot; {n + 1} of {guide.pairs?.length}
                      </p>
                      <p className="mt-2 text-base">{hype.text}</p>
                      {hype.source && (
                        <p className="mt-2 text-xs font-semibold text-foreground-muted">
                          Source: <SourceText source={hype.source} url={hype.url} />
                        </p>
                      )}
                    </div>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-blue-600">The reality</p>
                    <ul className="mt-3 space-y-3">
                      {pair.reality.map((ri) => {
                        const point = guide.realityData[ri];
                        return (
                          <li key={ri} className="rounded-2xl border border-blue-500/20 bg-background-elevated p-4">
                            <p className="text-sm">{point.text}</p>
                            {point.source && (
                              <p className="mt-2 text-xs font-semibold text-blue-600">
                                Source: <SourceText source={point.source} url={point.url} />
                              </p>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                    {pair.voices && pair.voices.length > 0 && (
                      <div className="mt-4 space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">What people are posting</p>
                        {pair.voices.map((vi) => {
                          const v = guide.voices[vi];
                          return (
                            <blockquote key={vi} className="rounded-2xl border-l-4 border-blue-500/40 bg-background-elevated p-5">
                              <p className="text-sm italic text-foreground">&ldquo;{v.quote}&rdquo;</p>
                              <p className="mt-2 text-xs font-semibold text-foreground-muted">
                                <SourceText source={v.source} url={v.url} />
                              </p>
                            </blockquote>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {!guide.pairs && (
        <>
      <Section title="The Hype">
        <p className="mb-4 text-sm text-foreground-muted">
          {guide.hypeIntro ?? "What course and training marketing in this space typically says."}
        </p>
        <ul className="space-y-3">
          {guide.hype.map((point, i) => (
            <li
              key={i}
              className="rounded-2xl border border-border-subtle bg-background-elevated p-4"
            >
              <p className="text-sm">{point.text}</p>
              {point.source && (
                <p className="mt-2 text-xs font-semibold text-foreground-muted">
                  Source: <SourceText source={point.source} url={point.url} />
                </p>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="The Reality: The Data">
        <ul className="space-y-3">
          {guide.realityData.map((point, i) => (
            <li
              key={i}
              className="rounded-2xl border border-border-subtle bg-background-elevated p-4"
            >
              <p className="text-sm">{point.text}</p>
              {point.source && (
                <p className="mt-2 text-xs font-semibold text-blue-600">
                  Source: <SourceText source={point.source} url={point.url} />
                </p>
              )}
            </li>
          ))}
        </ul>
      </Section>
        </>
      )}

      <section className="mx-auto max-w-3xl px-6 py-10">
        <Reveal className="rounded-3xl border border-blue-500/30 bg-blue-500/5 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            The AI Factor
          </p>
          <h2 className="mt-2 text-xl font-semibold sm:text-2xl">
            How AI is actually changing this path
          </h2>
          <p className="mt-3 text-sm text-foreground-muted">{guide.aiAngle.intro}</p>
          <ul className="mt-5 space-y-3">
            {guide.aiAngle.points.map((point, i) => (
              <li key={i} className="rounded-2xl border border-blue-500/20 bg-background p-4">
                <p className="text-sm">{point.text}</p>
                {point.source && (
                  <p className="mt-2 text-xs font-semibold text-blue-600">
                    Source: <SourceText source={point.source} url={point.url} />
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {!guide.pairs && (
        <>
      {guide.voices.length > 0 && (
      <Section title="Real Voices">
        <div className="space-y-4">
          {guide.voices.map((v, i) => (
            <blockquote
              key={i}
              className="rounded-2xl border-l-4 border-blue-500/40 bg-background-elevated p-5"
            >
              <p className="text-sm italic text-foreground">&ldquo;{v.quote}&rdquo;</p>
              <p className="mt-2 text-xs font-semibold text-foreground-muted">
                <SourceText source={v.source} url={v.url} />
              </p>
            </blockquote>
          ))}
        </div>
      </Section>
      )}
        </>
      )}

      <Section title="Our Honest Take">
        <div className="space-y-4">
          {guide.synthesis.map((p, i) => (
            <p key={i} className="text-foreground-muted">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border-subtle bg-background-elevated p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Worth it if
            </p>
            <ul className="mt-3 space-y-2 text-sm text-foreground-muted">
              {guide.forWhom.map((item, i) => (
                <li key={i}>&bull; {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-background-elevated p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">
              Look elsewhere first if
            </p>
            <ul className="mt-3 space-y-2 text-sm text-foreground-muted">
              {guide.notForWhom.map((item, i) => (
                <li key={i}>&bull; {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {startHere && startHere.paidLinks.length > 0 && (
        <section className="mx-auto max-w-3xl px-6 pb-10">
          <Reveal className="rounded-3xl border border-border-subtle bg-background-elevated p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              If You Want Structure On Top Of The Basics
            </p>
            <p className="mt-3 text-sm text-foreground-muted">{startHere.paidNote}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {startHere.paidLinks.map((link) => (
                <a
                  key={`${link.href}|${link.label}`}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
                >
                  {link.label}
                  <span aria-hidden>→</span>
                </a>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      <Section title="Quick Answers">
        <div className="space-y-3">
          {guide.faq.map((f, i) => (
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
      </Section>

      <Section title="Compare another tech path">
        <ul className="space-y-2">
          {guides
            .filter((g) => g.slug !== guide.slug)
            .map((g) => (
              <li key={g.slug}>
                <Link href={`/tech/guides/${g.slug}`} className="underline underline-offset-4">
                  {techGuideSeo[g.slug]?.title ?? g.title}
                </Link>
              </li>
            ))}
        </ul>
      </Section>

      <section className="mx-auto max-w-3xl px-6 pb-10">
        <Reveal>
          <SourcesToggle sources={guide.sources} />
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-10">
        <Reveal>
          <CoachingCallout from={`guide-${guide.slug}`} />
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-10">
        <ConnectCard body="Ask us about this path, or talk your situation through." />
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-20">
        <Reveal className="flex flex-col items-center gap-4 rounded-3xl border border-border-subtle bg-background-elevated p-6 text-center sm:p-8">
          <p className="text-sm text-foreground-muted">
            Ready to see where you fit, with real numbers either way?
          </p>
          <Link
            href="/tech/career-quiz"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            Take the free career-path quiz
            <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
