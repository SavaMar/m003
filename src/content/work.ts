/** Content for /work. Rule: no invented clients, numbers or testimonials.
 *  The dashboards under /work/demos are example boards built for real engagements. */

export type Site = {
  slug: string;
  name: string;
  tag: string;
  problem: string;
  did: string[];
  oldImage: string;
  oldUrl?: string;
  newUrl: string;
};

export const sites: Site[] = [
  {
    slug: "creaholic",
    name: "Creaholic",
    tag: "Innovation company · Biel/Bienne",
    problem:
      "A strong company with a website that only presented. Visitors read, nodded and left. Nobody was asking them anything, so the team never knew who was serious.",
    did: [
      "The website became a first conversation: it asks the right questions when someone applies.",
      "Every enquiry is qualified automatically and lands in HubSpot, already researched.",
      "Boring follow-up work moved into an n8n workflow, so the team talks to people, not spreadsheets.",
    ],
    oldImage: "/work/creaholic/old.webp",
    oldUrl: "https://www.creaholic.com/en",
    newUrl: "https://www.creaholic.com/en",
  },
  {
    slug: "joshimitsu",
    name: "Joshimitsu BJJ",
    tag: "Brazilian Jiu-Jitsu club · Solothurn region",
    problem:
      "The old site was broken, in one language only, unfriendly to newcomers, and never said what to do next. Interested people simply did not turn into trial trainings.",
    did: [
      "Rebuilt as a site with one job: get a nervous beginner to book a first training.",
      "Clear language, the fears answered up front, one obvious next step on every screen.",
      "Leads are qualified on the way in, so the coach only calls people who really want to come.",
    ],
    oldImage: "/work/joshimitsu/old.webp",
    newUrl: "https://joshimitsu.vercel.app/",
  },
  {
    slug: "arboloom",
    name: "Arboloom",
    tag: "Sustainable packaging · wood cup",
    problem:
      "A product with a real story, shown on a site that felt heavy and hid the product. Great material, little reason to scroll, nothing guiding a buyer.",
    did: [
      "A lighter, faster site that puts the wood cup first.",
      "Story and product on the same path: why it exists, what it is, how to get it.",
      "Built so the team can maintain it themselves, with no agency retainer.",
    ],
    oldImage: "/work/arboloom/old.webp",
    oldUrl: "https://www.arboloom.com/",
    newUrl: "https://arboloom.vercel.app/",
  },
];

/** Scenarios are written as small stories. The people in them are made up to help you picture the situation.
 *  Win numbers are ILLUSTRATIVE (rate CHF/h, hours per month before and after). They are not client results. */
export type Scenario = {
  n: string;
  title: string;
  who: string;
  /** inside = the team's own time; outside = answering customers */
  scope: "inside" | "outside";
  /** "Imagine…" paragraphs: the situation as it is today */
  imagine: string[];
  /** what happens once it runs by itself */
  after: string;
  steps: string[];
  /** where a human is still needed */
  human: string;
  /** short label used in the final calculator */
  label: string;
  role: string;
  rate: number;
  hoursBefore: number;
  hoursAfter: number;
};

export const scenarios: Scenario[] = [
  {
    n: "01", scope: "inside", who: "Built for Creaholic", title: "Know who is calling before you call",
    label: "Research applicants before the call", role: "sales", rate: 120, hoursBefore: 8, hoursAfter: 1.5,
    imagine: [
      "Imagine you run a company that people apply to. Marco works in sales. Before every first call he opens Google: the website, the news, LinkedIn. What does this company even do?",
      "It takes him half an hour per applicant. With 16 applicants a month, that is a full working day spent just getting ready to talk.",
    ],
    after: "Now the form sends only the company name, never the person, to Perplexity. It researches the company, and the result lands in HubSpot. When Marco picks up the phone, he has already read it.",
    steps: ["Form sent", "Company name only → Perplexity", "Full company research", "Written to HubSpot"],
    human: "Nobody does the research. Marco just reads the summary.",
  },
  {
    n: "02", scope: "outside", who: "For businesses with fixed prices", title: "The same question, in four languages",
    label: "Price requests answered in the customer's language", role: "office", rate: 80, hoursBefore: 10, hoursAfter: 2,
    imagine: [
      "Imagine Lara. She works in your office, and half of her day is answering the same question: how much is it? Then she sends the price list. Then again, to someone else.",
      "This is Switzerland, so the question comes in German, French, Italian and English. Lara writes each one by hand. About 15 minutes each, 40 times a month.",
    ],
    after: "Now an email arrives and the AI sees the language. It writes the reply in that language with the right price list, and sends you a message on Telegram or WhatsApp. Lara taps yes, and it goes out.",
    steps: ["Email or form arrives", "AI detects DE / FR / IT / EN", "Drafts reply with price list", "You approve in Telegram or WhatsApp", "Sent"],
    human: "One tap to approve. Writing, translating and attaching the list is automatic.",
  },
  {
    n: "03", scope: "outside", who: "For businesses with fixed prices", title: "Answer exactly what they asked",
    label: "Answer only the prices that were asked", role: "owner or office", rate: 80, hoursBefore: 5, hoursAfter: 0.5,
    imagine: [
      "Imagine a customer writes: “How much for the small package?” You send the whole price list, eight pages, because it is faster than answering. The customer gets lost and goes quiet.",
      "Or you answer properly, and it costs you ten minutes. Thirty times a month.",
    ],
    after: "Now the AI reads what was actually asked and answers with exactly those prices, nothing more. Short, correct, the same every time. You approve it, or once you trust it, you let routine questions go out by themselves.",
    steps: ["Question arrives", "AI reads what exactly is asked", "Picks those prices only", "You approve", "Answer sent"],
    human: "Optional. Routine questions can go out without a person.",
  },
  {
    n: "04", scope: "inside", who: "For small teams", title: "Your manager is not the invoice typist",
    label: "Invoices in the customer's language", role: "manager", rate: 150, hoursBefore: 12, hoursAfter: 1,
    imagine: [
      "Imagine your manager costs you CHF 150 an hour. Every week she spends three hours on invoices: copying the customer, the job and the amount into a template. German for one, French for the next.",
      "That is the most expensive person in the team doing the work with the lowest value, and a typo is always one tired Friday away.",
    ],
    after: "Now when a job is marked done, the invoice is filled from your template in the customer's language. She looks, taps approve, and goes back to the work only she can do. You also get paid earlier, because invoices go out the same day.",
    steps: ["Job marked done", "Customer language looked up", "Invoice filled from the template", "You approve", "Sent"],
    human: "A quick look and one tap.",
  },
  {
    n: "05", scope: "inside", who: "Built for a client", title: "Nothing leaves with a mistake",
    label: "Offer gate: check every offer before it is sent", role: "manager", rate: 150, hoursBefore: 4, hoursAfter: 0.5,
    imagine: [
      "Every business sends offers. Imagine yours: a long one, written in a hurry. A wrong price on page two. A sentence that can be read two ways. No clear next step.",
      "The customer does not complain. They just go to the competitor whose offer was clearer. And someone in your team spends hours proofreading to prevent it.",
    ],
    after: "Now every offer passes a gate before it is sent. It checks spelling, clarity and that the next step is obvious, using your own rules. Those same rules are what any future AI agent in your company will follow.",
    steps: ["Offer ready", "Spelling and clarity checked", "Your own rules applied", "Passed or sent back"],
    human: "A person only sees the offers that fail the check. The deal you lose to a sloppy offer is not counted in the numbers.",
  },
];

export const dashboards = [
  {
    file: "executive-dashboard.html",
    title: "Know how healthy your company is, today",
    kind: "Company health",
    problem: "You ask: how are we doing? You get three answers from three spreadsheets, each a week old. So you decide on feeling, and you find the problem when it is already expensive.",
    solves: [
      "One picture of cash, projects, people and sales. You see the direction early, not at year-end.",
      "Write down a goal and the board shows how close you are. A goal you cannot measure is only a wish.",
      "Time tracking (mandatory in Switzerland) and the sales progress from HubSpot flow in by themselves. Nobody reports numbers by hand.",
    ],
  },
  {
    file: "deal-dashboard.html",
    title: "See what your sales are really doing",
    kind: "Sales feedback loop",
    problem: "Your CRM knows everything and tells you nothing. For every report, someone spends an afternoon exporting and cleaning, and by then the question has changed.",
    solves: [
      "Pick any period and see offers, wins, losses and where deals get stuck, straight from HubSpot.",
      "Learn what works: which offers win and which only eat time. Then do more of one and less of the other.",
      "Everyone in the meeting looks at the same numbers, so you talk about decisions, not about whose spreadsheet is right.",
    ],
  },
  {
    file: "subscriptions-tracker.html",
    title: "Everything you pay for has an owner",
    kind: "Responsibility, made visible",
    problem: "Everyone has a subscription and nobody owns it. Every month your manager loses days asking: whose is this, where is the invoice, do we still use it?",
    solves: [
      "People upload their own invoices. The system remembers who is responsible for which tool.",
      "The manager sends one request to exactly the right person, and reminders follow by themselves.",
      "You see how much each tool is really used, so you cancel what nobody opens.",
    ],
  },
] as const;

export const hasWork = true;
