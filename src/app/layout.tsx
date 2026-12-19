import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import CookieConsent from "@/components/features/CookieConsent";
import { ACCENT_KEY } from "@/lib/theme";
import "./globals.css";

const head = Archivo({
  variable: "--f-head",
  subsets: ["latin"],
  axes: ["wdth"],
});
const mono = JetBrains_Mono({
  variable: "--f-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "m_003 studio — run your business without the busywork",
  description:
    "Run your business without the busywork. An independent studio in Switzerland that finds where your business loses time and money, and fixes it with simple systems, automation and software.",
};

/* set accent + js flag before first paint (no colour flash) */
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{var a=localStorage.getItem('${ACCENT_KEY}');if(a&&/^#[0-9a-f]{6}$/i.test(a)){var n=parseInt(a.slice(1),16),f=function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)},L=.2126*f(n>>16&255)+.7152*f(n>>8&255)+.0722*f(n&255);d.style.setProperty('--accent',a);d.style.setProperty('--on-accent',L>.35?'#111111':'#fffaf5')}}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${head.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        {children}
        <Analytics />
        <CookieConsent />
      </body>
    </html>
  );
}
