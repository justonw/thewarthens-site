// Checks the Women Who Seek signup with a stand-in for the email service, so nothing is really sent.
//   npx tsx scripts/check-women-join.mts
import assert from "node:assert/strict";

process.env.RESEND_API_KEY = "test-key";
process.env.NOTIFY_EMAIL = "team@example.test";

type Sent = { to: string; subject: string; html: string; reply_to?: string };
let sent: Sent[] = [];
let failOn = 0; // 1 = the team alert fails, 2 = the confirmation fails
let calls = 0;
globalThis.fetch = (async (_url: unknown, init: { body: string }) => {
  calls++;
  if (calls === failOn) return new Response("no", { status: 500 });
  sent.push(JSON.parse(init.body));
  return new Response("{}", { status: 200 });
}) as unknown as typeof fetch;

async function main() {
  const { NextRequest } = await import("next/server");
  const { POST } = await import("../src/app/api/women-join/route");
  let n = 0;
  async function post(body: unknown, headers: Record<string, string> = {}) {
    sent = [];
    calls = 0;
    n++;
    const res = await POST(new NextRequest("http://localhost/api/women-join", { method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": `10.0.0.${n}`, ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) }));
    return { status: res.status, data: await res.json() };
  }

  let r = await post({ firstName: "  Mary Ann ", email: "mary@example.test" });
  assert.deepEqual([r.status, r.data.ok, r.data.confirmed, sent.length], [200, true, true, 2]);
  assert.equal(sent[0].to, "team@example.test");
  assert.equal(sent[0].reply_to, "mary@example.test");
  assert.equal(sent[0].subject, "Women Who Seek: Mary Ann wants to join");
  assert.equal(sent[1].to, "mary@example.test");
  assert.ok(sent[1].html.includes("Hi Mary Ann,"));

  for (const firstName of ["Renée", "D’Andra", "Mary-Kate", "Mary J."]) assert.equal((await post({ firstName, email: "a@example.test" })).status, 200, firstName);
  for (const firstName of ["", "   ", "visit evil.com", "<b>x</b>", "Win $500", "a".repeat(41), 7]) {
    r = await post({ firstName, email: "a@example.test" });
    assert.deepEqual([r.status, r.data.error, sent.length], [400, "name", 0], String(firstName));
  }
  r = await post({ firstName: "Mary", email: "not-an-email" });
  assert.deepEqual([r.status, r.data.error, sent.length], [400, "email", 0]);
  r = await post({ firstName: "Mary", email: "a@example.test", company_url: "spam" });
  assert.deepEqual([r.status, sent.length], [200, 0]);
  assert.equal((await post({ firstName: "Mary", email: "a@example.test" }, { origin: "http://elsewhere.test", host: "localhost" })).status, 403);
  assert.equal((await post("not json")).status, 400);
  assert.equal((await post("null")).status, 400);

  failOn = 1;
  r = await post({ firstName: "Mary", email: "a@example.test" });
  assert.deepEqual([r.status, r.data.error, sent.length], [502, "send-failed", 0]);
  failOn = 2;
  r = await post({ firstName: "Mary", email: "a@example.test" });
  assert.deepEqual([r.status, r.data.confirmed, sent.length], [200, false, 1]);
  failOn = 0;

  let last = 0;
  for (let i = 0; i < 5; i++) last = (await post({ firstName: "Mary", email: "a@example.test" }, { "x-forwarded-for": "10.9.9.9" })).status;
  assert.equal(last, 429);
  console.log("women join checks passed");
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
