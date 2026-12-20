import { NextResponse } from "next/server";
import { INTENTS, isEmail, isPhone, AT_COMPANY, LOCATIONS, MAX_MESSAGE, MIN_MESSAGE, SOURCES, TEAM_SIZES } from "@/lib/contact";

type Body = Record<string, unknown>;
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneOf = (v: string, list: readonly string[]) => list.includes(v);

export async function POST(req: Request) {
  let b: Body;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Bad request" }, { status: 400 }); }

  if (str(b.website)) return NextResponse.json({ ok: true }); // honeypot: bots fill it, pretend success

  const lead = {
    intent: str(b.intent), message: str(b.message, MAX_MESSAGE),
    meeting: str(b.meeting),
    location: str(b.location), train: str(b.train), place: str(b.place),
    isCompany: b.isCompany === true, company: str(b.company), team: str(b.team),
    name: str(b.name), email: str(b.email), phone: str(b.phone), source: str(b.source),
    at: new Date().toISOString(),
  };

  const online = lead.meeting === "online";
  const valid =
    INTENTS.some((i) => i.id === lead.intent) &&
    lead.message.length >= MIN_MESSAGE &&
    (online ||
      (lead.meeting === "offline" &&
        (oneOf(lead.location, LOCATIONS) ||
          (lead.location === AT_COMPANY && lead.train === "yes" && lead.place.length >= 5)))) &&
    lead.name.length >= 2 &&
    isEmail(lead.email) && isPhone(lead.phone) &&
    (!lead.isCompany || (lead.company.length >= 2 && oneOf(lead.team, TEAM_SIZES))) &&
    oneOf(lead.source, SOURCES);
  if (!valid) return NextResponse.json({ error: "Please check your details." }, { status: 422 });

  // 1) Save the lead in Supabase (SUPABASE_URL + SUPABASE_PUBLISHABLE_KEY, server-only).
  //    The table only allows inserts for this key, so nobody can read leads back through it.
  // 2) Forward a copy to n8n (CONTACT_WEBHOOK_URL). n8n sends the "pick a time" (Cal.com) email.
  const sbUrl = process.env.SUPABASE_URL, sbKey = process.env.SUPABASE_PUBLISHABLE_KEY, hook = process.env.CONTACT_WEBHOOK_URL;

  if (!sbUrl && !hook) {
    if (process.env.NODE_ENV === "production") return NextResponse.json({ error: "Booking is not configured yet." }, { status: 503 });
    console.log("[contact] new lead (no Supabase or webhook configured):", lead);
    return NextResponse.json({ ok: true });
  }

  const saved = sbUrl && sbKey ? await saveToSupabase(sbUrl, sbKey, lead) : false;
  const sent = hook ? await forward(hook, lead) : false;
  if (!saved && !sent) return NextResponse.json({ error: "Could not deliver your request. Please try again." }, { status: 502 });
  return NextResponse.json({ ok: true });
}

type Lead = Record<string, unknown>;

async function saveToSupabase(url: string, key: string, l: Lead) {
  try {
    const row = {
      intent: l.intent, message: l.message, meeting: l.meeting, location: l.location, train: l.train, place: l.place,
      is_company: l.isCompany, company: l.company, team: l.team, name: l.name, email: l.email, phone: l.phone, source: l.source,
    };
    const r = await fetch(`${url}/rest/v1/leads`, {
      method: "POST",
      headers: { apikey: key, authorization: `Bearer ${key}`, "content-type": "application/json", prefer: "return=minimal" },
      body: JSON.stringify(row),
    });
    if (!r.ok) console.error("[contact] supabase insert failed", r.status, await r.text());
    return r.ok;
  } catch (e) { console.error("[contact] supabase error", e); return false; }
}

async function forward(hook: string, l: Lead) {
  try {
    const r = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
    if (!r.ok) console.error("[contact] webhook failed", r.status);
    return r.ok;
  } catch (e) { console.error("[contact] webhook error", e); return false; }
}
