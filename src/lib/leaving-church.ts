// "Should You Leave Your Church?": the resource page built around the video "We Left our Church after these 3 SIGNS".
// It is written for people searching things like "when to leave your church", "is my church a cult", "NAR" and
// "Word of Faith". Rules for this page:
//  - No church name, no pastor name, and no label ("cult", "NAR", "Word of Faith") put on any real church or living person.
//  - Scripture: the lines read in the video use the NASB 2020 wording exactly as read there (and James 3:17 in the NKJV).
//    Every other verse is the World English Bible (WEB), which is public domain. Each passage shows its own label.
//  - No made-up numbers. Anything about other researchers is attributed to them and listed in `sources`.
//  - No em dashes anywhere.

export const LC_PATH = "/faith/leaving-your-church";
export const LC_TITLE = "Should You Leave Your Church?";
export const LC_PUBLISHED = "2026-12-16";
export const LC_MODIFIED = "2026-12-16";

// Search-result text (title 40 to 60 characters, description 110 to 160).
export const lcSeoTitle = "Should You Leave Your Church? 3 Signs and Questions to Ask";
export const lcSeoDescription =
  "Signs you should leave your church, from a former pastor: questions to ask first, how to spot spiritual abuse and a controlling church, and how to leave well.";

export const lcDek =
  "Three signs we saw after 15 years in ministry, the questions to ask before you decide, and what Scripture says. Plus plain answers on controlling churches, the New Apostolic Reformation (NAR) and the Word of Faith movement.";

// The video this page is built on (Faith Journey with The Warthens on YouTube).
export const LC_VIDEO_ID = "sUHYPpCSnSE";
export const LC_VIDEO_TITLE = "We Left our Church after these 3 SIGNS";
// Full date and time with the Eastern offset, which Google asks for in video data.
export const LC_VIDEO_UPLOADED = "2026-12-16T00:00:00-05:00";
export const LC_VIDEO_DURATION = "PT19M15S";
// The same length in seconds (19:15), used as the last chapter's end time in the video schema.
export const LC_VIDEO_SECONDS = 1155;
// A new file name each time the YouTube thumbnail changes, so browsers and social previews pick up the new picture.
// Current: the thumbnail YouTube was serving on Dec 17, 2026.
export const LC_THUMB = "/faith/leaving-church-thumbnail-v2.jpg";
export const LC_THUMB_ALT =
  "Video thumbnail: a worried couple holds an offering envelope in a church while a house with a notice on the door is shown on the right, with Juston looking concerned and the words THIS IS BAD.";

export const videoIntro =
  "After about 15 years in ministry, Juston and Atiya left. In this video, Juston walks through three signs that led them to go a different direction, reads the Scripture behind each one, and shares a personal writing from the season when he knew something was wrong.";

// Chapter times are in seconds. They match the YouTube chapters.
export const chapters = [
  { t: 0, label: "Why we left our church" },
  { t: 45, label: "Sign 1: Using scripture out of context" },
  { t: 656, label: "Sign 2: Conformity is disguised as unity" },
  { t: 947, label: "Sign 3: You are on the verge of self-destructing" },
  { t: 1108, label: "Closing advice" },
];

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export const threeQuestions = [
  "How much of the scriptural interpretation in my church is taken out of context?",
  "Is there liberty to have a voice, have a mind, and walk in unity?",
  "If I feel like I am on the verge of self-destructing, is this an environment that is conducive for my health?",
];

export type Passage = { ref: string; text: string; version: "NASB 2020" | "NKJV" | "WEB" | "His own writing" };

export type Block =
  | { kind: "p"; text: string; lead?: boolean }
  | { kind: "scripture"; passages: Passage[]; why: string }
  | { kind: "check"; title: string; items: string[] };

export type Accent = "violet" | "sky" | "rose";

export type Sign = {
  n: number;
  id: string;
  accent: Accent;
  title: string;
  summary: string;
  blocks: Block[];
};

export const signs: Sign[] = [
  {
    n: 1,
    id: "sign-1",
    accent: "violet",
    title: "Using scripture out of context",
    summary: "A verse written to someone else, about something else, used to pressure you.",
    blocks: [
      {
        kind: "p",
        lead: true,
        text: "Juston noticed this one for a long time before he was ready to confront it.",
      },
      {
        kind: "p",
        text: "To show what it looks like, he went back to a message preached while his family was part of the ministry. It was a January sermon on first fruits. Its goal was to convince people to bring a large part of their income in January so they would receive an unusual amount of favor from God. We are not naming the church or the speaker. This is about the teaching, not a person.",
      },
      {
        kind: "p",
        text: "The message started in Exodus 23:16-19. Here is what the passage says and who it was written to.",
      },
      {
        kind: "check",
        title: "Check the verse before you accept the claim",
        items: [
          "Who was it written to? Exodus 23 was spoken to Israel, not to the people sitting in the room.",
          "What was being given? The first fruits of the crops of the ground, brought to the house of the Lord at the harvest feasts.",
          "Does it say to give in January so the rest of your year is blessed? No. That promise is not in the passage.",
        ],
      },
      {
        kind: "p",
        text: "The message then said that praying, fasting and giving together make the threefold cord of Ecclesiastes, and that this cord opens the door to favor. Ecclesiastes 4:9-12 is about two people helping each other. Matthew 6 does teach about giving, prayer and fasting, but one at a time, and each one is to be done quietly. Matthew 6:2, the verse about giving, is about giving to the poor.",
      },
      {
        kind: "scripture",
        passages: [
          {
            ref: "Matthew 6:2",
            version: "NASB 2020",
            text: "So when you give to the poor, do not sound a trumpet before you as the hypocrites do in the synagogues and on the streets so that they will be praised by people. Truly I say to you, they have their reward in full.",
          },
          {
            ref: "Ecclesiastes 4:12",
            version: "WEB",
            text: "If a man prevails against one who is alone, two shall withstand him; and a threefold cord is not quickly broken.",
          },
        ],
        why: "Nothing in these verses says that praying, fasting and giving together make a cord that opens extra favor. Matthew 6 also does not join them into a set. Each one is done quietly for the Father.",
      },
      {
        kind: "p",
        text: "The message also used Proverbs 3:9-10. If you want to honor the Lord with your giving, the verse welcomes that. The question is whether giving is a way to earn more favor than the person next to you.",
      },
      {
        kind: "scripture",
        passages: [
          {
            ref: "Proverbs 3:9-10",
            version: "NASB 2020",
            text: "Honor the Lord from your wealth,\nAnd from the first of all your produce;\nThen your barns will be filled with plenty,\nAnd your vats will overflow with new wine.",
          },
          {
            ref: "1 Corinthians 13:3",
            version: "NASB 2020",
            text: "And if I give away all my possessions to charity, and if I surrender my body so that I may glory, but do not have love, it does me no good.",
          },
        ],
        why: "Giving can honor God. Giving as a way to get a higher level of favor does not, and Paul says even giving everything away without love does you no good.",
      },
      {
        kind: "p",
        text: "In the message, keeping the first fruit was said to make the rest of your money cursed, and giving more was said to make God value and favor you a little more than the person beside you. That is the claim Scripture speaks to most directly.",
      },
      {
        kind: "scripture",
        passages: [
          { ref: "Romans 2:11", version: "NASB 2020", text: "For there is no partiality with God." },
          {
            ref: "Ephesians 6:9",
            version: "NASB 2020",
            text: "And masters, do the same things to them, and give up threatening, knowing that both their Master and yours is in heaven, and there is no partiality with Him.",
          },
          {
            ref: "1 Peter 1:17-19",
            version: "NASB 2020",
            text: "If you address as Father the One who impartially judges according to each one's work, conduct yourselves in fear during the time of your stay on earth; knowing that you were not redeemed with perishable things like silver or gold from your futile way of life inherited from your forefathers, but with precious blood, as of a lamb unblemished and spotless, the blood of Christ.",
          },
        ],
        why: "Three different writers say the same thing: God has no favorites, and we were not bought with money. A bigger gift does not move you up in his eyes.",
      },
      {
        kind: "p",
        text: "Juston was one of the pastors. He decided he could not stand on a Sunday and clap for that message while people who looked up to him watched. He still believes believers will do good works. What he could not accept was the idea that a large gift gives you a higher level of favor than your brothers and sisters.",
      },
      {
        kind: "check",
        title: "Questions to ask when a verse is used to ask for something",
        items: [
          "Who was this verse first written to, and what was happening then?",
          "Does the rest of the chapter say the same thing the speaker says?",
          "Is the speaker asking for money, time or obedience on the strength of one verse?",
          "Can you look it up yourself and ask a question without being treated as a problem?",
        ],
      },
      {
        kind: "scripture",
        passages: [
          {
            ref: "Acts 17:11",
            version: "NASB 2020",
            text: "Now these people were more noble-minded than those in Thessalonica, for they received the word with great eagerness, examining the Scriptures daily to see whether these things were so.",
          },
        ],
        why: "The Bereans listened with eagerness and then checked what they heard against Scripture. That is the example to follow.",
      },
    ],
  },
  {
    n: 2,
    id: "sign-2",
    accent: "sky",
    title: "Conformity is disguised as unity",
    summary: "Being told to line up and stay quiet is not the same as being one.",
    blocks: [
      {
        kind: "p",
        lead: true,
        text: "Conformity means everyone lines up and does it one way, no matter what they think. Unity is people who think for themselves and reach one mind together.",
      },
      {
        kind: "scripture",
        passages: [
          {
            ref: "James 3:17",
            version: "NASB 2020",
            text: "But the wisdom from above is first pure, then peace-loving, gentle, reasonable, full of mercy and good fruits, impartial, free of hypocrisy.",
          },
          {
            ref: "James 3:17",
            version: "NKJV",
            text: "But the wisdom that is from above is first pure, then peaceable, gentle, willing to yield, full of mercy and good fruits, without partiality and without hypocrisy.",
          },
        ],
        why: "The NKJV says wisdom from above is willing to yield. A leader who answers every question with 'my way or the highway' is not showing that wisdom, and that is not unity.",
      },
      {
        kind: "p",
        text: "In some church settings, the pastor is compared to Moses. Moses led all of God's people at once. Who leads all of God's people today? Jesus. A pastor may look more like the people Moses appointed over smaller groups, after his father-in-law Jethro advised him to share the work.",
      },
      {
        kind: "scripture",
        passages: [
          {
            ref: "Exodus 18:21",
            version: "WEB",
            text: "Moreover you shall provide out of all the people able men which fear God: men of truth, hating unjust gain; and place such over them, to be rulers of thousands, rulers of hundreds, rulers of fifties, and rulers of tens.",
          },
        ],
        why: "Even Moses was told to share leadership with able, honest people. When a leader is raised to the level of Moses or King David, real accountability gets very hard, and a board of elders that decides together can turn into one person or one family ruling a local group.",
      },
      {
        kind: "p",
        text: "Juston and Atiya were once in an elders meeting the ministry called a life mapping meeting. A leader the organization calls an apostle, and his wife, told them that the threefold cord in the Bible was Juston, Atiya and the leader of the church. If you were told that in a church, how would you respond? You might feel that this is more conformity than unity.",
      },
      {
        kind: "p",
        text: "These signs are not always a reason to leave. If you notice something like this, speak up and try to have conversations. A real gift you can give your church is to think for yourself, read Scripture for yourself, and bring that to a shared discussion.",
      },
      {
        kind: "scripture",
        passages: [
          {
            ref: "Acts 15:6-7",
            version: "NASB 2020",
            text: "The apostles and the elders came together to look into this matter. After there had been much debate, Peter stood up and said to them, “Brothers, you know that in the early days God made a choice among you, that by my mouth the Gentiles would hear the word of the gospel and believe.",
          },
          {
            ref: "Acts 15:25",
            version: "NASB 2020",
            text: "it seemed good to us, having become of one mind, to select men to send to you with our beloved Barnabas and Paul,",
          },
        ],
        why: "The early church argued openly over whether Gentile believers should be circumcised. After much debate they became of one mind. Unity came after the discussion, not instead of it.",
      },
      {
        kind: "scripture",
        passages: [
          {
            ref: "1 Peter 5:2-3",
            version: "WEB",
            text: "Shepherd the flock of God which is among you, exercising the oversight, not under compulsion, but voluntarily, not for dishonest gain, but willingly; neither as lording it over those entrusted to you, but making yourselves examples to the flock.",
          },
        ],
        why: "Leaders are told to be examples, not to lord it over the people they serve.",
      },
      {
        kind: "check",
        title: "A test for unity",
        items: [
          "Can a member respectfully disagree with the pastor and stay in good standing?",
          "Are important decisions made by a group of elders, or by one person or one family?",
          "When someone raises a concern, is the concern heard or is the person treated as the problem?",
        ],
      },
    ],
  },
  {
    n: 3,
    id: "sign-3",
    accent: "rose",
    title: "You are on the verge of self-destructing",
    summary: "The place you are in is wearing you down, and you can feel it.",
    blocks: [
      {
        kind: "p",
        lead: true,
        text: "This does not always mean you need to leave where you are.",
      },
      {
        kind: "p",
        text: "The grass is not always greener on the other side. There are several reasons someone can feel like they are self-destructing. There may be things in your own life that need to be corrected. There may be past trauma. And there can be a toxic environment that is making you spiral faster. For Juston it was a mix of things, but in the end he believed the environment was not good for healthy spiritual growth for himself, his wife or his children.",
      },
      {
        kind: "p",
        text: "In February of 2020, he wrote down where he was. He called it My Expression. Here are two lines from it.",
      },
      {
        kind: "scripture",
        passages: [
          {
            ref: "Juston Warthen, February 21, 2020",
            version: "His own writing",
            text: "Could it be I have built my significance of purpose upon a striving to convince others of that which I am not convinced of.\n\nIt feels as though I fight to keep acceptance from men while answering the state of my heart as secondary.",
          },
        ],
        why: "This is his own writing, not Scripture. It is shown in the same box so you can read it as he wrote it.",
      },
      {
        kind: "scripture",
        passages: [
          {
            ref: "Galatians 1:10",
            version: "WEB",
            text: "For am I now seeking the favor of men, or of God? Or am I striving to please men? For if I were still pleasing men, I wouldn't be a servant of Christ.",
          },
        ],
        why: "Paul names the same tension: working for the approval of people can crowd out serving Christ.",
      },
      {
        kind: "p",
        text: "It is the Lord who saves, and every person is responsible for their own decisions and how they respond to life. Juston is grateful for his time in that ministry and for the relationships he formed. No church is perfect and no group of people is perfect.",
      },
      {
        kind: "check",
        title: "Questions to ask yourself",
        items: [
          "Am I healthier or more worn down since I joined this church?",
          "Is my marriage, and are my kids, growing in faith here?",
          "Is part of this about my own life or my past, and have I talked to someone about that?",
          "Do I feel I have to keep up an image to be accepted?",
        ],
      },
    ],
  },
];

// What to look for in a controlling church. Each marker is something a person can check, not a label for any church.
export const markers = [
  { title: "Questions are treated as rebellion", text: "Asking about a teaching is called pride, a bad attitude or a lack of faith.", cite: ["voros", "enroth-ai", "lifton-page"] },
  { title: "The leader's word outweighs Scripture", text: "A personal 'word' or opinion from the leader is expected to be obeyed even when you cannot find it in the Bible.", cite: ["voros", "lifton-page"] },
  { title: "No real accountability", text: "One person or one family makes the decisions, and no group of elders can overrule them.", cite: ["enroth-probe", "voros"] },
  { title: "Leaving has a cost", text: "People who leave are shunned, talked about or told they are out of God's will.", cite: ["enroth-ai", "enroth-probe", "lifton-page"] },
  { title: "You cannot talk about problems", text: "Speaking about a problem out loud makes you the problem. This is sometimes called the can't talk rule.", cite: ["voros"] },
  { title: "Money is tied to blessing or curse", text: "Giving is pushed hard, with a promise of favor if you give and a warning if you do not.", cite: ["enroth-probe"] },
  { title: "Image comes before truth", text: "How things look matters more than what is true, and mistakes are hidden.", cite: ["voros"] },
  { title: "Love has to be earned", text: "You are accepted when you obey and perform, and pushed to the edge when you do not.", cite: ["voros", "lifton-page"] },
  { title: "Only this group is right", text: "The group is treated as the only place where you can be right with God.", cite: ["enroth-ai", "enroth-probe", "lifton-page"] },
];

export const markerScripture: Passage[] = [
  {
    ref: "Matthew 23:4",
    version: "WEB",
    text: "For they bind heavy burdens that are grievous to be borne, and lay them on men's shoulders; but they themselves will not lift a finger to help them.",
  },
  {
    ref: "2 Corinthians 11:19-20",
    version: "WEB",
    text: "For you bear with the foolish gladly, being wise. For you bear with a man, if he brings you into bondage, if he devours you, if he takes you captive, if he exalts himself, if he strikes you on the face.",
  },
  {
    ref: "3 John 1:9-10",
    version: "WEB",
    text: "I wrote to the assembly, but Diotrephes, who loves to be first among them, doesn't accept what we say. Therefore if I come, I will call attention to his deeds which he does, unjustly accusing us with wicked words. Not content with this, neither does he himself receive the brothers, and those who would, he forbids and throws out of the assembly.",
  },
  {
    ref: "Mark 10:42-45",
    version: "WEB",
    text: "Jesus summoned them, and said to them, “You know that they who are recognized as rulers over the nations lord it over them, and their great ones exercise authority over them. But it shall not be so among you, but whoever wants to become great among you shall be your servant. Whoever of you wants to become first among you, shall be bondservant of all. For the Son of Man also came not to be served, but to serve, and to give his life as a ransom for many.”",
  },
];

export const testScripture: Passage[] = [
  {
    ref: "1 John 4:1",
    version: "WEB",
    text: "Beloved, don't believe every spirit, but test the spirits, whether they are of God, because many false prophets have gone out into the world.",
  },
  { ref: "1 Thessalonians 5:21", version: "WEB", text: "Test all things, and hold firmly that which is good." },
];

export const apostleScripture: Passage[] = [
  {
    ref: "Ephesians 2:19-20",
    version: "WEB",
    text: "So then you are no longer strangers and foreigners, but you are fellow citizens with the saints, and of the household of God, being built on the foundation of the apostles and prophets, Christ Jesus himself being the chief cornerstone;",
  },
  {
    ref: "Ephesians 4:11-13",
    version: "WEB",
    text: "He gave some to be apostles; and some, prophets; and some, evangelists; and some, shepherds and teachers; for the perfecting of the saints, to the work of serving, to the building up of the body of Christ; until we all attain to the unity of the faith, and of the knowledge of the Son of God, to a full grown man, to the measure of the stature of the fullness of Christ;",
  },
];

export const givingScripture: Passage[] = [
  {
    ref: "2 Corinthians 9:7",
    version: "WEB",
    text: "Let each man give according as he has determined in his heart; not grudgingly, or under compulsion; for God loves a cheerful giver.",
  },
  {
    ref: "1 Timothy 6:3-5",
    version: "WEB",
    text: "If anyone teaches a different doctrine, and doesn't consent to sound words, the words of our Lord Jesus Christ, and to the doctrine which is according to godliness, he is conceited, knowing nothing, but obsessed with arguments, disputes, and word battles, from which come envy, strife, insulting, evil suspicions, constant friction of people of corrupt minds and destitute of the truth, who suppose that godliness is a means of gain. Withdraw yourself from such.",
  },
];

export const leaveWell = [
  { title: "Take time with God", text: "Be still. Pray. Do not decide in the middle of your worst week." },
  { title: "Talk with people you trust", text: "Include at least one person outside your church who knows you well and will tell you the truth." },
  { title: "Write down what you saw", text: "List what happened, when, and which Scripture is involved. It helps you decide from facts, not only feelings." },
  { title: "Try an honest conversation if it is safe", text: "If you are told you are the problem for asking, that tells you something. If you feel unsafe, skip this step." },
  { title: "Leave without bitterness if you can", text: "Thank people who were kind to you. No church is perfect and no group of people is perfect." },
  { title: "Keep meeting with believers and keep reading Scripture", text: "Hebrews 10:24-25 asks us not to stop meeting together. Reading the Bible yourself, as the Bereans did, protects you wherever you go next." },
];

export type Faq = { q: string; a: string; cite?: string[] };

export const faqs: Faq[] = [
  {
    q: "How do I know when it is time to leave my church?",
    a: "Look for a pattern, not a single problem. It may be time to think seriously about leaving when you cannot ask questions without being treated as the problem, Scripture is used to pressure you, leaders answer to no one, or the environment is hurting your health, your marriage or your children. Pray, talk with people you trust outside the church, and give yourself time to decide.",
  },
  {
    q: "Is it a sin to leave a church?",
    a: "We do not find a verse that says changing churches is a sin. Hebrews 10:24-25 asks believers not to stop meeting together and to encourage one another, so the goal is to keep gathering with other believers, not to stay in one particular church no matter what.",
  },
  {
    q: "Is my church a cult?",
    a: "We do not label any church a cult. A more useful question is whether a group controls people. Look at whether questions are allowed, whether leaders are accountable, whether leaving has a cost, and whether money is tied to blessing or curse. One or two of these does not make a church controlling. Several together, over time, is a pattern to take seriously.",
  },
  {
    q: "What is the New Apostolic Reformation (NAR)?",
    a: "NAR is a name for a loosely connected group of charismatic churches and leaders who teach that the offices of apostle and prophet continue today. The term is usually credited to the late C. Peter Wagner and dates from the 1990s. It is not a denomination, some leaders who are described this way reject the label, and you cannot tell if a church is part of it just because a leader is called an apostle. Many sincere, caring believers attend these churches. We treat it as something to be mindful of, not something to fear.",
    cite: ["faithtoday", "wiki-nar", "mattera"],
  },
  {
    q: "What is the Word of Faith movement?",
    a: "Word of Faith is a charismatic stream that teaches that faith, and the words you speak, release God's promises, including health and money. Many scholars trace it to E. W. Kenyon, and Kenneth Hagin is widely credited with spreading it. It overlaps with the prosperity gospel and with seed-faith giving. Not everyone who uses these words teaches the same thing, and many people in these churches are sincere and generous. We treat it as an area to be mindful of: test each claim against Scripture.",
    cite: ["wiki-wof", "wiki-kenyon", "wiki-hagin"],
  },
  {
    q: "Does giving first fruits in January make God bless the rest of your year?",
    a: "In our reading, no. Exodus 23:16-19 spoke to Israel about the first fruits of their crops at the harvest feasts. Romans 2:11 says there is no partiality with God, and 2 Corinthians 9:7 says giving should be cheerful, not under compulsion. You can give to honor God, but Scripture does not promise a higher level of favor for a bigger gift.",
  },
  {
    q: "Should I leave a church that teaches the prosperity gospel?",
    a: "That is your decision. We would not leave over a single sermon. Ask whether the claims are tested against Scripture, whether you can question them, and whether the pressure to give is real. A steady pattern of tying money to blessing or curse, with no room to disagree, is a serious sign.",
  },
  {
    q: "How do I leave a church well?",
    a: "Take time with God, talk with people you trust, write down what you saw, and have an honest conversation if it is safe. Leave without bitterness if you can, keep meeting with other believers, and keep reading Scripture for yourself.",
  },
];

export const related = [
  { href: "/faith/topical-study/is-tithing-biblical", title: "Is Tithing Biblical?", blurb: "A verse-by-verse study of what Scripture says about tithing." },
  { href: "/faith/topical-study/answering-common-tithing-arguments", title: "Is Tithing Required? Answering Common Arguments", blurb: "Real pushback we have heard, answered one claim at a time." },
  { href: "/faith/topical-study/the-widows-mite-in-context", title: "The Widow's Mite in Context", blurb: "What Jesus, Malachi and Acts 4 teach about giving." },
  { href: "/faith/15-years-in-ministry", title: "What I Learned in 15 Years of Ministry", blurb: "Atiya's three lessons for anyone who serves in a local church." },
  { href: "/faith/after-leaving-ministry", title: "3 Lessons I Learned About God After Leaving Ministry", blurb: "Obedience, doubt and mental health in the season after stepping down." },
  { href: "/faith/women-who-seek", title: "Women's Bible study community", blurb: "A monthly online gathering for women seeking Jesus in the Scriptures." },
  { href: "/source-of-life", title: "Source of Life", blurb: "A Scripture study you can work through on your own." },
  { href: "/jesus", title: "Why we believe in Jesus", blurb: "Atiya's story and Juston's story." },
];

// Every fact on this page that comes from outside our own story is tied to a numbered source here.
// `used` says in plain words what the source supports. Books are listed so you can find the original.
// Rules: only cite what we have read ourselves on the page linked, say when a source is an opinion piece, and say
// when a source is a summary of a book we have not quoted directly.
export type SourceRef = { id: string; label: string; href?: string; used: string; note?: string };

export const sources: SourceRef[] = [
  {
    id: "voros",
    label: "J. Frederic Voros Jr., \"A New Kind of Abuse,\" Dialogue: A Journal of Mormon Thought, vol. 26, no. 1 (1993)",
    href: "https://www.dialoguejournal.com/articles/a-new-kind-of-abuse-the-subtle-power-of-spiritual-abuse/",
    used: "The can't talk rule, leaders who treat questions as a challenge to God, image coming before truth, acceptance that has to be earned, secrecy, and why not every disagreement is abuse.",
    note: "A book review of the two books listed next. The journal is about Mormon thought, but the review covers books written about evangelical churches.",
  },
  {
    id: "jv",
    label: "David Johnson and Jeff VanVonderen, The Subtle Power of Spiritual Abuse (Bethany House, 1991)",
    used: "The book behind the can't talk rule and the points about image and performance. We cite it through the review above.",
  },
  {
    id: "enroth-ai",
    label: "Apologetics Index, summary of Ronald Enroth's Churches That Abuse",
    href: "https://www.apologeticsindex.org/c51.html",
    used: "Signs such as control-oriented leadership, spiritual elitism, suppression of dissent and painful exits.",
    note: "Summaries of Enroth's book give lists of different lengths (8 to 10 items), so treat each as a summary and not as the book's own wording.",
  },
  {
    id: "enroth-probe",
    label: "Kerby Anderson, \"Spiritual Abuse,\" Probe Ministries",
    href: "https://probe.org/spiritual-abuse",
    used: "Leaders who answer to no one, time and money requirements, a spiritual-elite view of the group, and pain or harassment when people leave.",
    note: "A summary of Enroth's book by a Christian ministry.",
  },
  {
    id: "enroth-book",
    label: "Ronald M. Enroth, Churches That Abuse (Zondervan, 1992)",
    used: "The book the two summaries above describe.",
  },
  {
    id: "lifton-page",
    label: "Lalich Center on Cults and Coercion, \"Thought-Reform System: Eight Psychological Criteria\"",
    href: "https://lalichcenter.org/blog/thought-reform-system/",
    used: "Lifton's eight criteria: milieu control, mystical manipulation, demand for purity, cult of confession, sacred science, loaded language, doctrine over person, and dispensing of existence.",
    note: "The page says it is based on Robert Jay Lifton and adapted from Take Back Your Life by Janja Lalich and Madeleine Tobias (2006). The old address janjalalich.com forwards here.",
  },
  {
    id: "lifton-book",
    label: "Robert Jay Lifton, Thought Reform and the Psychology of Totalism (W. W. Norton, 1961)",
    used: "The original study of how groups control thinking. Lifton's eight criteria come from this book.",
  },
  {
    id: "icsa",
    label: "International Cultic Studies Association (ICSA)",
    href: "https://www.icsahome.com",
    used: "Information for people who are in or have left high-control groups.",
  },
  {
    id: "faithtoday",
    label: "James A. Beverley, \"New Apostolic Reformation,\" Faith Today (May-June 2021)",
    href: "https://faithtoday.ca/Magazines/2021-May-Jun/New-Apostolic-Reformation",
    used: "Wagner's place in the movement and how leaders describe their churches as apostolically led.",
    note: "Written by a seminary research professor who is critical of parts of the movement.",
  },
  {
    id: "wiki-nar",
    label: "Wikipedia, \"New Apostolic Reformation\"",
    href: "https://en.wikipedia.org/wiki/New_Apostolic_Reformation",
    used: "The term and its 1990s origin, Wagner's 2008 book Dominion!, the seven areas of the Seven Mountain Mandate, and that it is a loose movement with no formal membership.",
    note: "Wikipedia can be edited by anyone, so we use it only for the overview and check it against the other sources here.",
  },
  {
    id: "mattera",
    label: "Joseph Mattera, \"10 New Apostolic Reformation myths,\" Christian Post (March 1, 2025)",
    href: "https://christianpost.com/voices/10-new-apostolic-reformation-myths.html",
    used: "A view that the NAR is not a denomination and that using the word apostolic does not make a church part of it.",
    note: "An opinion piece. The author founded a coalition of apostolic leaders and defends the movement.",
  },
  {
    id: "wiki-wof",
    label: "Wikipedia, \"Word of Faith\"",
    href: "https://en.wikipedia.org/wiki/Word_of_Faith",
    used: "A short description of the movement and of its teaching on faith, spoken words, health and money.",
    note: "Wikipedia can be edited by anyone. This article cites scholarly work, including Milmon F. Harrison, Righteous Riches (Oxford University Press, 2005).",
  },
  {
    id: "wiki-kenyon",
    label: "Wikipedia, \"E. W. Kenyon\"",
    href: "https://en.wikipedia.org/wiki/E._W._Kenyon",
    used: "Kenyon's dates (1867 to 1948) and that he was a Baptist minister. It also notes that writers disagree about where his ideas came from.",
  },
  {
    id: "wiki-hagin",
    label: "Wikipedia, \"Kenneth E. Hagin\"",
    href: "https://en.wikipedia.org/wiki/Kenneth_E._Hagin",
    used: "Hagin's dates (1917 to 2003), that he started his own ministry in 1963, and that he is described as a pioneer who followed Kenyon.",
  },
  {
    id: "roberts",
    label: "Larry D. Griffin, \"Roberts, Oral,\" Scribner Encyclopedia of American Lives (on Encyclopedia.com)",
    href: "https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/roberts-oral",
    used: "Oral Roberts's 1970 book Miracle of Seed-Faith and its idea that a gift is a seed that returns a harvest.",
  },
  {
    id: "slate",
    label: "Hanna Rosin, \"Oral Roberts and His Green Buick,\" Slate (December 16, 2009)",
    href: "https://slate.com/news-and-politics/2009/12/oral-roberts-launched-the-prosperity-gospel.html",
    used: "Further reading: a profile of Oral Roberts and his fundraising, including his 1954 \"Blessing Packs.\"",
  },
];

/** The number shown for a source, matching its place in the list above. */
export const sourceNumber = (id: string) => sources.findIndex((s) => s.id === id) + 1;

export const WEB_NOTICE = "Scripture quotations marked WEB are from the World English Bible, which is in the public domain.";
export const NKJV_NOTICE = "Scripture taken from the New King James Version®. Copyright © 1982 by Thomas Nelson. Used by permission. All rights reserved.";
