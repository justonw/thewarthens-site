import type { Metadata } from "next";
import Link from "next/link";
import CareerQuiz from "@/components/CareerQuiz";
import { careerPaths, quizQuestions } from "@/lib/quiz";
import { startHereGuides } from "@/lib/start-here";

// The quiz on its own page, so someone searching for a tech career quiz lands straight on it.

const path = "/tech/career-quiz";
const site = "https://thewarthens.com";
const title = "Free Tech Career Quiz: What Tech Career Is Right for Me?";
const description = `Not sure which tech career fits you? ${quizQuestions.length} quick questions point you to a best-fit path and a free place to start. About 2 minutes, no sign-up.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", images: [{ url: "/tech/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/tech/opengraph-image"] },
};

export default function CareerQuizPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "The Warthens", item: site },
      { "@type": "ListItem", position: 2, name: "Tech Journey", item: `${site}/tech` },
      { "@type": "ListItem", position: 3, name: "Free tech career quiz", item: `${site}${path}` },
    ],
  };

  return (
    <main className="mx-auto max-w-3xl px-6 pb-20 pt-12 sm:pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-foreground-muted">
        <Link href="/" className="hover:text-foreground">Home</Link> <span aria-hidden>/</span>{" "}
        <Link href="/tech" className="hover:text-foreground">Tech Journey</Link> <span aria-hidden>/</span>{" "}
        <span aria-current="page" className="text-foreground">Career quiz</span>
      </nav>
      <h1 className="text-balance mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">What tech career is right for you?</h1>
      <p className="mt-4 text-lg text-foreground-muted">
        Answer {quizQuestions.length} questions about how you like to work, what is pulling you toward a change, and your pace. You get a best-fit path, up to two more worth a look, and a free place to start. It takes about 2 minutes and needs no sign-up.
      </p>

      <div className="mt-8">
        <CareerQuiz />
      </div>

      <h2 className="mt-14 text-2xl font-semibold">Career paths the quiz can point you to</h2>
      <p className="mt-3 text-foreground-muted">Some are in tech and some are not, because the honest answer for some people is a different field.</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {Object.values(careerPaths).map((p) => (
          <li key={p.id} className="rounded-2xl border border-border-subtle bg-background-elevated p-5">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="mt-1 text-sm text-foreground-muted">{p.blurb}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-14 text-2xl font-semibold">Start learning for free</h2>
      <ul className="mt-4 space-y-2">
        {startHereGuides.map((g) => (
          <li key={g.slug}>
            <Link href={`/tech/start-here/${g.slug}`} className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline underline-offset-4">
              {g.title}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-foreground-muted">
        Before you pay for a course, read our <Link href="/tech/guides" className="font-semibold text-blue-700 underline underline-offset-4">Hype vs. Reality guides to tech careers</Link>, or compare{" "}
        <Link href="/careers" className="font-semibold text-blue-700 underline underline-offset-4">career training by goal</Link>.
      </p>
    </main>
  );
}
