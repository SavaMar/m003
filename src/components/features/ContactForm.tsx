"use client";

import { useMemo, useRef, useState } from "react";
import PixelWalker from "@/components/visuals/PixelWalker";
import { useHydrated } from "@/lib/hooks";
import { AT_COMPANY, EXAMPLES, INTENTS, isEmail, isPhone, LOCATIONS, MAX_MESSAGE, MIN_MESSAGE, OTHER_LOCATION, SOURCES, TEAM_SIZES, TIMES } from "@/lib/contact";
import { nextBookableDays } from "@/lib/schedule";

const STEPS = ["what you need", "tell us more", "how we meet", "about you", "last question"];

const empty = {
  intent: "", message: "", meeting: "" as "" | "online" | "offline",
  date: "", time: "", location: "", train: "" as "" | "yes" | "no", place: "",
  isCompany: true, company: "", team: "", name: "", email: "", phone: "", source: "", website: "",
};

const chip = (on: boolean) =>
  `rounded border px-3 py-2 font-mono text-xs transition-colors ${
    on ? "border-accent bg-accent text-on-accent" : "border-ink/25 hover:border-ink hover:bg-ink/5"
  }`;
const big = (on: boolean) =>
  `rounded-md border p-4 text-left transition-all ${
    on ? "border-accent bg-accent/10 shadow-[4px_4px_0_0_var(--accent)]" : "border-ink/25 hover:-translate-y-0.5 hover:border-ink"
  }`;

export default function ContactForm() {
  const hydrated = useHydrated();
  const days = useMemo(() => (hydrated ? nextBookableDays(10) : []), [hydrated]); // client-only dates
  const [step, setStep] = useState(0);
  const [f, setF] = useState(empty);
  const [err, setErr] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const head = useRef<HTMLDivElement>(null);

  const set = <K extends keyof typeof empty>(k: K, v: (typeof empty)[K]) => { setF((p) => ({ ...p, [k]: v })); setErr(""); };

  const check = (s: number) => {
    if (s === 0 && !f.intent) return "Choose what fits best.";
    if (s === 1 && f.message.trim().length < MIN_MESSAGE) return `Please write a little more (at least ${MIN_MESSAGE} characters).`;
    if (s === 2) {
      if (!f.meeting) return "Choose online or in person.";
      if (f.meeting === "online" && (!f.date || !f.time)) return "Pick a day and a time.";
      if (f.meeting === "offline") {
        if (!f.location) return "Choose where we should meet.";
        if (f.location === OTHER_LOCATION) return "We can't come that far. An online call works just as well.";
        if (f.location === AT_COMPANY) {
          if (!f.train) return "Please answer the train ticket question.";
          if (f.train === "no") return "Then an online call is best. You can switch above.";
          if (f.place.trim().length < 5) return "Please add the address.";
        }
      }
    }
    if (s === 3) {
      if (f.isCompany && f.company.trim().length < 2) return "What is your company called?";
      if (f.isCompany && !f.team) return "How many people work there?";
      if (f.name.trim().length < 2) return "Add your name.";
      if (!isEmail(f.email)) return "Enter a valid email.";
      if (!isPhone(f.phone)) return "Enter a phone number we can reach you on.";
    }
    if (s === 4 && !f.source) return "Tell us where you found us.";
    return "";
  };

  const [hop, setHop] = useState(0);
  const go = (to: number) => { setStep(to); setHop((h) => h + 1); head.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
  const next = () => { const e = check(step); if (e) setErr(e); else go(step + 1); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const m = check(4); if (m) return setErr(m);
    setState("sending"); setErr("");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(f) });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || "Something went wrong.");
      setState("done"); setHop((h) => h + 1);
    } catch (x) {
      setState("idle"); setErr(x instanceof Error ? x.message : "Something went wrong.");
    }
  };

  const card = "relative rounded-xl border border-ink/20 bg-bg p-6 shadow-[8px_8px_0_0_var(--accent)] md:p-8";

  if (state === "done")
    return (
      <div className="relative pt-14">
        <PixelWalker hop={hop} party />
        <div className={card}>
          <p className="eyebrow text-accent">[ request sent ]</p>
          <h3 className="h2 mt-3 text-4xl md:text-5xl">Yes! Thank you.</h3>
          <p className="mt-4 text-lg">It&apos;s with our team now. We&apos;ll answer as soon as we can, so keep an eye on your inbox at <strong>{f.email}</strong>. We&apos;re quick.</p>
          {f.meeting === "online" && (
            <p className="mt-3 font-mono text-xs text-ink/60">You proposed {f.date}, {f.time} (Zurich time). We&apos;ll confirm it by email.</p>
          )}
          {f.meeting === "offline" && (
            <p className="mt-3 font-mono text-xs text-ink/60">Meeting: {f.location === AT_COMPANY ? `at your company, ${f.place}` : `in ${f.location}`}. We&apos;ll suggest a day by email.</p>
          )}
        </div>
      </div>
    );

  return (
    <div className="relative pt-14">
      <PixelWalker hop={hop} party={false} />
      <form onSubmit={submit} noValidate className={card}>
        <div ref={head} className="flex items-center justify-between font-mono text-xs">
          <span className="uppercase tracking-widest text-accent">step {step + 1}/{STEPS.length}</span>
          <span className="text-ink/60">{STEPS[step]}</span>
        </div>
        <div className="mt-3 flex gap-1.5" aria-hidden>
          {STEPS.map((_, i) => (
            <span key={i} className="h-1 flex-1 overflow-hidden rounded bg-ink/10">
              <span className="block h-full origin-left bg-accent transition-transform duration-500" style={{ transform: `scaleX(${i <= step ? 1 : 0})` }} />
            </span>
          ))}
        </div>

        <input tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" name="website" value={f.website} onChange={(e) => set("website", e.target.value)} />

        <div key={step} className="mt-6 min-h-[300px] animate-[stepin_.4s_ease-out]">
          {step === 0 && (
            <fieldset>
              <legend className="h3 text-2xl">What brings you here?</legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2" role="group">
                {INTENTS.map((i) => (
                  <button type="button" key={i.id} aria-pressed={f.intent === i.id} onClick={() => set("intent", i.id)} className={big(f.intent === i.id)}>
                    <span className="block text-lg font-bold tracking-tight">{i.label}</span>
                    <span className="mt-1 block font-mono text-[11px] text-ink/60">{i.hint}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 1 && (
            <div>
              <h3 className="h3 text-2xl">Tell us about it.</h3>
              <p className="mt-2 text-sm text-ink/70">What do you need help with? Write it in your own simple words. Two or three sentences are enough.</p>
              <textarea
                autoFocus rows={5} maxLength={MAX_MESSAGE} value={f.message}
                onChange={(e) => set("message", e.target.value)}
                placeholder="For example: Customers write to us in many places and we forget to answer some of them."
                className="field mt-3 resize-y !text-sm"
              />
              <p className={`mt-1 text-right font-mono text-[11px] ${f.message.trim().length >= MIN_MESSAGE ? "text-ink/55" : "text-accent"}`}>
                {f.message.trim().length >= MIN_MESSAGE ? "Thank you, that is enough." : `${MIN_MESSAGE - f.message.trim().length} more characters, please`}
              </p>
              <p className="mt-2 font-mono text-[11px] text-ink/55">Not sure what to write? Tap an example:</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {EXAMPLES.map((x) => (
                  <button type="button" key={x} onClick={() => set("message", f.message ? `${f.message} ${x}` : x)} className={chip(false)}>+ {x}</button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="h3 text-2xl">How would you like to meet?</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2" role="group">
                <button type="button" aria-pressed={f.meeting === "online"} onClick={() => set("meeting", "online")} className={big(f.meeting === "online")}>
                  <span className="block text-lg font-bold tracking-tight">Online call</span>
                  <span className="mt-1 block font-mono text-[11px] text-ink/60">Quickest. Pick a time that suits you.</span>
                </button>
                <button type="button" aria-pressed={f.meeting === "offline"} onClick={() => set("meeting", "offline")} className={big(f.meeting === "offline")}>
                  <span className="block text-lg font-bold tracking-tight">In person</span>
                  <span className="mt-1 block font-mono text-[11px] text-ink/60">We meet in a city near you.</span>
                </button>
              </div>

              {f.meeting === "online" && (
                <div className="mt-5">
                  <div className="grid grid-cols-5 gap-2" role="group" aria-label="Day">
                    {days.map((d) => (
                      <button type="button" key={d.iso} aria-pressed={f.date === d.iso} onClick={() => set("date", d.iso)} className={`${chip(f.date === d.iso)} flex flex-col items-center leading-tight`}>
                        <span className="opacity-70">{d.wd}</span>
                        <span className="text-base font-bold">{d.d}</span>
                        <span className="opacity-70">{d.m}</span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Time">
                    {TIMES.map((t) => (
                      <button type="button" key={t} aria-pressed={f.time === t} onClick={() => set("time", t)} className={chip(f.time === t)}>{t}</button>
                    ))}
                  </div>
                  <p className="mt-2 font-mono text-[11px] text-ink/55">Zurich time. Weekdays only, no public holidays. We confirm by email.</p>
                </div>
              )}

              {f.meeting === "offline" && (
                <div className="mt-5">
                  <p className="font-mono text-xs">Where can we meet?</p>
                  <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Location">
                    {[...LOCATIONS, AT_COMPANY, OTHER_LOCATION].map((l) => (
                      <button type="button" key={l} aria-pressed={f.location === l} onClick={() => { set("location", l); set("train", ""); set("place", ""); }} className={chip(f.location === l)}>{l}</button>
                    ))}
                  </div>
                  {f.location === OTHER_LOCATION ? (
                    <p className="mt-3 rounded border border-accent/50 bg-accent/10 p-3 text-sm">
                      That&apos;s outside our area, and an online call works just as well.{" "}
                      <button type="button" onClick={() => { set("meeting", "online"); set("location", ""); }} className="font-bold underline decoration-accent underline-offset-4">Switch to an online call</button>
                    </p>
                  ) : f.location === AT_COMPANY ? (
                    <div className="mt-3">
                      <p className="text-sm">We travel by train. Would you cover the train ticket?</p>
                      <div className="mt-2 flex gap-2" role="group" aria-label="Train ticket">
                        <button type="button" aria-pressed={f.train === "yes"} onClick={() => set("train", "yes")} className={chip(f.train === "yes")}>Yes, no problem</button>
                        <button type="button" aria-pressed={f.train === "no"} onClick={() => set("train", "no")} className={chip(f.train === "no")}>No</button>
                      </div>
                      {f.train === "no" && (
                        <p className="mt-3 rounded border border-accent/50 bg-accent/10 p-3 text-sm">
                          No problem. An online call is free and just as good.{" "}
                          <button type="button" onClick={() => { set("meeting", "online"); set("location", ""); set("train", ""); }} className="font-bold underline decoration-accent underline-offset-4">Switch to an online call</button>
                        </p>
                      )}
                      {f.train === "yes" && (
                        <label className="mt-3 block font-mono text-xs">Your address
                          <input autoComplete="street-address" value={f.place} onChange={(e) => set("place", e.target.value)} placeholder="Street, number, town" className="field mt-1.5" />
                        </label>
                      )}
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="h3 text-2xl">Who are we talking to?</h3>
              <div className="mt-3 flex gap-2" role="group" aria-label="Type">
                <button type="button" aria-pressed={f.isCompany} onClick={() => set("isCompany", true)} className={chip(f.isCompany)}>A company</button>
                <button type="button" aria-pressed={!f.isCompany} onClick={() => set("isCompany", false)} className={chip(!f.isCompany)}>Self-employed</button>
              </div>
              {f.isCompany && (
                <>
                  <label className="mt-3 block font-mono text-xs">Company name
                    <input autoComplete="organization" value={f.company} onChange={(e) => set("company", e.target.value)} className="field mt-1.5" />
                  </label>
                  <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Team size">
                    <span className="font-mono text-xs">People:</span>
                    {TEAM_SIZES.map((t) => (
                      <button type="button" key={t} aria-pressed={f.team === t} onClick={() => set("team", t)} className={chip(f.team === t)}>{t}</button>
                    ))}
                  </div>
                </>
              )}
              <label className="mt-3 block font-mono text-xs">Your name
                <input autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} className="field mt-1.5" />
              </label>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="block font-mono text-xs">Email
                  <input type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} placeholder="you@company.ch" className="field mt-1.5" />
                </label>
                <label className="block font-mono text-xs">Phone
                  <input type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+41 79 000 00 00" className="field mt-1.5" />
                </label>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h3 className="h3 text-2xl">Last one: where did you find us?</h3>
              <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Source">
                {SOURCES.map((s) => (
                  <button type="button" key={s} aria-pressed={f.source === s} onClick={() => set("source", s)} className={chip(f.source === s)}>{s}</button>
                ))}
              </div>
            </div>
          )}
        </div>

        <p role="alert" className="min-h-5 font-mono text-xs text-accent">{err}</p>

        <div className="mt-2 flex items-center justify-between gap-3">
          {step > 0 ? <button type="button" onClick={() => go(step - 1)} className="btn btn-ghost">Back</button> : <span />}
          {step < STEPS.length - 1 ? (
            <button key="next" type="button" onClick={next} className="btn btn-accent">Next</button>
          ) : (
            <button key="send" type="submit" disabled={state === "sending"} className="btn btn-accent disabled:opacity-60">
              {state === "sending" ? "Sending…" : "Send request"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
