import Link from "next/link";
import AskBox from "./AskBox";
import CopyEmailButton from "./CopyEmailButton";
import { CONTACT_EMAIL } from "./ContactBand";

// An open invitation to write to us, placed at the end of articles and resources. It holds the question form itself,
// so nobody has to leave the page. Pages that children use pass `form={false}` and only show the email address.
// `data-connect` tells the floating ConnectPill to step aside while this card is on screen.
export default function ConnectCard({
  heading = "Have a question, or want to connect?",
  body = "Ask us anything about this page, or set up a time to talk.",
  className = "",
  form = true,
}: {
  heading?: string;
  body?: string;
  className?: string;
  form?: boolean;
}) {
  if (form) return <AskBox id="ask" heading={heading} intro={body} className={className} />;
  return (
    <aside
      data-connect
      aria-label="Contact The Warthens"
      className={`rounded-3xl border border-purple-600/25 bg-background-elevated p-6 text-left print:hidden sm:p-8 ${className}`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-700">Talk with us</p>
      <p className="mt-2 text-xl font-semibold leading-snug text-foreground sm:text-2xl">{heading}</p>
      <p className="mt-2 text-foreground-muted">{body}</p>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        data-track="connect-email"
        className="mt-3 inline-flex min-h-11 items-center text-lg font-semibold text-purple-800 underline decoration-purple-300 underline-offset-4 hover:text-purple-900"
      >
        {CONTACT_EMAIL}
      </a>
      <div className="mt-3 flex flex-wrap gap-3">
        <Link
          href="/contact#message"
          data-track="connect-message"
          className="inline-flex min-h-11 items-center rounded-full bg-purple-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-800"
        >
          Send us a message
        </Link>
        <CopyEmailButton
          email={CONTACT_EMAIL}
          className="inline-flex min-h-11 items-center rounded-full border border-purple-600/40 px-6 py-3 text-sm font-semibold text-purple-800 transition-colors hover:bg-purple-600/10"
        />
      </div>
    </aside>
  );
}
