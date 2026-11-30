// The emails for "The Gift" brunch. Everything a guest typed is HTML-escaped before it goes into an email.
import { EVENT, type RsvpStatus } from "@/lib/thegift";
import { escapeHtml } from "@/lib/mail";

const PAGE = "https://thewarthens.com/thegift";

export type Mail = { subject: string; html: string };

const list = (names: string[]) => (names.length ? names.map(escapeHtml).join(", ") : "none yet");

function shell(heading: string, body: string): string {
  return `<div style="background:#fbf3e8;padding:24px 12px;font-family:Georgia,'Times New Roman',serif;color:#3b1416">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e7d3b1">
    <div style="background:#6e0f14;color:#ffffff;padding:26px 28px">
      <div style="font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#ecd08f">Ladies' Bible Study Brunch</div>
      <div style="font-size:28px;line-height:1.2;margin-top:6px">${escapeHtml(heading)}</div>
    </div>
    <div style="padding:26px 28px;font-size:16px;line-height:1.6">${body}</div>
    <div style="padding:16px 28px;background:#fbf3e8;font-size:12px;color:#7a5a4c">Sent by The Warthens. To change your answer, open <a href="${PAGE}" style="color:#8a1319">thewarthens.com/thegift</a> and answer again with this email address.</div>
  </div></div>`;
}

function details(address: string | null): string {
  const where = address
    ? `<b>${escapeHtml(address)}</b><br><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}" style="color:#8a1319">Open the map</a>`
    : `${EVENT.town}. We will send you the street address.`;
  return `<table style="width:100%;border-collapse:collapse;margin:14px 0;font-size:15px">
  <tr><td style="padding:6px 0;color:#7a5a4c;width:76px">When</td><td style="padding:6px 0"><b>${EVENT.dateLabel}</b> at <b>${EVENT.timeLabel}</b></td></tr>
  <tr><td style="padding:6px 0;color:#7a5a4c">Where</td><td style="padding:6px 0">${where}</td></tr>
</table>`;
}

export function confirmation(status: RsvpStatus, names: string[], updated: boolean, address: string | null): Mail {
  const who = names[0] ?? "friend";
  const hi = `<p>Hi ${escapeHtml(who)},</p>`;
  const changed = updated ? "<p>We updated your answer.</p>" : "";
  if (status === "no") {
    return {
      subject: "The Gift brunch: we will miss you",
      html: shell("We will miss you", `${hi}${changed}<p>Thank you for letting us know. If your plans change, you can still answer again.</p>`),
    };
  }
  const yes = status === "yes";
  return {
    subject: yes ? `You're on the list: The Gift brunch, ${EVENT.dateLabel}` : "The Gift brunch: we saved your maybe",
    html: shell(
      yes ? "You are on the list" : "We saved your maybe",
      `${hi}${changed}<p>${yes ? "We are so glad you are coming." : "We hope you can make it. Please answer again when you know."} Name${names.length > 1 ? "s" : ""}: <b>${list(names)}</b>.</p>${details(address)}<p>Come for fellowship, encouragement, and a meaningful study of God's Word.</p>`,
    ),
  };
}

export function hostAlert(
  updated: boolean,
  status: RsvpStatus,
  names: string[],
  email: string,
  all: { yes: string[]; maybe: string[]; no: string[] } | null,
  addressMissing: boolean,
): Mail {
  const label = status.toUpperCase();
  const totals = all
    ? `<p><b>The list so far</b><br>Yes (${all.yes.length}): ${list(all.yes)}<br>Maybe (${all.maybe.length}): ${list(all.maybe)}<br>No (${all.no.length}): ${list(all.no)}</p>`
    : "<p>The full list could not be loaded this time.</p>";
  const warning = addressMissing ? "<p><b>Note:</b> the street address is not set on the website, so this guest was not given it. Please send it to her.</p>" : "";
  return {
    subject: `The Gift RSVP ${label}: ${names.join(", ").slice(0, 80)}`,
    html: `<p><b>${updated ? "Updated RSVP" : "New RSVP"}: ${label}</b></p>
<p>Names: ${list(names)}<br>Email: ${escapeHtml(email)}</p>${warning}${totals}
<p>Replying to this email writes to the guest.</p>`,
  };
}
