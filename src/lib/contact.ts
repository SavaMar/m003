/** Shared by the booking form (client) and /api/contact (server). */
import { TIMES } from "./schedule";
export { TIMES };

export const INTENTS = [
  { id: "workshop", label: "A workshop", hint: "Understand what is possible" },
  { id: "together", label: "Work together", hint: "I have a project in mind" },
  { id: "analyse", label: "Look at something", hint: "Review what we have and tell us what to fix" },
  { id: "unsure", label: "Not sure yet", hint: "But I think you might be able to help" },
] as const;

export const EXAMPLES = [
  "We answer our customers too slowly.",
  "We type the same data in many places.",
  "I made something with AI, but I don't trust it.",
  "We need a website that brings real customers.",
];

export const MEETINGS = ["online", "offline"] as const;
export const LOCATIONS = ["Biel/Bienne", "Moutier", "Neuchâtel", "Solothurn"] as const;
export const OTHER_LOCATION = "Somewhere else";
export const AT_COMPANY = "At your company";
export const MIN_MESSAGE = 20;
export const TEAM_SIZES = ["Just me", "2–5", "6–20", "21–50", "50+"] as const;
export const SOURCES = ["search", "ads", "socials", "recommendation", "event"] as const;
export const MAX_MESSAGE = 1200;

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const isPhone = (v: string) => v.replace(/\D/g, "").length >= 6;
