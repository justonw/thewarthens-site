// A private, first-party count of what people do on the resume tools, so we can see where they finish and where they leave.
// It records only "this step happened today", with no name, email, address, or anything they typed. The page sends each
// step at most once per visit.

export const FUNNEL_EVENTS = [
  "resume-visit", // opened the Resume Builder page
  "resume-added", // a resume was added (typed, pasted, or uploaded)
  "job-added", // a job posting was added
  "email-entered", // a valid email and "how you found us" were filled in
  "build-started", // pressed "Build my resume"
  "build-finished", // a resume came back
  "download", // downloaded a PDF or Word file
  "gap-answered", // answered a gap-coach question and it was added
  "profile-saved", // downloaded a profile file
  "returning-visit", // came back with a saved profile on this device
  "scanner-visit", // opened the free keyword scanner
  "scanner-checked", // ran the scanner
  "outreach-opened", // opened "Reach out" on a finished resume
  "outreach-written", // got a message back from "Reach out"
  "numbers-answered", // added a real number to a bullet with the numbers coach
  "outcome-marked", // marked where an application stands (phone screen, interview, offer, or not selected)
  "answers-opened", // opened "Answers" on a finished resume
  "answers-written", // got a drafted answer to an application question
  "interview-opened", // opened "Interview prep" on a finished resume
  "interview-written", // got an interview prep sheet back
  "followup-opened", // opened a follow-up message from a nudge on My applications
  "followup-written", // copied a follow-up message
  "general-chosen", // chose "Build a general resume instead" (no specific job)
  "general-built", // got a general resume back
  "next-job", // pressed "Next job" after a build (a second job in one visit)
  "build-reopened", // opened a saved build from "My applications"
  // Which parts of the site get visited (once per visit, no cookies, no person attached).
  "view-home",
  "view-tech",
  "view-faith",
  "view-techjr",
  "view-coaching",
  "view-contact",
  // Which doors on the Home page get used.
  "hero-tech", // the main button in the Home hero
  "door-career", // "Find my next career move"
  "door-resume", // "Get a better resume"
  "door-faith", // "Grow in my faith"
  "door-kids", // "Games for my kids"
  "door-ask", // "Ask us or request a topic"
  "door-coaching", // "Talk it through with a coach"
  // Things people finished.
  "hero-ask", // pressed "Ask us a question" at the top of a page
  "ask-started", // started writing in an ask box
  "request-topic", // chose to ask for something they did not find in search
  "contact-sent", // sent a message from Contact
  "coaching-requested", // sent the coaching questionnaire
  "notes-signup", // joined the occasional notes list
  "toolkit-requested", // asked for the printable toolkit
  "article-question", // sent a question from the end of an article
  // The second step: what someone chose after reading or submitting something.
  "next-read", // "Keep studying" at the end of an article
  "next-ask", // opened the question box at the end of an article
  "next-situation", // chose the option about their own situation
  "next-notes", // opened the email box at the end of an article
  "connect-open", // opened the "Questions? Talk with us" button
  "connect-email", // pressed our email address in that button or in an end-of-page contact card
  "connect-message", // went to the message form from either one
  "next-after-thanks", // chose something on a thank-you screen
] as const;

export type FunnelEvent = (typeof FUNNEL_EVENTS)[number];
export const isFunnelEvent = (v: unknown): v is FunnelEvent => typeof v === "string" && (FUNNEL_EVENTS as readonly string[]).includes(v);

export const dayKey = (now = new Date()) => `funnel/${now.toISOString().slice(0, 10)}`;
export const eventKey = (event: FunnelEvent, now = new Date()) => `${dayKey(now)}/${event}`;
