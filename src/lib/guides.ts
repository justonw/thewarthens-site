import type { PathId } from "@/lib/quiz";

export type GuidePoint = {
  text: string;
  source?: string;
  // Where to read it: the source's own page, shown as a link.
  url?: string;
};

export type GuideQuote = {
  quote: string;
  source: string;
  url?: string;
};

export type GuideFaq = {
  question: string;
  answer: string;
};

export type Guide = {
  slug: string;
  pathId: PathId;
  title: string;
  dek: string;
  // A direct answer to the searched question, shown first on the page.
  shortAnswer?: { heading: string; text: string };
  updated: string;
  // The line above the Hype cards. Defaults to what marketing says.
  hypeIntro?: string;
  hype: GuidePoint[];
  // Optional: show each hype followed by the reality that answers it. Numbers are positions in hype, realityData and voices.
  pairs?: { hype: number; reality: number[]; voices?: number[] }[];
  realityData: GuidePoint[];
  aiAngle: {
    intro: string;
    points: GuidePoint[];
  };
  voices: GuideQuote[];
  synthesis: string[];
  forWhom: string[];
  notForWhom: string[];
  faq: GuideFaq[];
  sources: (string | { label: string; url: string })[];
};

export const guides: Guide[] = [
  {
    slug: "tech-sales-hype-vs-reality",
    pathId: "sales",
    title: "Tech Sales (SDR): Hype vs. Reality",
    dek: "Is tech sales worth it in 2026? What training marketing promises, checked against sales data from 2025 and 2026, a survey of SDR leaders taken in August and September 2026, and what SDRs are posting right now.",
    updated: "November 2026",
    hypeIntro: "What people are led to expect about getting into tech sales: how easy it is to start, how much you will make, and how fast it happens.",
    hype: [
      {
        text: "Expectation: you can break in with no degree and no experience. Training providers say so plainly (\"you don't need a degree\") and tell beginners to start as an SDR or BDR, the entry-level seat.",
        source: "Unnamed source, late 2025",
      },
      {
        text: "Expectation: six figures is the destination. One course page tells shoppers \"You've got six-figure potential,\" and another provider says the path to six-figure roles doesn't require a degree. Those numbers usually describe the next job up, account executive: that provider cites $200,000 median on-target earnings for account executives against $80,000 for SDRs.",
        source: "Unnamed sources, late 2025 and Nov 2026",
      },
      {
        text: "Expectation: there is no ceiling on what you can earn. A career-advice website, updated in April 2026, says commission-based sales jobs have \"no income cap\" and that top performers can reach $10,000 a month or more, especially in tech sales. Top performers can, but the typical SDR is far below that: RepVue's median on-target earnings are $90,000 a year, about $7,500 a month, and only 57.5% of SDRs attain quota.",
        source: "Unnamed source, updated Apr 27, 2026",
      },
      {
        text: "Expectation: finish the training and a job follows. In 2022 a state attorney general sued a tech sales training company over marketing that guaranteed a job offer at a stated salary (a lawsuit filing, not a verdict). A bootcamp-review website noted in January 2025 that tech sales \"job guarantees\" usually mean placement with a partner company and 2 to 3 months of on-the-job training, so it matters what exactly is guaranteed.",
        source: "Unnamed sources, 2022 and Jan 2025",
      },
      {
        text: "Expectation: SDR is a quick stepping stone. One provider's pages say the median time to account executive was about 12 months among SDRs who made it. That counts only the people who were promoted.",
        source: "Unnamed source, late 2025",
      },
    ],
    pairs: [
      { hype: 0, reality: [5, 6], voices: [3] },
      { hype: 1, reality: [0, 1] },
      { hype: 2, reality: [2], voices: [4] },
      { hype: 3, reality: [7, 8, 9], voices: [1, 2] },
      { hype: 4, reality: [3, 4], voices: [0] },
    ],
    realityData: [
      {
        text: "RepVue's live salary page, based on 8,073 verified submissions, shows a median SDR base of $60,000 (no change in the last year) and median on-target earnings (OTE, meaning base plus commission if you hit quota) of $90,000. It shows 57.5% of SDRs attain quota.",
        source: "RepVue, Sales Development Representative salary page, viewed Nov 21, 2026",
        url: "https://www.repvue.com/salaries/sales-development-representative",
      },
      {
        text: "The Bridge Group's 2025 benchmark of 351 B2B companies found median SDR OTE of $80,000 ($55,000 base and $25,000 variable), unchanged since 2022. The report says pay has grown about 0.56% a year over the past decade, well below inflation.",
        source: "The Bridge Group, 2025 SDR Models, Motions & Metrics report (published Feb 6, 2025)",
        url: "https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group",
      },
      {
        text: "In that benchmark, 60% of SDRs were at quota, the lowest in the study's history, and the share has trended down since 2018. The median monthly quota was 10 meetings held, and the median SDR logged 112 outreach activities a day (44 phone, 41 email, 19 LinkedIn, 8 text or other).",
        source: "The Bridge Group, 2025",
        url: "https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group",
      },
      {
        text: "Annual turnover was 40% in 2024: 13% left involuntarily, 11% left voluntarily, and 16% were promoted. The report says promotions have halved since 2020, when they were 34%. In a typical year, more SDRs left the role (24%) than were promoted (16%).",
        source: "The Bridge Group, 2025",
        url: "https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group",
      },
      {
        text: "A survey of 574 SDR leaders taken Aug 26 to Sep 20, 2026 found average SDR tenure of 19.8 months and average time to promotion of 20.9 months. In 33% of organizations, tenure ends before the promotion point; in 47% it ends at about the same time; only about 20% keep SDRs past it. The report's own summary is that roughly four in five organizations lose the typical SDR at or before promotion. In North America, average tenure is 18.7 months.",
        source: "memoryBlue, The State of Sales Development 2026 (survey run by SDR Leaders Global, sponsored by memoryBlue)",
        url: "https://memoryblue.com/collateral/the-state-of-sales-development-2026/",
      },
      {
        text: "On openings: new SDR job posts at US B2B digital-native companies were down 21% from a year earlier in the first half of 2026, below the rest of the hiring market. Overall go-to-market job posts were down 15%. The author notes job-post data can be noisy, and this covers digital-native companies, not every employer.",
        source: "Growth Unhinged (Kyle Poyar), May 20, 2026, on the H1 2026 State of GTM Hiring report using Sumble job-post data",
        url: "https://www.growthunhinged.com/p/who-s-actually-hiring-in-gtm-right-now",
      },
      {
        text: "Recruiting firm Betts says SDR hiring fell to roughly half of its pandemic-era peak in 2024, and that entry-level go-to-market roles have declined as more companies adopt AI tools. Betts sells hiring services to employers.",
        source: "Betts Recruiting, \"Top SDR Compensation Trends in Tech for 2026\" (Apr 28, 2026)",
        url: "https://bettsrecruiting.com/blog/top-sdr-compensation-trends-in-tech-for-2026/",
      },
      {
        text: "In an April 2025 survey of more than 560 venture-backed B2B software companies, 36% had decreased SDR/BDR headcount in the prior year, the highest share of any sales role surveyed. 44% kept it the same and 19% increased it.",
        source: "SaaStr (Jason Lemkin), reporting on Emergence Capital's Beyond Benchmarks survey",
        url: "https://www.saastr.com/the-great-sdr-downsizing-36-of-b2b-companies-cut-sales-development-teams-in-2025/",
      },
      {
        text: "A ZoomInfo-produced analysis published Aug 12, 2026 says most reductions in junior sales roles come through turnover that is not backfilled, not through mass layoffs, and that promotion rates from SDR to account executive have dropped significantly. It is written by a sales-software company and cites other vendors.",
        source: "ZoomInfo story distributed by Stacker, Aug 12, 2026",
        url: "https://krdo.com/stacker-business-economy/2026/08/12/ai-is-reshaping-gtm-careers-especially-at-entry-level/",
      },
      {
        text: "Not every source says the function is shrinking. The same Aug to Sep 2026 survey found 53% of organizations grew SDR headcount over the past year, 25% held steady and 23% cut, and its leaders reported average SDR quota attainment of 82%. That survey asked leaders of existing teams, so it cannot show how hard it is to get hired onto one. The sources disagree, and we would rather show you both.",
        source: "memoryBlue, The State of Sales Development 2026",
        url: "https://memoryblue.com/collateral/the-state-of-sales-development-2026/",
      },
    ],
    aiAngle: {
      intro:
        "AI is changing the SDR job, but the data does not show the job disappearing. It shows some junior seats not being refilled and new AI skills being expected.",
      points: [
        {
          text: "78% of SDR teams use AI. Only 16% use autonomous AI SDR agents (13% alongside people, 3% as a partial replacement) and 59% never have. Of the 14 organizations using AI agents as a partial replacement, half cut headcount, a group the report itself calls too small to generalize from.",
          source: "memoryBlue, The State of Sales Development 2026 (Aug 26 to Sep 20, 2026)",
          url: "https://memoryblue.com/collateral/the-state-of-sales-development-2026/",
        },
        {
          text: "AI-native companies more than doubled their SDR headcount year over year, even as SDR job posts overall fell 21%. The report names Cursor, Decagon and OpenAI among AI companies hiring SDRs.",
          source: "Growth Unhinged (Kyle Poyar), May 20, 2026",
          url: "https://www.growthunhinged.com/p/who-s-actually-hiring-in-gtm-right-now",
        },
        {
          text: "Betts says some companies are moving from the SDR title to \"Sales Development Analyst,\" where people are expected to arrive already fluent in AI tools for outreach, research and reporting, and calls AI fluency the current hiring baseline for go-to-market roles.",
          source: "Betts Recruiting, Apr 28, 2026",
          url: "https://bettsrecruiting.com/blog/top-sdr-compensation-trends-in-tech-for-2026/",
        },
      ],
    },
    voices: [
      {
        quote: "Nobody mentioned that requirement the first two times.",
        source: "Senior SDR passed over for an account executive seat for the third time in 2.5 years. RepVue Community, Nov 16, 2026",
        url: "https://www.repvue.com/community/posts/passed-over-for-ae-a-third-time",
      },
      {
        quote: "three people on my team have left since August without being backfilled",
        source: "BDR asking whether to stay. RepVue Community, Nov 19, 2026",
        url: "https://www.repvue.com/community/posts/team-shrinking-and-nobody-is-saying-why",
      },
      {
        quote: "Severance is only 4 weeks",
        source: "Laid-off SDR weighing a 6-month contract SDR role at the old base with no variable pay. RepVue Community, Nov 20, 2026",
        url: "https://www.repvue.com/community/posts/contract-sdr-role-or-keep-waiting",
      },
      {
        quote: "I can't even get an interview for an SDR spot.",
        source: "Experienced account manager and SDR trying to switch industries. RepVue Community, Oct 9, 2026",
        url: "https://www.repvue.com/community/posts/switching-industries-advice",
      },
      {
        quote: "no shows run about 30% for me",
        source: "SDR whose plan pays on meetings held, not booked, with a quota of 20 held a month. RepVue Community, Nov 3, 2026",
        url: "https://www.repvue.com/community/posts/comp-plan-math",
      },
    ],
    synthesis: [
      "The sources agree on a few hard things. The entry door is narrower than the marketing suggests (SDR job posts down 21% in the first half of 2026, and recruiters saying entry-level go-to-market roles have declined). Pay has barely moved (median on-target earnings of $80,000 to $90,000, flat since 2022 in one benchmark). And only about 57% to 60% of SDRs hit quota.",
      "The promotion story is where the marketing and the data differ most. The typical SDR stays about 19.8 months and waits about 20.9 months for a promotion, the Bridge Group found promotions have halved since 2020, and SDRs on RepVue describe being passed over for account executive seats that go to outside hires. Fast, guaranteed six-figure promotion is not what the data shows.",
      "Where the sources disagree is whether the whole SDR function is shrinking. Surveys of team leaders show more teams growing than cutting, while job-post data shows fewer new openings. Both can be true: fewer entry-level openings, and the teams that exist still hiring and keeping people. We would rather you go in knowing the honest range than find it out three months into a day of about 112 outreach touches.",
      "We're keeping our current training partnership for this path because the entry-level pay and the on-ramp itself are real. But we'd rather you go in knowing the honest numbers.",
    ],
    forWhom: [
      "People with real customer-facing or resilience experience (retail, hospitality, service, military) who can handle daily rejection at volume and a pay plan that depends on meetings held.",
      "People who go in expecting realistic total pay of about $55,000 to $90,000 and a wait of around 20 months for a promotion, not a fast, guaranteed six-figure track.",
      "People willing to apply widely, build skills with AI sales tools, and stay with a slow search.",
    ],
    notForWhom: [
      "Anyone counting on a guaranteed job or a fast six-figure track after a short course. A 2022 state attorney general lawsuit over a tech sales course's job guarantee, and the current hiring data, both argue against that.",
      "Anyone who cannot handle daily rejection and a quota that only about 57% to 60% of SDRs reach.",
      "Anyone who needs steady income right away. Median annual turnover in the role is 40%, and SDRs are posting about layoffs and contract roles with no variable pay.",
    ],
    faq: [
      {
        question: "Is tech sales worth it in 2026?",
        answer: "It can be, for the right person, but it is harder than the marketing says. Median SDR pay is about $60,000 base and $80,000 to $90,000 on-target earnings, which is only paid in full if you hit quota, and only about 57% to 60% of SDRs do. New SDR job posts at US digital-native B2B companies were down 21% in the first half of 2026, and the typical SDR waits about 20.9 months for a promotion while staying about 19.8 months. A survey of team leaders in August and September 2026 found more teams growing than cutting, so the sources disagree on how much the role is shrinking.",
      },
      {
        question: "Is it hard to get hired as an SDR in 2026?",
        answer: "Openings are down, but the role is not gone. Job-post data for the first half of 2026 shows new SDR posts down 21%, a recruiting firm says entry-level go-to-market roles have declined as companies adopt AI tools, and SDRs on RepVue describe long searches and being passed over for promotions. A survey of 574 SDR leaders (Aug 26 to Sep 20, 2026) found 53% of organizations grew SDR headcount and 23% cut it. That survey asked team leaders, so it cannot show how hard hiring is for a first-time applicant.",
      },
      {
        question: "How much do tech sales reps (SDRs) actually make?",
        answer: "RepVue's data from 8,073 verified submissions shows a median base of $60,000 and median on-target earnings of $90,000 as of November 2026. The Bridge Group's 2025 benchmark of 351 companies found $80,000 OTE ($55,000 base, $25,000 variable), unchanged since 2022. OTE assumes you hit quota, and RepVue shows 57.5% of SDRs do. The six-figure numbers in marketing usually describe account executives, not SDRs.",
      },
      {
        question: "How long does it take to get promoted from SDR to account executive?",
        answer: "In the 2026 memoryBlue survey of SDR leaders, average time to promotion was 20.9 months while average SDR tenure was 19.8 months, and roughly four in five organizations lose the typical SDR at or before the promotion point. The Bridge Group found promotions made up 16% of SDRs in 2024, down from 34% in 2020.",
      },
      {
        question: "Will AI replace SDRs?",
        answer: "The data so far does not show that. In the 2026 memoryBlue survey, 78% of SDR teams use AI but only 16% use autonomous AI SDR agents. AI-native companies more than doubled their SDR headcount over the past year according to the H1 2026 hiring report, while a ZoomInfo analysis says most junior reductions are roles that are not backfilled after someone leaves. Nobody can say what happens next, so treat any single prediction with care.",
      },
    ],
    sources: [
      { label: "RepVue, Sales Development Representative salary page (viewed Nov 21, 2026)", url: "https://www.repvue.com/salaries/sales-development-representative" },
      { label: "RepVue Community, SDR forum (public posts, Oct and Nov 2026)", url: "https://www.repvue.com/community/sdr" },
      { label: "memoryBlue, The State of Sales Development 2026 (survey Aug 26 to Sep 20, 2026)", url: "https://memoryblue.com/collateral/the-state-of-sales-development-2026/" },
      { label: "The Bridge Group, 2025 SDR Models, Motions & Metrics report (Feb 6, 2025)", url: "https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group" },
      { label: "Growth Unhinged, Who's actually hiring in GTM right now (May 20, 2026)", url: "https://www.growthunhinged.com/p/who-s-actually-hiring-in-gtm-right-now" },
      { label: "Betts Recruiting, Top SDR Compensation Trends in Tech for 2026 (Apr 28, 2026)", url: "https://bettsrecruiting.com/blog/top-sdr-compensation-trends-in-tech-for-2026/" },
      { label: "SaaStr, The Great SDR Downsizing (Emergence Capital survey, April 2025)", url: "https://www.saastr.com/the-great-sdr-downsizing-36-of-b2b-companies-cut-sales-development-teams-in-2025/" },
      { label: "ZoomInfo via Stacker, AI is reshaping GTM careers, especially at entry level (Aug 12, 2026)", url: "https://krdo.com/stacker-business-economy/2026/08/12/ai-is-reshaping-gtm-careers-especially-at-entry-level/" },
    ],
  },
  {
    slug: "software-engineering-hype-vs-reality",
    pathId: "swe",
    title: "Software Engineering: Hype vs. Reality",
    dek: "Is software engineering still a good career? What two programs advertise, next to current pay and hiring numbers and research on AI and early career jobs.",
    shortAnswer: {
      heading: "Is software engineering still a good career?",
      text: "Yes for the long run, but getting in is harder than it was. The Bureau of Labor Statistics projects 10% job growth from 2025 to 2035 and puts the median software developer wage at $135,980 (May 2025). New grad hiring at major tech companies is down roughly 65% from 2019, according to SignalFire. Plan for a longer search and build work you can show.",
    },
    updated: "December 2026",
    hypeIntro: "What two programs advertise, taken from their own pages. Read the full terms yourself before you pay anyone.",
    hype: [
      {
        text: "One coding bootcamp advertises a 100% tuition refund if you meet its requirements and still get no job offers paying $50,000 a year within 10 months after graduation. The requirements include applying to at least 10 jobs a week after week 12 and posting 5 or more GitHub contributions a week.",
        source: "Metana job guarantee page, read December 2026",
        url: "https://metana.io/job-guarantee/",
      },
      {
        text: "Another lists a self-paced software engineer program for career changers with no coding background who want their first developer job: 88 hours, at 7 to 9 hours a week.",
        source: "Coding Temple homepage, read December 2026",
        url: "https://www.codingtemple.com",
      },
    ],
    realityData: [
      {
        text: "Pay and long-run demand are strong. The median wage for software developers was $135,980 in May 2025. Jobs for developers, quality assurance analysts and testers are projected to grow 10% from 2025 to 2035, with about 106,100 openings a year. These numbers cover the whole workforce, not a first job.",
        source: "U.S. Bureau of Labor Statistics, software developers",
        url: "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm",
      },
      {
        text: "The job title matters. Jobs for computer programmers are projected to fall 7% from 2025 to 2035.",
        source: "U.S. Bureau of Labor Statistics, computer programmers",
        url: "https://www.bls.gov/ooh/computer-and-information-technology/computer-programmers.htm",
      },
      {
        text: "US software development job postings rose almost 15% after late February 2025, but were still 27.5% below their pre-pandemic level (data through June 2026). Senior roles made up 71% of the increase between May 2025 and May 2026.",
        source: "Indeed Hiring Lab, July 2026",
        url: "https://hiringlab.indeed.com/2026/07/08/ai-and-job-postings-from-destruction-to-creation/",
      },
      {
        text: "Compared with 2019, new grad and entry-level hiring is down roughly 65% at major tech companies and about 76% at early stage startups.",
        source: "SignalFire State of Talent Report 2026",
        url: "https://www.signalfire.com/blog/signalfire-state-of-talent-report-2026",
      },
      {
        text: "Among professional developers who answered Stack Overflow's survey, the share aged 18 to 24 fell from 20.13% in 2022 to 14.2% in 2025. This is a survey, not a count of every developer.",
        source: "Stack Overflow Developer Survey, 2025",
        url: "https://survey.stackoverflow.co/2025/developers",
      },
      {
        text: "Some training programs have closed. Southern New Hampshire University announced in 2023 that it would close Kenzie Academy to new students. Epicodus, a Portland coding school, said in early 2024 it did not have the money to stay open.",
        source: "Inside Higher Ed, January 2025",
        url: "https://www.insidehighered.com/news/tech-innovation/teaching-learning/2025/01/09/changes-boot-camp-marks-signal-shifts-workforce",
      },
      {
        text: "We did not find a current, neutral, industry-wide bootcamp job placement rate that we could confirm. Ask any program for its audited numbers, what it counts as employed, and how many students it left out.",
      },
    ],
    aiAngle: {
      intro: "The clearest research we found is about workers early in their careers. It describes a pattern, and its authors say it does not prove that AI caused it.",
      points: [
        {
          text: "In jobs most exposed to AI, employment for 22 to 25 year olds was about 19% below where it would be if it had kept pace with workers the same age in less exposed jobs. The study used payroll data through June 2026. Experienced workers showed no comparable gap.",
          source: "Stanford Digital Economy Lab, \"Canaries in the Coal Mine,\" revised August 2026",
          url: "https://digitaleconomy.stanford.edu/news/canariesaug26/",
        },
        {
          text: "The gap appears to come mainly from companies hiring fewer young workers, not from more of them losing jobs.",
          source: "Stanford Digital Economy Lab",
          url: "https://digitaleconomy.stanford.edu/news/canariesaug26/",
        },
        {
          text: "The authors call these early, descriptive signals rather than proof of cause, so treat them as a warning to plan around, not a verdict on your future.",
          source: "The study's publication page",
          url: "https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects-of-artificial-intelligence/",
        },
      ],
    },
    voices: [],
    synthesis: [
      "This is not a dying field. The long-run numbers from the Bureau of Labor Statistics are strong. Getting the first job is the hard part right now: entry-level hiring is well below where it was in 2019, and recent growth in job postings has leaned toward senior roles.",
      "We're keeping our current training partnership for this path because the field itself remains real and the training is legitimate. But if you're going in expecting a quick jump to a six-figure job, the numbers above don't support that, and we'd rather tell you upfront.",
    ],
    forWhom: [
      "People who can plan for a long job search after training, not a few weeks.",
      "People who will build work they can show, such as finished projects, and will ask for referrals instead of only applying cold.",
      "People who enjoy solving problems with code enough to keep learning after the course ends.",
    ],
    notForWhom: [
      "Anyone counting on a fast, guaranteed result because of a program's advertising.",
      "Anyone who cannot keep going through a long and sometimes discouraging search for a first job.",
    ],
    faq: [
      {
        question: "Is software engineering still a good career in 2026?",
        answer: "For the long run, yes. The Bureau of Labor Statistics projects 10% job growth from 2025 to 2035 and puts the median software developer wage at $135,980 (May 2025). Getting a first job is harder: SignalFire reports new grad hiring at major tech companies is down roughly 65% from 2019.",
      },
      {
        question: "Is software engineering still in demand?",
        answer: "Yes, but more for experienced people. US software job postings on Indeed rose almost 15% after late February 2025, yet stayed 27.5% below their pre-pandemic level as of June 2026, and senior roles made up 71% of the increase from May 2025 to May 2026.",
      },
      {
        question: "Is a coding bootcamp worth it in 2026?",
        answer: "It depends on the program and on you. We could not confirm a current industry-wide placement rate, so ask each program for audited numbers, its definition of employed, and the exact refund terms. Some job guarantees require a set number of applications every week.",
      },
      {
        question: "Will AI replace software engineers?",
        answer: "The research we found points to fewer young workers being hired in AI-exposed jobs, not to experienced workers being replaced. A Stanford study found employment for 22 to 25 year olds in those jobs about 19% behind, as of June 2026, and its authors say this does not prove cause.",
      },
      {
        question: "Is it too late to become a software engineer?",
        answer: "No. The long-run outlook is still strong. Expect the first job to take real effort: build projects you can show, ask for referrals, and give yourself more time than an advertisement suggests.",
      },
    ],
    sources: [
      {
        label: "U.S. Bureau of Labor Statistics, Software Developers (Occupational Outlook Handbook)",
        url: "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm",
      },
      {
        label: "U.S. Bureau of Labor Statistics, Computer Programmers",
        url: "https://www.bls.gov/ooh/computer-and-information-technology/computer-programmers.htm",
      },
      {
        label: "Indeed Hiring Lab, AI and Job Postings, July 8, 2026",
        url: "https://hiringlab.indeed.com/2026/07/08/ai-and-job-postings-from-destruction-to-creation/",
      },
      {
        label: "SignalFire, State of Talent Report 2026",
        url: "https://www.signalfire.com/blog/signalfire-state-of-talent-report-2026",
      },
      {
        label: "Stack Overflow Developer Survey 2025",
        url: "https://survey.stackoverflow.co/2025/developers",
      },
      {
        label: "Stack Overflow Developer Survey 2022",
        url: "https://survey.stackoverflow.co/2022/",
      },
      {
        label: "Stanford Digital Economy Lab, Canaries in the Coal Mine, August 2026",
        url: "https://digitaleconomy.stanford.edu/news/canariesaug26/",
      },
      {
        label: "Stanford Digital Economy Lab, publication page",
        url: "https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects-of-artificial-intelligence/",
      },
      {
        label: "Inside Higher Ed, Have Coding Boot Camps Lost Their Appeal?, January 2025",
        url: "https://www.insidehighered.com/news/tech-innovation/teaching-learning/2025/01/09/changes-boot-camp-marks-signal-shifts-workforce",
      },
      {
        label: "Inside Higher Ed, Southern New Hampshire Shuttering Kenzie Academy, August 2023",
        url: "https://www.insidehighered.com/news/tech-innovation/teaching-learning/2023/08/24/southern-new-hampshire-closing-coding-boot-camp",
      },
      {
        label: "Metana job guarantee page",
        url: "https://metana.io/job-guarantee/",
      },
      {
        label: "Coding Temple homepage",
        url: "https://www.codingtemple.com",
      },
    ],
  },
  {
    slug: "cybersecurity-hype-vs-reality",
    pathId: "itsec",
    title: "Cybersecurity & IT: Hype vs. Reality",
    dek: "Is there really a cybersecurity talent shortage? What cert-prep and training marketing claims, checked against real hiring data and what a CISA advisor has said about the shortage narrative itself.",
    updated: "August 2026",
    hype: [
      {
        text: "A common claim across cert-prep and career-change marketing: get a single entry cert like CompTIA Security+, and that's enough on its own to break into a security role, no other experience required.",
      },
      {
        text: "A recurring \"career-changer to six-figure analyst in 12-16 weeks\" narrative shows up across bootcamp and course advertising, sometimes framed as \"barista to pentester\" in a few months.",
      },
      {
        text: "The most commonly recycled hype-adjacent statistic in this space: a \"3.5 million\" or \"4.8 million unfilled cybersecurity jobs\" figure, used to imply the field is desperate for newcomers and hiring is easy.",
      },
      {
        text: "Self-reported job placement rates, often 85%+, advertised without third-party audit, is a documented pattern across training programs in this space.",
      },
    ],
    realityData: [
      {
        text: "The 4.8 million global \"workforce gap\" figure is real and grew 19% year over year, but ISC2's own methodology note describes it as \"perceived staffing need based on organizational surveys,\" not a direct count of open, fillable, entry-level jobs. It measures how understaffed employers feel, weighted toward mid and senior roles, not how many entry-level seats are actually open.",
        source: "ISC2, 2025 Cybersecurity Workforce Study, isc2.org",
      },
      {
        text: "A CISA cybersecurity advisor has publicly pushed back on the shortage narrative itself, characterizing it as partly a myth driven by inadequate salaries and poor job or location fit rather than a true talent void.",
        source: "AFCEA Signal, \"Is the Cyber Workforce Shortage a Myth?\" (quoting Klint Walker, CISA)",
      },
      {
        text: "Entry-level hiring tells a different story than the shortage number suggests: in one recent labor-market analysis, only 17% of employers actively recruited entry-level talent (down from 25%), 63% of postings wanted 2-6 years of experience, and 31% of organizations made zero entry-level cybersecurity hires in the prior year despite reporting a shortage. This data is UK-sourced, but the pattern is widely described as similar in the US.",
        source: "UK Cyber Security Skills in the Labour Market report, 2025",
      },
      {
        text: "Real entry-level SOC (Security Operations Center) analyst pay varies a lot by source: reported averages range from roughly $58K to $90K depending on how \"entry-level\" is defined, with a 25th-75th percentile band closer to $40K-$62K. That's a wide, source-dependent spread, worth treating as a range rather than a single number, and it runs below our own $78K-$100K Income Snapshot figure for this path, which likely reflects 1-2 years of experience rather than a true first day on the job.",
      },
      {
        text: "CompTIA Security+ genuinely is valued: it's the second most requested certification in US cybersecurity job postings. But it's consistently described as \"the minimum needed to be taken seriously,\" not sufficient alone, pairing it with real hands-on skill (home labs, Wireshark, Splunk, CTF platforms) is the difference employers describe looking for.",
        source: "CyberSeek certification-demand data",
      },
      {
        text: "There's a real contradiction worth naming: the same industry's own hiring-trends research found 90% of hiring managers would consider a candidate with only general IT experience (no cyber-specific background), and 89% would consider a candidate with only an entry-level cert and no experience. But actual job postings often don't reflect that stated openness, which is the catch-22 many career-changers describe: employers say they're open to it, then post reqs wanting years of experience anyway.",
        source: "ISC2, 2025 Cybersecurity Hiring Trends Study",
      },
      {
        text: "The long-run outlook remains genuinely strong: information security analyst roles are projected to grow 29% from 2024 to 2034, one of the fastest-growing occupations tracked.",
        source: "BLS Occupational Outlook Handbook, bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm",
      },
    ],
    aiAngle: {
      intro:
        "Multiple independent write-ups converge on the same theme here: augmentation and role-flattening, not full elimination, but it directly targets the classic first rung into this field.",
      points: [
        {
          text: "The consistent, better-corroborated pattern across independent security-industry commentary: AI is absorbing Tier-1 SOC work specifically, log triage, alert correlation, initial ticket sorting, while demand grows for people who can validate AI output, do detection engineering, and threat-hunt.",
        },
        {
          text: "This matters directly for career-changers because Tier-1 SOC analyst work, the traditional first job after getting a cert, is exactly the task category AI security tooling is being built to automate. That's a real, structural headwind on the classic on-ramp, separate from and in addition to the entry-level hiring gap above.",
        },
      ],
    },
    voices: [
      {
        quote:
          "The shortage is partly a myth, driven by inadequate salaries and job or location fit, not a true talent void.",
        source: "Klint Walker, CISA cybersecurity advisor, quoted in AFCEA Signal",
      },
    ],
    synthesis: [
      "This isn't a bait-and-switch field: real growth, a real pay ceiling, and real demand exist, and the 29% projected growth rate is genuinely one of the strongest of any occupation tracked. But the on-ramp marketed to career-changers, get a cert, ride a 3.5-4.8 million job shortage into a fast hire, mischaracterizes what that shortage actually is. It's real at the aggregate, experienced level, and largely illusory at the entry level: employers report feeling understaffed while simultaneously not budgeting for, recruiting for, or training entry-level hires.",
      "Layer an AI headwind on top: the Tier-1 SOC work that used to be the standard first job is exactly what security AI tooling is being built to absorb. The honest framing is that the destination is real, but the on-ramp is narrower and slower than advertised, and by most accounts getting narrower, not staying still.",
      "We're keeping our current training partnership for this path because certs and hands-on skill are genuinely valued by hiring managers, per their own research. They're just not sufficient alone the way a lot of marketing implies.",
    ],
    forWhom: [
      "People willing to build general IT, helpdesk, or sysadmin experience first, rather than jumping straight to a \"security analyst\" title with no IT background at all.",
      "People who treat certs as a door-opener paired with real hands-on skill (home labs, CTFs, Wireshark, Splunk, scripting), not a credential that alone closes the deal.",
      "People targeting a realistic 6-18 month runway, not a 12-16 week bootcamp-to-six-figures timeline.",
    ],
    notForWhom: [
      "Anyone expecting a single entry cert, with zero IT background, to produce a fast six-figure hire. The current hiring data doesn't support that pathway at scale.",
      "Anyone not prepared for AI increasingly absorbing the Tier-1 triage work that used to be the standard entry point.",
    ],
    faq: [
      {
        question: "Is there really a cybersecurity talent shortage?",
        answer: "Yes and no. The widely cited 4.8 million global \"workforce gap\" is real, but ISC2's own methodology describes it as employers' perceived staffing need from surveys, not a count of actual open entry-level jobs. It's weighted toward mid and senior roles. Meanwhile only 17% of employers actively recruit entry-level talent, and 31% made zero entry-level hires in the prior year despite reporting a shortage. A CISA cybersecurity advisor has publicly called the shortage narrative partly a myth, driven more by pay and job-fit issues than a true talent void.",
      },
      {
        question: "Is CompTIA Security+ enough to get hired?",
        answer: "Not alone. It's genuinely valued, the second most requested certification in US cybersecurity postings, but it's consistently described as the minimum needed to be taken seriously, not a credential that closes the deal by itself. Pairing it with real hands-on skill (home labs, CTFs, tools like Wireshark or Splunk) is what employers describe actually looking for.",
      },
      {
        question: "How do I get started in cybersecurity with no experience?",
        answer: "The most consistent advice across practitioner sources: build general IT, helpdesk, or sysadmin experience first rather than aiming straight for a security analyst title, then layer on a cert and demonstrable hands-on projects. Employers say they're open to candidates with IT-only experience or entry-level certs alone, but actual job postings often still ask for 2-6 years of experience, so budget for a real search, not a fast one.",
      },
      {
        question: "Is cybersecurity oversaturated?",
        answer: "Not at the senior level, where real demand and a 29% projected growth rate through 2034 hold up. At the entry level, it's more competitive than the shortage headlines suggest: only 11% of the global cyber workforce is under 30, and AI tools are increasingly absorbing the Tier-1 SOC work that used to be the standard first job.",
      },
    ],
    sources: [
      "ISC2, 2025 Cybersecurity Workforce Study, isc2.org",
      "ISC2, 2025 Cybersecurity Hiring Trends Study, isc2.org",
      "AFCEA Signal, \"Is the Cyber Workforce Shortage a Myth?\", afcea.org",
      "BLS Occupational Outlook Handbook, bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm",
      "UK Cyber Security Skills in the Labour Market report, 2025",
      "CyberSeek certification and job-posting data",
      "Cert-prep and cybersecurity training marketing pages, reviewed directly",
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export function getGuideForPath(pathId: PathId) {
  return guides.find((g) => g.pathId === pathId);
}
