# m_003 studio

Marketing site for m_003 — Next.js (App Router) · TypeScript · Tailwind v4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Structure

```
src/
  app/
    layout.tsx            fonts, metadata, pre-paint accent script
    page.tsx              composes the sections (no markup of its own)
    globals.css           theme tokens + surfaces (.mat cutting-mat, .dots, .dots-strong), buttons, motion
    api/contact/route.ts  booking-form endpoint → forwards to CONTACT_WEBHOOK_URL
  components/
    layout/               Navbar, Footer, Logo, FooterLogo (typing "studio")
    sections/             one file per page section (Hero … Contact), exported from index.ts
    work/                 case-study building blocks (CaseView, BeforeAfter, Slot)
    features/             interactive pieces: AccentPicker (dev only), Calculator, ContactForm (5 steps)
    visuals/              AsciiField (the wave), PixelFace (m_0 face), PixelWalker (form character), Venn, SystemMap
    ui/                   Reveal (scroll reveal), SectionHead, Marquee
  content/site.ts         all page copy as data — edit text here (BLOG_URL, FAQ approval flag too)
  content/work.ts         case studies for /work — add REAL cases to `cases`; empty = page hidden in production
  lib/                    contact.ts (form constants + validation, shared with API), schedule.ts (bookable days:
                          weekdays, Swiss holidays, BLOCKED_DATES), theme.ts, hooks.ts
```

## Theming

One CSS variable, `--accent`, drives the ASCII field, cutting-mat lines, dot patterns,
buttons and highlights. The floating picker (bottom-right) changes it live and remembers it
in `localStorage`. Defaults live at the top of `globals.css`.

## Booking form

5 steps (what you need → tell us → online call / in person → about you → where you found us). Submissions are POSTed to `CONTACT_WEBHOOK_URL`
(see `.env.example`) — point it at an n8n webhook. In dev, leads are just logged to the terminal.
