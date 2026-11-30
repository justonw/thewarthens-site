import Image from "next/image";
import RsvpForm from "@/components/thegift/RsvpForm";
import { EVENT } from "@/lib/thegift";

const serif = "font-[family-name:var(--font-gift-serif)]";
const script = "font-[family-name:var(--font-gift-script)] font-normal";
const gold = "bg-gradient-to-br from-[#8a5f1c] via-[#c89a45] to-[#8a5f1c] bg-clip-text text-transparent";

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 32" aria-hidden className={className} fill="currentColor">
      <path d="M12 0l1.6 12.4L22 10l-7.6 5.4L24 16l-9.6 1.4L19 23l-6-3.6L12 32l-1-12.6L5 23l4.6-5.6L0 16l9.6-.6L2 10l8.4 2.4z" />
    </svg>
  );
}

function Divider() {
  return (
    <div aria-hidden className="mx-auto flex max-w-sm items-center gap-3 text-[#a97a2c]">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#a97a2c]" />
      <Star className="h-6 w-5" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#a97a2c]" />
    </div>
  );
}

export default function TheGiftPage() {
  return (
    <>
      <header className="mx-auto grid max-w-5xl md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-10 md:px-6 md:py-10">
        <div className="relative h-88 w-full overflow-hidden sm:h-96 md:h-[54rem] md:rounded-[2rem] md:shadow-[0_30px_70px_-35px_rgba(110,15,20,0.65)]">
          <Image
            src="/thegift/gift-art.jpg"
            alt="A wrapped gift with a deep red velvet bow, a gold star tag, and a white poinsettia beside a lit Christmas tree"
            fill
            priority
            sizes="(min-width: 768px) 420px, 100vw"
            className="object-cover object-[50%_24%] md:object-center"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#fbf3e8] to-transparent md:hidden" />
        </div>

        <div className="px-6 pb-10 text-center md:px-0 md:pb-0">
          <h1>
            <span className={`${script} block pt-2 text-[5rem] leading-[1.15] text-[#6e0f14] sm:text-[6.5rem]`}>Ladies,</span>
            <span className={`${serif} block text-sm font-semibold uppercase tracking-[0.34em] text-[#6e0f14]`}>You&apos;re invited to a</span>
            <span className={`${serif} mt-2 block text-[2.7rem] font-bold uppercase leading-[1.02] tracking-wide text-[#6e0f14] sm:text-6xl`}>
              Bible Study
              <br />
              Brunch
            </span>
          </h1>
          <div className="mt-5">
            <Divider />
          </div>
          <p className="mt-3 leading-none">
            <span className={`${serif} mr-2 text-4xl font-semibold italic text-[#8a5f1c]`}>The</span>
            <span className={`${script} ${gold} inline-block px-3 py-2 text-[6.5rem] leading-[1.05] sm:text-[8rem]`}>Gift</span>
          </p>
          <p className={`${serif} text-2xl font-medium italic text-[#6e0f14]`}>Discover the greatest gift of all...</p>
          <p className={`${serif} mt-1 text-sm font-semibold uppercase tracking-[0.3em] text-[#6e0f14]`}>Luke 2:11</p>

          <div className="mx-auto mt-7 max-w-md border-y border-[#c9a869] py-5">
            <p className={`${serif} text-2xl font-semibold uppercase tracking-[0.08em] text-[#6e0f14]`}>{EVENT.dateLabel}</p>
            <p className={`${serif} mt-1 text-5xl font-bold text-[#6e0f14]`}>{EVENT.timeLabel}</p>
            <p className={`${serif} mt-2 text-xl font-semibold text-[#6e0f14]`}>{EVENT.town}</p>
            <p className="mt-1 text-sm text-[#7a5a4c]">The street address appears when you RSVP yes or maybe.</p>
          </div>

          <a
            href="#rsvp"
            className="mt-7 inline-flex min-h-14 items-center rounded-full bg-[#6e0f14] px-12 text-base font-bold uppercase tracking-[0.2em] text-[#fbf3e8] shadow-lg shadow-[#6e0f14]/25 transition-colors hover:bg-[#8a1319] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a97a2c]"
          >
            RSVP
          </a>
        </div>
      </header>

      <section className="bg-[#6e0f14] px-6 py-14 text-center text-[#fbf3e8]">
        <blockquote className={`${serif} mx-auto max-w-2xl text-2xl font-medium italic leading-relaxed sm:text-3xl`}>
          &ldquo;For unto you is born this day in the city of David a Saviour, which is Christ the Lord.&rdquo;
        </blockquote>
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em] text-[#ecd08f]">Luke 2:11 KJV</p>
      </section>

      <section id="rsvp" aria-labelledby="rsvp-title" className="mx-auto max-w-xl scroll-mt-4 px-5 py-14">
        <h2 id="rsvp-title" className={`${serif} text-center text-5xl font-bold tracking-[0.14em] text-[#6e0f14]`}>
          RSVP
        </h2>
        <p className={`${script} mt-2 text-center text-4xl text-[#6e0f14]`}>Will you join us?</p>
        <div className="mt-7">
          <RsvpForm />
        </div>
      </section>

      <footer className="px-6 pb-14 text-center">
        <p className={`${script} mx-auto max-w-xl text-4xl leading-snug text-[#6e0f14]`}>Come for fellowship, encouragement, and a meaningful study of God&apos;s Word!</p>
        <div className="mt-6">
          <Divider />
        </div>
        <p className="mt-6 text-xs text-[#7a5a4c]">Your name and email are used only for this brunch.</p>
      </footer>
    </>
  );
}
