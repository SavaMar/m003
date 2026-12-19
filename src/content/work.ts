/** Case studies for /work. Add REAL cases to `cases` — the page and its links appear automatically.
 *  Never invent clients, numbers or testimonials. Every figure needs a "how we measured it" note. */

export type Metric = { label: string; before?: string; after: string; note?: string };

export type Workflow = {
  name: string;
  summary: string;
  /** the chain, e.g. ["Form received", "Add to CRM", "Send quote draft", "Remind in 2 days"] */
  steps: string[];
  tools: string[];
  /** screenshot of the n8n canvas, e.g. /work/acme/flow-1.png */
  image?: string;
  saves?: string;
};

export type Video = { title: string; description: string; /** YouTube / Loom embed URL */ embedUrl?: string };

export type MarketingRule = { rule: string; change: string };

export type CaseStudy = {
  slug: string;
  client: string; // or an anonymised description, e.g. "A plumbing company, Jura region"
  industry: string;
  /** their situation, in their words */
  situation: string;
  /** what we decided together before building anything */
  brainstorm: { question: string; decision: string }[];
  /** headline result — money and time */
  result: { hoursSavedPerMonth?: number; moneySavedPerYear?: number; currency: "CHF"; howMeasured: string };
  website?: { summary: string; before?: string; after?: string; liveUrl?: string; rules: MarketingRule[] };
  dashboard?: { summary: string; image?: string; kpis: Metric[] };
  workflows?: Workflow[];
  videos?: Video[];
};

export const cases: CaseStudy[] = [];

/** Shown in development only (and never indexed) so you can see the empty frames. Nothing here is real. */
export const caseTemplate: CaseStudy = {
  slug: "template",
  client: "[ Client name or short description ]",
  industry: "[ Industry · region ]",
  situation: "[ Their situation in their own words: what was slow, missed or costly, and what it cost them. ]",
  brainstorm: [
    { question: "[ What is the one goal of the website / system? ]", decision: "[ What we decided together ]" },
    { question: "[ Who is the customer and what do they need to see first? ]", decision: "[ What we decided together ]" },
    { question: "[ What should we NOT build? ]", decision: "[ What we left out, and why ]" },
  ],
  result: { currency: "CHF", howMeasured: "[ How the numbers were measured: baseline, period, source ]" },
  website: {
    summary: "[ What changed on the website and why. ]",
    rules: [
      { rule: "One clear promise in the first screen", change: "[ Old headline → new headline ]" },
      { rule: "One main action per page", change: "[ What the single call to action is ]" },
      { rule: "Proof near the action", change: "[ Real reviews, numbers or photos used ]" },
      { rule: "Fast and readable on a phone", change: "[ Load time / mobile fixes ]" },
      { rule: "Found by the right people", change: "[ Titles, local search, pages added ]" },
    ],
  },
  dashboard: {
    summary: "[ What the team can now see at a glance. ]",
    kpis: [
      { label: "[ Metric ]", before: "[ before ]", after: "[ after ]" },
      { label: "[ Metric ]", before: "[ before ]", after: "[ after ]" },
      { label: "[ Metric ]", before: "[ before ]", after: "[ after ]" },
      { label: "[ Metric ]", before: "[ before ]", after: "[ after ]" },
    ],
  },
  workflows: [
    { name: "[ Workflow name ]", summary: "[ What it does, in one sentence. ]", steps: ["[ Trigger ]", "[ Step ]", "[ Step ]", "[ Result ]"], tools: ["n8n", "[ tool ]"], saves: "[ time or money saved ]" },
    { name: "[ Workflow name ]", summary: "[ What it does, in one sentence. ]", steps: ["[ Trigger ]", "[ Step ]", "[ Result ]"], tools: ["n8n", "[ tool ]"], saves: "[ time or money saved ]" },
  ],
  videos: [
    { title: "[ Walkthrough: how this workflow works ]", description: "[ What you explain in the video. ]" },
    { title: "[ Walkthrough: the dashboard ]", description: "[ What you explain in the video. ]" },
  ],
};

export const hasWork = cases.length > 0;
