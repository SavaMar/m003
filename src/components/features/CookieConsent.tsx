"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { GTM_ID, openSettings, serverSnapshot, setChoice, snapshot, subscribe } from "@/lib/consent";

/* Google Tag Manager is only loaded after "Accept all". Essential cookies need no consent. */
const GTM = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`;

export default function CookieConsent() {
  const snap = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [choice, state] = snap.split("|");

  return (
    <>
      {choice === "all" && <Script id="gtm" strategy="afterInteractive">{GTM}</Script>}
      {state === "open" && (
        <div
          role="dialog"
          aria-labelledby="cookie-title"
          aria-describedby="cookie-text"
          className="fixed inset-x-3 bottom-3 z-[60] max-w-md animate-[stepin_.4s_ease-out] rounded-md border border-ink/25 bg-bg p-5 shadow-[6px_6px_0_0_var(--accent)] sm:inset-x-auto sm:bottom-5 sm:left-5"
        >
          <p id="cookie-title" className="eyebrow text-accent">[ cookies ]</p>
          <p id="cookie-text" className="mt-2 text-sm leading-relaxed">
            We always use the cookies this site needs to work. If you agree, we also use Google Analytics to see which pages help people. You can change your mind at any time in the footer.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => setChoice("essential")} className="btn btn-ghost !py-2">Essential only</button>
            <button type="button" onClick={() => setChoice("all")} className="btn btn-accent !py-2">Accept all</button>
          </div>
        </div>
      )}
    </>
  );
}

/** footer link to change the choice later */
export function CookieSettings({ className = "" }: { className?: string }) {
  return <button type="button" onClick={openSettings} className={className}>cookie settings</button>;
}
