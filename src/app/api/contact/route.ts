import { NextResponse } from "next/server";
import { INTENTS, isEmail, isPhone, AT_COMPANY, LOCATIONS, MAX_MESSAGE, MIN_MESSAGE, SOURCES, TEAM_SIZES, TIMES } from "@/lib/contact";
import { isBookableIso } from "@/lib/schedule";

type Body = Record<string, unknown>;
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneOf = (v: string, list: readonly string[]) => list.includes(v);

export async function POST(req: Request) {
  let b: Body;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Bad request" }, { status: 400 }); }

  if (str(b.website)) return NextResponse.json({ ok: true }); // honeypot: bots fill it, pretend success

  const lead = {
    intent: str(b.intent), message: str(b.message, MAX_MESSAGE),
    meeting: str(b.meeting), date: str(b.date), time: str(b.time), tz: "Europe/Zurich",
    location: str(b.location), train: str(b.train), place: str(b.place),
    isCompany: b.isCompany === true, company: str(b.company), team: str(b.team),
    name: str(b.name), email: str(b.email), phone: str(b.phone), source: str(b.source),
    at: new Date().toISOString(),
  };

  const online = lead.meeting === "online";
  const valid =
    INTENTS.some((i) => i.id === lead.intent) &&
    lead.message.length >= MIN_MESSAGE &&
    (online
      ? /^\d{4}-\d{2}-\d{2}$/.test(lead.date) && isBookableIso(lead.date) && oneOf(lead.time, TIMES)
      : lead.meeting === "offline" &&
        (oneOf(lead.location, LOCATIONS) ||
          (lead.location === AT_COMPANY && lead.train === "yes" && lead.place.length >= 5))) &&
    lead.name.length >= 2 &&
    isEmail(lead.email) && isPhone(lead.phone) &&
    (!lead.isCompany || (lead.company.length >= 2 && oneOf(lead.team, TEAM_SIZES))) &&
    oneOf(lead.source, SOURCES);
  if (!valid) return NextResponse.json({ error: "Please check your details." }, { status: 422 });

  // Forward to your n8n / CRM webhook. Set CONTACT_WEBHOOK_URL in .env.local
  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(lead) });
      if (!r.ok) throw new Error(String(r.status));
    } catch {
      return NextResponse.json({ error: "Could not deliver your request. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  }

  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Booking is not configured yet." }, { status: 503 });
  }
  console.log("[contact] new lead (no CONTACT_WEBHOOK_URL set):", lead);
  return NextResponse.json({ ok: true });
}
