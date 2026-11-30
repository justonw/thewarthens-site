// Checks "The Gift" RSVP with a stand-in for the email service, so nothing is really sent.
//   npx tsx scripts/check-thegift.mts
import assert from "node:assert/strict";

process.env.RESEND_API_KEY = "test-key";
process.env.GIFT_ADDRESS = "1 Example Street, Testville, GA";
process.env.GIFT_RSVP_TO = "host@example.test";

type Sent = { to: string; subject: string; html: string; reply_to?: string };
let sent: Sent[] = [];
globalThis.fetch = (async (_url: unknown, init: { body: string }) => {
  sent.push(JSON.parse(init.body));
  return new Response("{}", { status: 200 });
}) as unknown as typeof fetch;

async function main() {
  const { NextRequest } = await import("next/server");
  const { POST } = await import("../src/app/api/thegift/route");
  const { isClosed } = await import("../src/lib/thegift");
  const { JUSTON_EMAIL } = await import("../src/lib/coaching-recipients");
  let n = 0;
  async function post(body: unknown, host = "thewarthens.com") {
    sent = [];
    const res = await POST(
      new NextRequest(`https://${host}/api/thegift`, {
        method: "POST",
        headers: { "content-type": "application/json", host, origin: `https://${host}`, "x-forwarded-for": `10.1.0.${++n}` },
        body: JSON.stringify(body),
      }),
    );
    return { status: res.status, data: await res.json() };
  }

  // Off the live site: nothing goes to the host or the guest.
  let r = await post({ names: ["Test Guest"], status: "yes", email: "guest@example.test" }, "localhost");
  assert.equal(r.status, 200);
  assert.deepEqual(sent.map((m) => m.to), [JUSTON_EMAIL, JUSTON_EMAIL]);
  assert.ok(sent.every((m) => m.subject.startsWith("[TEST] ")));

  // On the live site: the guest is confirmed and the host is told, with a reply that reaches the guest.
  r = await post({ names: ["Mary Smith", "Joy Jones"], status: "yes", email: "mary@example.test" });
  assert.deepEqual([r.status, r.data.ok, r.data.emailed, r.data.address], [200, true, true, "1 Example Street, Testville, GA"]);
  assert.deepEqual(sent.map((m) => m.to), ["mary@example.test", "host@example.test"]);
  assert.equal(sent[1].reply_to, "mary@example.test");
  assert.ok(sent[0].html.includes("1 Example Street"));
  assert.ok(/Yes \(\d\):/.test(sent[1].html) && sent[1].html.includes("Joy Jones"));

  // Changing to "no" updates the same RSVP and never gives the address.
  r = await post({ names: ["Mary Smith", "Joy Jones"], status: "no", email: "MARY@example.test" });
  assert.deepEqual([r.status, r.data.address], [200, null]);
  assert.ok(!sent[0].html.includes("1 Example Street"));
  assert.ok(sent[1].html.includes("Updated RSVP") && sent[1].html.includes("No (1): Mary Smith"));

  for (const bad of [{ names: [], status: "yes", email: "a@example.test" }, { names: ["Ann"], status: "sure", email: "a@example.test" }, { names: ["Ann"], status: "yes", email: "nope" }]) {
    r = await post(bad);
    assert.deepEqual([r.status, sent.length, r.data.address], [400, 0, undefined]);
  }
  r = await post({ names: ["Ann"], status: "yes", email: "a@example.test", company_url: "spam" });
  assert.deepEqual([r.status, sent.length, r.data.address], [200, 0, undefined]);
  r = await post({ names: ["<b>Ann</b> http://x.y"], status: "maybe", email: "a@example.test" });
  assert.ok(!sent[0].html.includes("<b>Ann</b> http"));

  // Settings missing: the RSVP still reaches a person, who is told the guest has no address.
  delete process.env.GIFT_ADDRESS;
  delete process.env.GIFT_RSVP_TO;
  r = await post({ names: ["Ann"], status: "yes", email: "ann@example.test" });
  assert.deepEqual([r.status, r.data.address], [200, null]);
  assert.ok(sent[1].to && sent[1].to !== "ann@example.test" && sent[1].html.includes("street address is not set"));

  assert.equal(isClosed(new Date("2026-12-12T18:59:00Z")), false);
  assert.equal(isClosed(new Date("2026-12-12T19:00:00Z")), true);
  console.log("the gift RSVP checks passed");
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
