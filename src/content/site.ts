/** All page copy lives here — edit text without touching components.
 *  Voice: "we" (the studio). Customer first. Plain words. No invented clients/results. */

export const PERSONAL_SITE = "https://www.miavka.ch/";
/** Fill in when the blog exists — the blog links stay hidden until then. */
export const BLOG_URL = "";

export const solutionsNav = [
  ["Workshop", "/#level-1"],
  ["Business review", "/#level-2"],
  ["Fix & automate", "/#level-3"],
  ["Build", "/#level-4"],
] as const;

export const mainNav = [
  ["What we fix", "/#fixes"],
  ["Work", "/work"],
  ["Process", "/#process"],
  ["Cost estimate", "/#cost"],
  ["FAQ", "/#faq"],
] as const;

/** Data protection & privacy compliance: part of every project (hero trust row + footer) */
export const compliance = {
  title: "Data protection & privacy compliance",
  short: "Data protection built in",
  standards: ["Swiss FADP", "EU GDPR", "Global standards"],
  text: "Every system we build follows the Swiss FADP and the EU GDPR from day one. We collect only the data you need, decide who can see it, keep it safe and document where it goes.",
} as const;

export const tags = [
  "Swiss businesses",
  "No tech background needed",
  "Trades & services",
  "Less manual work",
  "GDPR & Swiss FADP",
  "Independent studio",
  "13 years of software experience",
];

export const problems = [
  ["Opportunities slip away.", "Customer messages get buried. Quotes take too long. Nobody knows who is supposed to follow up."],
  ["Work gets repeated.", "Your people copy information between tools, chase updates and spend hours on tasks that could be simplified."],
  ["Decisions feel harder than they should.", "Numbers are scattered, processes live in people's heads and the pressure to adopt AI only adds to the confusion."],
] as const;

/** Section 03 — what we fix: outside (customers) and inside (your team). Examples, not client projects. */
export const fixes = {
  outside: [
    {
      title: "Every customer hears back.",
      today: "Requests come by phone, email and WhatsApp. Some get lost.",
      fix: "All requests land in one list. Easy questions get an answer at any hour. When a customer is ready, a person takes over.",
    },
    {
      title: "Customers see the price right away.",
      today: "People ask for a quote, wait for days and never come back.",
      fix: "A simple price calculator on your website. A cleaning client enters rooms and m², sees the price and books.",
    },
    {
      title: "Customers come back.",
      today: "Someone paid once, and then nobody called again.",
      fix: "A reminder tells you who to contact and when, so a first job turns into a regular one.",
    },
  ],
  inside: [
    {
      title: "Your best people stop doing admin.",
      today: "Expensive people collect bills, check subscriptions and write invoices by hand.",
      fix: "This runs on its own. Your team works on what really needs them.",
    },
    {
      title: "One clear picture, every week.",
      today: "Numbers sit in many tools. Nobody knows how the business is really doing.",
      fix: "One short report every Monday, made automatically from all your tools.",
    },
    {
      title: "You know if your marketing works.",
      today: "You pay for a campaign and hope it brings customers.",
      fix: "See which campaign brings customers and which only costs money, in plain numbers.",
    },
  ],
  industries: "Cleaning companies, plumbers and trades, crane rental, offices and service businesses.",
} as const;

/** Section 05 — where to start */
export const levels = [
  {
    id: "level-1", tag: "1 / talk", title: "Workshop",
    forYou: "You want to understand what is possible",
    happens: "A working session about your business: where AI helps, where it doesn't, and what your team needs to know",
    leave: "One realistic first step",
  },
  {
    id: "level-2", tag: "2 / understand", title: "Business review",
    forYou: "Something is slow, but you don't know where",
    happens: "We follow how work, messages and information move through your business",
    leave: "A clear list of what to fix first",
  },
  {
    id: "level-3", tag: "3 / fix", title: "Fix & automate",
    forYou: "You know which task eats your time",
    happens: "We connect the tools you already use and automate small, repeated jobs",
    leave: "A process that works, and a team that knows how to use it",
  },
  {
    id: "level-4", tag: "4 / build", title: "Build",
    forYou: "Your current tools no longer fit",
    happens: "We build or rebuild dashboards, internal tools, websites and prototypes",
    leave: "Software made for how you work, with documentation",
  },
] as const;

/** Section 06 — about AI */
export const aiPoints = [
  "A change your team can make on its own.",
  "Better use of software you already pay for.",
  "Collecting the right information in one place.",
  "Automating a small task that eats time every week.",
  "And sometimes, yes, AI.",
] as const;

export const steps = [
  ["Understand", "Tell us how your business works and what's getting in the way. Together we map the problem and establish a baseline."],
  ["Prioritise", "Get a clear recommendation: what to fix first, why it matters and what the proposed solution involves."],
  ["Implement", "We build, test and document the agreed improvements with your team, then measure what changed."],
] as const;

export const partnerText =
  "m_003 is an independent studio for business systems and software, founded by Mari Miavka and built on 13 years of software experience.";

export const partnerFast =
  "We are a very small team, so we move fast. No long meetings, no layers of managers. In Switzerland many companies are slow and expensive. We keep it light, we stay on the point, and we put the fix in place quickly.";

export const principles = [
  ["Problem before technology.", "Start with the outcome, not the tool."],
  ["Simple before complex.", "Improve what exists before replacing it."],
  ["People before processes.", "Build systems that make the team's work easier."],
  ["Evidence before promises.", "Measure what changes instead of promising imaginary ROI."],
] as const;

export const faqs = [
  ["Do we need to use AI?", "No. A simpler process, conventional automation or better software may be the right answer. AI is an option, not a requirement."],
  ["Can you work with our existing software?", "Often, yes. We first look at the tools you use today and what they can connect to, before recommending changes."],
  ["What if we don't know where the problem is?", "That's exactly where a business review helps. Start with what feels slow, confusing or repetitive."],
  ["Do you work with small businesses?", "Yes. The scope can start with a single task or a focused workshop rather than a large project."],
  ["Can you help with a prototype we built using AI?", "Yes. We can assess how it is built and how reliable it is, then recommend improvements or a rebuild based on what it is for."],
] as const;

/** Waiting for Mari's approval — shown only when `approved` is true. */
export const dataFaq = {
  approved: false,
  q: "What happens to our data?",
  a: "Before we start, we agree which data we need, where it is stored and who can see it. We only use what the work requires.",
} as const;
