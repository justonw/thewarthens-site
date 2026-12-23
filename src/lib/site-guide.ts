// The page list behind site search, plus a small keyword match that runs in the browser.
//
// Adding a page: add one entry to `searchIndex`. Every `href` must be a real page, and every
// #section must be a real id on that page. Plain words, no em dashes.

export type SearchEntry = {
  title: string;
  href: string;
  blurb: string;
  /** Extra words people might type. Spelling variants and everyday words go here. */
  keywords: string;
};

export const searchIndex: SearchEntry[] = [
  {
    title: "Career quiz",
    href: "/tech/career-quiz",
    blurb: "Find which tech path fits you.",
    keywords: "quiz test path fit which role career choose pick start unsure not sure what should i do",
  },
  {
    title: "Start here: tech sales",
    href: "/tech/start-here/tech-sales",
    blurb: "How people break into tech sales.",
    keywords: "sales sdr bdr sell selling account executive prospecting outreach cold calling talk to people",
  },
  {
    title: "Start here: cybersecurity",
    href: "/tech/start-here/cybersecurity",
    blurb: "How people break into cybersecurity and IT.",
    keywords: "cyber security cybersecurity it help desk helpdesk soc analyst hacker hacking network comptia protect",
  },
  {
    title: "Start here: coding",
    href: "/tech/start-here/coding",
    blurb: "How to start learning to code.",
    keywords: "code coding program programming software engineer developer bootcamp javascript python web app",
  },
  {
    title: "Start here: data and analytics",
    href: "/tech/start-here/data-analytics",
    blurb: "How people break into data and analytics.",
    keywords: "data analytics analyst sql excel dashboard numbers statistics ai",
  },
  {
    title: "Tech sales: hype vs. reality",
    href: "/tech/guides/tech-sales-hype-vs-reality",
    blurb: "An honest look at tech sales (SDR) jobs.",
    keywords: "honest truth worth it hype reality sales sdr course scam real",
  },
  {
    title: "Software engineering: hype vs. reality",
    href: "/tech/guides/software-engineering-hype-vs-reality",
    blurb: "An honest look at software engineering as a career.",
    keywords: "honest truth worth it hype reality coding software engineer developer bootcamp ai layoffs",
  },
  {
    title: "Cybersecurity and IT: hype vs. reality",
    href: "/tech/guides/cybersecurity-hype-vs-reality",
    blurb: "An honest look at cybersecurity and IT careers.",
    keywords: "honest truth worth it hype reality cyber security it help desk certification",
  },
  {
    title: "What these jobs pay",
    href: "/tech#pay",
    blurb: "A snapshot of pay in tech careers.",
    keywords: "pay salary money income earn earnings how much make wage compensation",
  },
  {
    title: "Resume and LinkedIn checklist",
    href: "/tech#checklist",
    blurb: "A checklist to get your resume ready.",
    keywords: "resume cv linkedin checklist application apply job search profile",
  },
  {
    title: "Resume Builder",
    href: "/resume",
    blurb: "Add your resume and a job posting, get a tailored resume and cover letter as PDF and Word files.",
    keywords: "resume builder tailor rewrite cover letter job posting description ats keywords cv pdf word free tool generator write letter",
  },
  {
    title: "Job application tracker",
    href: "/tech#tracker",
    blurb: "Keep track of every job you apply for.",
    keywords: "job tracker track applications spreadsheet interviews organize applied",
  },
  {
    title: "Free places to learn",
    href: "/tech#learn",
    blurb: "Free courses and resources.",
    keywords: "free learn courses training classes lessons resources certification discount coupon",
  },
  {
    title: "Printable toolkit",
    href: "/tech#toolkit",
    blurb: "A PDF and a spreadsheet you can keep.",
    keywords: "download pdf printable spreadsheet toolkit xlsx template",
  },
  {
    title: "Tech Journey",
    href: "/tech",
    blurb: "Everything for changing careers into tech.",
    keywords: "tech journey career change switch pivot new job",
  },
  {
    title: "1:1 coaching with Jermell",
    href: "/tech/coaching",
    blurb: "Paid coaching with a free 15-minute intro call.",
    keywords: "coaching coach mentor jermell one on one 1:1 help guidance paid price cost interview negotiate offer networking",
  },
  {
    title: "Request the free intro call",
    href: "/tech/coaching#apply",
    blurb: "Tell Jermell what you want help with.",
    keywords: "free intro call book schedule talk apply request sign up consultation",
  },
  {
    title: "The free coaching session",
    href: "/tech/coaching#free-session",
    blurb: "How someone wins a free 30-minute session.",
    keywords: "free session win giveaway 30 minute",
  },
  {
    title: "Faith Journey",
    href: "/faith",
    blurb: "Our journey of relying on God to discover and live out truth.",
    keywords: "faith christian jesus god bible church deconstruction deconstructed discernment wisdom freedom truth",
  },
  {
    title: "Faith writings",
    href: "/faith#writings",
    blurb: "Story Time, Topical Study, and Reflections.",
    keywords: "writings articles read blog studies reflections story",
  },
  {
    title: "Is tithing biblical?",
    href: "/faith/topical-study/is-tithing-biblical",
    blurb: "What I found when I finally studied it for myself.",
    keywords: "tithe tithing giving money offering church ten percent malachi",
  },
  {
    title: "Answering common tithing arguments",
    href: "/faith/topical-study/answering-common-tithing-arguments",
    blurb: "Is tithing required? Common arguments, answered.",
    keywords: "tithe tithing required arguments giving obligation",
  },
  {
    title: "The widow's mite in context",
    href: "/faith/topical-study/the-widows-mite-in-context",
    blurb: "What Jesus, Malachi, and Acts 4 teach about giving.",
    keywords: "widow mite giving offering jesus temple acts generosity",
  },
  {
    title: "Did Paul wait 14 years to preach?",
    href: "/faith/topical-study/did-paul-wait-14-years-to-preach",
    blurb: "A look at Paul's timeline.",
    keywords: "paul apostle preach preaching galatians timeline waiting ministry",
  },
  {
    title: "This thing is spiritual",
    href: "/faith/reflections/this-thing-is-spiritual",
    blurb: "A reflection.",
    keywords: "spiritual reflection warfare discernment",
  },
  {
    title: "Women Who Seek",
    href: "/faith/women-who-seek",
    blurb: "A women's community, hosted by Atiya.",
    keywords: "women woman ladies bible study community sisters atiya seek group fellowship",
  },
  {
    title: "Tech Journey Jr. for kids",
    href: "/techjr",
    blurb: "A free career game and a guide for parents.",
    keywords: "kids kid children child student school elementary career day game parents family",
  },
  {
    title: "Tech Sprouts: game for ages 5 to 7",
    href: "/techjr/play/ages-5-7",
    blurb: "Short stories and a voice that reads every screen.",
    keywords: "kindergarten first second grade little young toddler 5 6 7 play game sprouts",
  },
  {
    title: "Tech Trailblazers: game for ages 8 to 10",
    href: "/techjr/play/ages-8-10",
    blurb: "Real jobs and trickier choices.",
    keywords: "third fourth fifth grade 8 9 10 play game trailblazers",
  },
  {
    title: "Cyber Defenders (kids)",
    href: "/techjr/play/ages-8-10/cyber",
    blurb: "Kids learn to stay safe online.",
    keywords: "kids internet safety safe online passwords phishing scams cyber security children",
  },
  {
    title: "Cool Facts for kids",
    href: "/techjr/play/ages-8-10/facts",
    blurb: "Tap-to-reveal facts, plus a True or Made Up? game.",
    keywords: "cool facts trivia fun kids inventors heroes robots space games quiz",
  },
  {
    title: "Talking with your child about tech careers",
    href: "/techjr#parents",
    blurb: "A plain-language guide for parents.",
    keywords: "parent parents guide talk conversation child careers help learn",
  },
  {
    title: "Host a career day table",
    href: "/techjr#host",
    blurb: "A free kit for teachers and organizers.",
    keywords: "career day host organizer teacher school kit kiosk event table volunteer",
  },
  {
    title: "Present but Missing: a lesson for men",
    href: "/faith/present-but-missing",
    blurb: "A lesson and exercise for men, with notes you can email to yourself.",
    keywords: "men man lesson exercise husband father dad bible study present notes pdf small group",
  },
  {
    title: "Careers",
    href: "/careers",
    blurb: "Pick your goal and see a path to it.",
    keywords: "career careers goal path change job income courses get started",
  },
  {
    title: "Should you leave your church?",
    href: "/faith/leaving-your-church",
    blurb: "Signs to weigh, with Scripture and sources.",
    keywords: "leaving church leave hurt trauma controlling signs nar word of faith spiritual abuse",
  },
  {
    title: "3 lessons I learned about God after leaving ministry",
    href: "/faith/after-leaving-ministry",
    blurb: "Obedience, doubts and mental health, with Scripture.",
    keywords: "leaving ministry left church doubt doubts faith mental health therapy church hurt obedience atiya",
  },
  {
    title: "Source of Life",
    href: "/source-of-life",
    blurb: "A guided walk through Scripture about Jesus.",
    keywords: "source of life jesus salvation saved who is jesus scripture verses experience gospel",
  },
  {
    title: "Source of Life: leader guide",
    href: "/source-of-life/leader-guide",
    blurb: "Lead a group through Source of Life.",
    keywords: "leader guide group small group teach facilitate",
  },
  {
    title: "What I learned in 15 years of ministry",
    href: "/faith/15-years-in-ministry",
    blurb: "An article by Atiya.",
    keywords: "ministry atiya church serving lessons leadership women",
  },
  {
    title: "Resume guides",
    href: "/resume/guides",
    blurb: "How to write and tailor your resume.",
    keywords: "resume guide how to write tips ats format summary bullets",
  },
  {
    title: "Resume keyword matcher",
    href: "/resume/keyword-matcher",
    blurb: "Check your resume against a job posting's words.",
    keywords: "keyword keywords match matcher ats scan score job posting free",
  },
  {
    title: "Tech guides: hype vs. reality",
    href: "/tech/guides",
    blurb: "Honest looks at tech careers.",
    keywords: "guides honest worth it hype reality careers",
  },
  {
    title: "About The Warthens",
    href: "/about",
    blurb: "Who we are and what this site is for.",
    keywords: "about who are you juston atiya warthen team story",
  },
  {
    title: "Contact",
    href: "/contact",
    blurb: "Send a question or share your testimony.",
    keywords: "contact email message question reach talk testimony support refund help",
  },
  {
    title: "Home",
    href: "/",
    blurb: "Start at the front page.",
    keywords: "home main front page start",
  },
];

const STOP_WORDS = new Set([
  "a", "an", "the", "to", "of", "and", "or", "in", "on", "at", "for", "with", "about", "from",
  "i", "me", "my", "we", "our", "you", "your", "is", "are", "am", "be", "do", "does", "can",
  "how", "what", "where", "when", "why", "who", "which", "want", "need", "looking", "look",
  "find", "get", "some", "any", "it", "this", "that", "please", "help", "info", "information",
  "tech", "job", "jobs", "make", "year", "years", "old",
]);

const words = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9+:\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

// Two words match when they are the same or one starts the other, so "coach" finds "coaching".
// Everyday words that share no letters ("selling" for "sales") are covered by each entry's keywords.
const matches = (a: string, b: string) =>
  a === b || (a.length >= 5 && b.length >= 5 && (a.startsWith(b) || b.startsWith(a)));

const MAX_RESULTS = 4;

export function searchGuide(query: string): SearchEntry[] {
  const all = words(query);
  const terms = all.filter((w) => !STOP_WORDS.has(w));
  // "How to get a job" is only generic words, so try again keeping the ones that carry meaning here.
  if (terms.length === 0) {
    const kept = all.filter((w) => w === "tech" || w === "job" || w === "jobs");
    return kept.length > 0 ? searchGuide("resume apply quiz") : [];
  }
  const scored = searchIndex.map((entry, order) => {
    const titleWords = words(entry.title);
    const otherWords = words(`${entry.keywords} ${entry.blurb}`);
    let score = 0;
    for (const term of terms) {
      if (titleWords.some((w) => matches(w, term))) score += 3;
      else if (otherWords.some((w) => matches(w, term))) score += 2;
    }
    return { entry, score, order };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, MAX_RESULTS)
    .map((s) => s.entry);
}
