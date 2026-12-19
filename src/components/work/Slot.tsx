import Image from "next/image";

/** A framed media area. Shows the image when there is one, otherwise a clearly-labelled empty frame. */
export default function Slot({ src, alt, label, className = "", dark = false }: { src?: string; alt: string; label: string; className?: string; dark?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-md border ${dark ? "border-white/20 bg-black/30" : "border-ink/25 bg-bg2"} ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
      ) : (
        <div className="grid h-full min-h-40 w-full place-items-center p-6 text-center font-mono text-xs uppercase tracking-widest opacity-60">
          <span>[ {label} ]</span>
        </div>
      )}
    </div>
  );
}
