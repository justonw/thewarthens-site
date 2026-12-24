import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  faithWritings,
  getFaithWriting,
  categoryLabels,
  type FaithWritingCategory,
} from "@/lib/faith-writings";
import Reveal from "@/components/Reveal";
import ArticleNext from "@/components/faith/ArticleNext";
import { articleSteps } from "@/lib/article-next";
import RaceStatChart from "@/components/RaceStatChart";
import { faithWritingSeo, searchTitle } from "@/lib/seo";

// Writings are dated by month ("August 2026"). Search engines want an ISO date, so keep the precision we really have.
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
function writingDate(date: string): string {
  if (/^\d{4}-\d{2}(-\d{2})?$/.test(date)) return date;
  const m = /^([A-Za-z]+)\s+(\d{4})$/.exec(date.trim());
  const month = m ? MONTHS.indexOf(m[1].toLowerCase()) + 1 : 0;
  return m && month ? `${m[2]}-${String(month).padStart(2, "0")}` : date;
}

// Ties the article author to the named people in the site-wide structured data (see /about).
const authorIds: Record<string, string> = {
  "Juston Warthen": "https://thewarthens.com/about#juston",
  "Atiya Warthen": "https://thewarthens.com/about#atiya",
};

/** Writes `[^id]` as a small numbered link to the matching entry in the article's Sources list. */
function renderInline(text: string, sourceIds: string[] = []) {
  const parts = text.split(/(\[\^[a-z0-9-]+\]|\*\*.+?\*\*|\*.+?\*)/g);
  return parts.map((part, i) => {
    const cite = part.match(/^\[\^([a-z0-9-]+)\]$/);
    if (cite) {
      const n = sourceIds.indexOf(cite[1]) + 1;
      if (n === 0) return null;
      return (
        <sup key={i} className="ml-0.5 text-[0.72em] font-semibold">
          <a
            href={`#src-${cite[1]}`}
            aria-label={`Source ${n}`}
            className="text-purple-700 underline decoration-dotted underline-offset-2 hover:text-purple-900"
          >
            {n}
          </a>
        </sup>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

export function generateStaticParams() {
  return faithWritings.map((w) => ({ category: w.category, slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const writing = getFaithWriting(category, slug);
  if (!writing) return {};
  const seo = faithWritingSeo[writing.slug];
  const title = seo?.title ?? writing.title;
  const description = seo?.description ?? writing.dek;
  return {
    title: { absolute: searchTitle(title) },
    description,
    alternates: { canonical: `/faith/${writing.category}/${writing.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: writingDate(writing.date),
      url: `/faith/${writing.category}/${writing.slug}`,
      images: [{ url: writing.heroImage?.src ?? `/faith/${writing.category}/${writing.slug}/opengraph-image`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [writing.heroImage?.src ?? `/faith/${writing.category}/${writing.slug}/opengraph-image`],
    },
  };
}

export default async function FaithWritingPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const writing = getFaithWriting(category, slug);
  if (!writing) notFound();

  const categoryLabel = categoryLabels[writing.category as FaithWritingCategory];
  const sourceIds = (writing.sources ?? []).map((x) => x.id);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "The Warthens", item: "https://thewarthens.com" },
      { "@type": "ListItem", position: 2, name: "Faith Journey", item: "https://thewarthens.com/faith" },
      { "@type": "ListItem", position: 3, name: categoryLabel, item: `https://thewarthens.com/faith/${writing.category}` },
      {
        "@type": "ListItem",
        position: 4,
        name: writing.title,
        item: `https://thewarthens.com/faith/${writing.category}/${writing.slug}`,
      },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: writing.title,
    description: writing.dek,
    image: writing.heroImage ? `https://thewarthens.com${writing.heroImage.src}` : `https://thewarthens.com/faith/${writing.category}/${writing.slug}/opengraph-image`,
    datePublished: writingDate(writing.date),
    dateModified: writingDate(writing.date),
    author: { "@type": "Person", name: writing.author, ...(authorIds[writing.author] ? { "@id": authorIds[writing.author], url: "https://thewarthens.com/about" } : {}) },
    publisher: {
      "@type": "Organization",
      name: "The Warthens",
      logo: { "@type": "ImageObject", url: "https://thewarthens.com/brand/icon-square.png" },
    },
    mainEntityOfPage: `https://thewarthens.com/faith/${writing.category}/${writing.slug}`,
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
      <div className="border-b border-border-subtle/60 bg-background-elevated/30">
        <div className="mx-auto max-w-3xl px-6 py-3 text-sm text-foreground-muted">
          <Link href="/faith" className="hover:text-foreground">
            Faith Journey
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{categoryLabel}</span>
        </div>
      </div>

      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(55% 45% at 50% 0%, rgba(147,51,234,0.10), transparent)",
          }}
        />
        <Reveal className="mx-auto max-w-3xl px-6 pt-14 pb-10 sm:pt-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-purple-700">
            {categoryLabel}
          </p>
          <h1 className="text-balance mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {writing.title}
          </h1>
          <p className="mt-4 text-balance text-lg text-foreground-muted">{writing.dek}</p>
          <p className="mt-4 text-sm font-semibold text-foreground-muted">
            {writing.author} &middot; {writing.date}
          </p>
          <a href="#ask" data-track="next-ask" className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-purple-800 underline decoration-purple-300 underline-offset-4">
            Have a question about this? Ask us
          </a>
          {writing.shortAnswer && (
            <div className="mt-4 rounded-3xl border border-purple-600/25 bg-background-elevated p-5 sm:p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-700">Short answer</h2>
              <p className="mt-2 text-lg leading-relaxed text-foreground">{writing.shortAnswer}</p>
            </div>
          )}
        </Reveal>
      </section>

      {writing.heroImage && (
        <section className="mx-auto max-w-3xl px-6 pb-10">
          <Reveal className="overflow-hidden rounded-3xl border border-border-subtle">
            <Image
              src={writing.heroImage.src}
              alt={writing.heroImage.alt}
              width={896}
              height={1195}
              className="h-auto w-full object-cover"
              priority
            />
          </Reveal>
        </section>
      )}

      <section className="mx-auto max-w-2xl px-6 pb-16">
        <Reveal className="space-y-6">
          {writing.body.map((block, i) => {
            if (block.type === "chart") {
              return (
                <RaceStatChart
                  key={i}
                  title={block.title}
                  sourceNote={block.sourceNote}
                  data={block.data}
                />
              );
            }
            if (block.type === "quote") {
              return (
                <blockquote
                  key={i}
                  className="border-l-4 border-purple-500/40 pl-5 text-lg italic leading-relaxed text-foreground"
                >
                  &ldquo;{renderInline(block.text, sourceIds)}&rdquo;
                </blockquote>
              );
            }
            if (block.type === "question") {
              return (
                <h2
                  key={i}
                  className="!mt-12 text-xl font-semibold text-foreground sm:text-2xl"
                >
                  {block.text}
                </h2>
              );
            }
            return (
              <p key={i} className="leading-relaxed text-foreground-muted">
                {renderInline(block.text, sourceIds)}
              </p>
            );
          })}
        </Reveal>
      </section>

      <section className="mx-auto max-w-2xl px-6 pb-14">
        <ArticleNext title={writing.title} {...articleSteps(writing)} />
      </section>

      {writing.sources && writing.sources.length > 0 ? (
        <section id="sources" className="mx-auto max-w-2xl scroll-mt-28 px-6 pb-16">
          <Reveal className="rounded-3xl border border-border-subtle bg-background-elevated p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-foreground">Sources</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
              The small numbers in the article match this list. Each entry says what it supports. Scripture is quoted in the text.
            </p>
            <ol className="mt-5 space-y-4">
              {writing.sources.map((src, n) => (
                <li key={src.id} id={`src-${src.id}`} className="flex scroll-mt-28 gap-3">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-purple-100 text-sm font-semibold text-purple-700">
                    {n + 1}
                  </span>
                  <div className="min-w-0">
                    {src.href ? (
                      <a
                        href={src.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold leading-snug text-foreground underline decoration-purple-300 underline-offset-4 hover:text-purple-700"
                      >
                        {src.label}
                      </a>
                    ) : (
                      <p className="font-semibold leading-snug text-foreground">{src.label}</p>
                    )}
                    <p className="mt-1 text-sm leading-relaxed text-foreground-muted">
                      <span className="font-semibold">Used for:</span> {src.used}
                    </p>
                    {src.note ? <p className="mt-1 text-sm leading-relaxed text-foreground-muted/80">{src.note}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>
      ) : null}

      <div className="mx-auto max-w-2xl px-6 pb-20 text-center">
        <Link
          href="/faith"
          className="inline-flex min-h-10 items-center text-sm font-semibold text-purple-700 underline decoration-purple-300 underline-offset-4 hover:text-purple-800"
        >
          Back to Faith Journey
        </Link>
      </div>
    </>
  );
}
