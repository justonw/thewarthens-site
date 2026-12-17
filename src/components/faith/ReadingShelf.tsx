import Link from "next/link";
import type { Reading, Shelf } from "@/lib/faith-featured";

// One topic on /faith: a heading that says what a person can explore there, then everything to read about it.
// Each topic has its own color so the library is easy to scan. A featured piece gets a large card with links straight
// to its parts. The rest are rows, numbered when they are meant to be read in order. Uses the sol-* colors, so the
// page that shows it must sit inside the sol-light wrapper.

export type ShelfAccent = "violet" | "sky" | "rose" | "gold";

// Full class names are written out so Tailwind can see them.
const accents: Record<ShelfAccent, { text: string; solid: string; soft: string; border: string; hover: string; card: string; ring: string }> = {
  violet: { text: "text-sol-violet", solid: "bg-sol-violet", soft: "bg-sol-violet/10", border: "border-sol-violet/25", hover: "hover:border-sol-violet/60", card: "to-sol-violet/[0.09]", ring: "border-sol-violet" },
  sky: { text: "text-sol-sky", solid: "bg-sol-sky", soft: "bg-sol-sky/10", border: "border-sol-sky/25", hover: "hover:border-sol-sky/60", card: "to-sol-sky/[0.10]", ring: "border-sol-sky" },
  rose: { text: "text-sol-rose", solid: "bg-sol-rose", soft: "bg-sol-rose/10", border: "border-sol-rose/25", hover: "hover:border-sol-rose/60", card: "to-sol-rose/[0.09]", ring: "border-sol-rose" },
  gold: { text: "text-sol-gold", solid: "bg-sol-gold", soft: "bg-sol-gold/10", border: "border-sol-gold/30", hover: "hover:border-sol-gold/60", card: "to-sol-spark/[0.14]", ring: "border-sol-gold" },
};

export const shelfAccents: ShelfAccent[] = ["rose", "violet", "gold", "sky", "violet"];

function Meta({ item, accent }: { item: Reading; accent: ShelfAccent }) {
  const a = accents[accent];
  const bits = [item.author, item.minutes ? `${item.minutes} min read` : null].filter(Boolean);
  return (
    <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs">
      <span className={`rounded-full px-2.5 py-1 font-semibold ${a.soft} ${a.text}`}>{item.kind}</span>
      {bits.length > 0 && <span className="text-sol-muted">{bits.join(" · ")}</span>}
    </span>
  );
}

function Featured({ item, accent }: { item: Reading; accent: ShelfAccent }) {
  const a = accents[accent];
  return (
    <article className={`overflow-hidden rounded-3xl border bg-gradient-to-br from-sol-card ${a.card} shadow-xl shadow-sol-ink/[0.07] ${a.border}`}>
      <div className="grid gap-7 p-6 sm:p-8 md:grid-cols-[1.1fr_0.9fr] md:gap-9">
        <div className="flex flex-col items-start">
          <Meta item={item} accent={accent} />
          <h3 className="text-balance mt-4 font-sol text-3xl font-semibold leading-tight tracking-tight text-sol-ink sm:text-4xl sm:leading-[1.1]">
            <Link href={item.href} className="hover:underline hover:decoration-1 hover:underline-offset-4">
              {item.title}
            </Link>
          </h3>
          <p className="mt-3 text-base leading-relaxed text-sol-ink/80 sm:text-lg">{item.blurb}</p>
          <Link
            href={item.href}
            className={`mt-6 inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sol-ink/15 transition-transform hover:-translate-y-0.5 ${a.solid}`}
          >
            {item.cta}
            <span aria-hidden>→</span>
          </Link>
        </div>
        {item.parts && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sol-muted">Inside this article</p>
            <ol className="mt-3 space-y-2.5">
              {item.parts.map((part, i) => (
                <li key={part.href}>
                  <Link
                    href={part.href}
                    className={`group flex items-center gap-3.5 rounded-2xl border border-sol-line bg-sol-card p-3.5 transition-colors ${a.hover}`}
                  >
                    <span aria-hidden className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${a.solid}`}>
                      {i + 1}
                    </span>
                    <span className="flex-1 text-sm font-semibold leading-snug text-sol-ink">{part.label}</span>
                    <span aria-hidden className={`transition-transform group-hover:translate-x-1 ${a.text}`}>
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </article>
  );
}

function Row({ item, step, accent }: { item: Reading; step?: number; accent: ShelfAccent }) {
  const a = accents[accent];
  return (
    <Link
      href={item.href}
      className={`group flex gap-4 rounded-3xl border border-sol-line bg-sol-card p-5 shadow-md shadow-sol-ink/[0.04] transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sol-ink/10 sm:gap-5 sm:p-6 ${a.hover}`}
    >
      {step !== undefined && (
        <span aria-hidden className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-base font-bold ${a.ring} ${a.text}`}>
          {step}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <Meta item={item} accent={accent} />
        <h3 className="text-balance mt-3 font-sol text-xl font-semibold leading-snug text-sol-ink sm:text-2xl">
          {step !== undefined && <span className="sr-only">Part {step}: </span>}
          {item.title}
        </h3>
        <span className="mt-2 block text-sm leading-relaxed text-sol-muted sm:text-base">{item.blurb}</span>
        <span className={`mt-3 inline-flex items-center gap-1.5 text-sm font-semibold ${a.text}`}>
          {item.cta}
          <span aria-hidden className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </span>
      {item.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.image.src} alt="" loading="lazy" className="hidden aspect-[4/3] w-44 shrink-0 self-center rounded-2xl object-cover sm:block" />
      )}
    </Link>
  );
}

export default function ReadingShelf({ shelf, number, accent }: { shelf: Shelf; number: number; accent: ShelfAccent }) {
  const a = accents[accent];
  const featured = shelf.items.filter((item) => item.featured);
  const rest = shelf.items.filter((item) => !item.featured);
  return (
    <section id={shelf.id} aria-labelledby={`${shelf.id}-title`} className="scroll-mt-32 border-t border-sol-line pt-12">
      <div className="grid gap-7 lg:grid-cols-[16rem_1fr] lg:gap-12">
        <header className="lg:sticky lg:top-36 lg:self-start">
          <span aria-hidden className={`grid h-12 w-12 place-items-center rounded-2xl font-sol text-2xl font-semibold text-white shadow-lg ${a.solid}`}>
            {number}
          </span>
          <p className={`mt-4 text-xs font-semibold uppercase tracking-[0.2em] ${a.text}`}>
            {shelf.items.length} to explore
          </p>
          <h2 id={`${shelf.id}-title`} className="text-balance mt-1.5 font-sol text-3xl font-semibold leading-tight tracking-tight text-sol-ink">
            {shelf.name}
          </h2>
          <p className="mt-2 text-base font-semibold leading-snug text-sol-ink/85">{shelf.question}</p>
          <p className="mt-2 text-sm leading-relaxed text-sol-muted">{shelf.intro}</p>
          {shelf.more && (
            <Link href={shelf.more.href} className={`mt-3 inline-flex min-h-10 items-center text-sm font-semibold underline underline-offset-4 ${a.text}`}>
              {shelf.more.label} →
            </Link>
          )}
        </header>
        <div className="space-y-5">
          {featured.map((item) => (
            <Featured key={item.href} item={item} accent={accent} />
          ))}
          <ul className="space-y-4">
            {rest.map((item, i) => (
              <li key={item.href}>
                <Row item={item} step={shelf.inOrder ? i + 1 : undefined} accent={accent} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
