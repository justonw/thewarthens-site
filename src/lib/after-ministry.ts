// The notes page for the video "3 Lessons I Learned About God After Leaving Ministry".
// The words come from the video's transcript, lightly edited for reading.
// The player appears at AM_VIDEO_GOES_LIVE, the time the video is scheduled to publish on YouTube.

export const AM_PATH = "/faith/after-leaving-ministry";
export const AM_TITLE = "3 Lessons I Learned About God After Leaving Ministry";
export const AM_SEO_TITLE = "3 Lessons About God After Leaving Ministry | The Warthens";
export const AM_DESCRIPTION =
  "Left your church or stepped back from ministry? Atiya shares three lessons on obedience, doubt and mental health, with Scripture and questions to reflect on.";
export const AM_PUBLISHED = "2026-12-23";
export const AM_COVER = "/faith/after-ministry-cover-2.jpg";
export const AM_COVER_ALT =
  "Illustration: Atiya looking down beside a figure of light, next to an old photo of Atiya speaking in ministry. Text: Leaving ministry taught me this.";
export const AM_VIDEO_ID = "INasKLuTxkk";
export const AM_VIDEO_GOES_LIVE = "2026-12-23T11:00:00-05:00";
export const AM_VIDEO_NOTICE = "The video goes live December 23 at 11:00 AM Eastern.";
export const WHY_VIDEO_ID = "McXD35540wU";

export type Verse = { ref: string; version: "NLT" | "NKJV"; text: string };
export type Lesson = {
  id: string;
  n: number;
  title: string;
  summary: string;
  paragraphs: string[];
  verses: Verse[];
  after?: string;
  question: string;
};

export const intro = [
  "I remember the first Sunday after leaving ministry. I had served faithfully for 15 years, and that Sunday I woke up and just sat on my bed. I didn’t know where I was going to go or what I was going to do. I learned a lot about God in that season.",
  "Maybe you’re struggling with the decision to leave, maybe you have left, or maybe you’re not in church at all. Whatever the case, these are three things I learned.",
];

export const lessons: Lesson[] = [
  {
    id: "lesson-1",
    n: 1,
    title: "God honors obedience",
    summary: "Take the step He is asking you to take.",
    paragraphs: [
      "Leaving was not an overnight decision. It was a process that happened over years, and it really started in 2020, a traumatic season for so many of us. My husband and I were processing things we saw and experienced, and it took a while to be bold enough to say we were moving on.",
      "I related to Abraham taking a step of faith without knowing where he was going (Hebrews 11:8). We walked away from a whole community. Our kids were in school there. It was not easy, but I kept hearing that still small voice: it’s time.",
      "We were afraid, because we didn’t know what would happen. We took the step anyway. We sold our house, moved back to where I’m from, and watched the Lord open doors.",
    ],
    verses: [
      { ref: "Genesis 12:1", version: "NLT", text: "The Lord had said to Abram, ‘Leave your native country, your relatives, and your father’s family, and go to the land that I will show you.’" },
      { ref: "Isaiah 1:19", version: "NKJV", text: "If you are willing and obedient,\nYou shall eat the good of the land;" },
    ],
    question: "Is there a step God has been asking you to take that fear has kept you from?",
  },
  {
    id: "lesson-2",
    n: 2,
    title: "Bring your fears and doubts to God",
    summary: "He is not afraid of your questions.",
    paragraphs: [
      "I was taught that you don’t question God. But if I was honest, I had a lot of doubts, fears and questions. Why was I there so long? Had I done enough, said enough, helped enough people? What do I say to people who ask why I left?",
      "My faith was very shaky. So I set aside my religious idea of being perfect and told the Lord, in my prayer closet, that there was a lot I didn’t understand. It became my own season of deconstruction, and I knew I couldn’t stay there. I had to rebuild the foundation.",
      "Think about Thomas. He wasn’t there when Jesus first appeared to the disciples, and we know him for doubting. Jesus didn’t turn him away. He came to him and invited him to see and believe (John 20:24-29).",
    ],
    verses: [
      { ref: "Psalm 62:8", version: "NKJV", text: "Trust in Him at all times, you people;\nPour out your heart before Him;\nGod is a refuge for us. Selah" },
    ],
    after:
      "I found refuge in God. I realized I had spent so much time building my life on the opinions of people that I had forgotten the real reason I was called to serve. He restored me. When I brought Him my questions, He showed me more of Himself than I had known.",
    question: "What is a hard question you have for God? Ask Him.",
  },
  {
    id: "lesson-3",
    n: 3,
    title: "God cares about our mental health",
    summary: "All of you matters to Him.",
    paragraphs: [
      "I was serving and giving so much of myself without making my own mental health a priority. I thought it was okay to give until there was nothing left. I learned that the Lord wants us healthy, in body and in mind.",
      "In 2020 I prayed a simple prayer: God, if You want me to be in therapy, send a therapist. Soon after, a clinician called me for a reference on a friend. My husband was in the hospital with COVID, and it was a dark day. When she asked how I was doing, I told a complete stranger the truth, then asked if she was taking new patients. She was. God used that time to help me heal.",
      "If you have gone through spiritual abuse or church hurt, keep praying and seeking God. I also encourage you to find a professional you can speak with. He led me to the right person.",
    ],
    verses: [
      { ref: "3 John 1:2", version: "NKJV", text: "Beloved, I pray that you may prosper in all things and be in health, just as your soul prospers." },
      { ref: "1 Peter 5:7", version: "NKJV", text: "casting all your care upon Him, for He cares for you." },
    ],
    after: "John wrote those first words as a prayer for his friend Gaius (3 John 1:1). God cares about every part of who we are.",
    question: "Who could you talk to this week about what you are carrying?",
  },
];

export const today = [
  "Sundays for us are still a journey. We attend a church, bring our children and share in the community. I have learned that my relationship with God is much bigger than what happens on Sunday.",
  "I launched a Bible study so I can keep teaching His word and offer a community for women. My husband and I study Scripture together, and I protect my quiet time with the Lord.",
  "The biggest lesson is that God did not forsake me. In your darkest hour, know that the Lord is with you. Keep drawing near to Him.",
];
