import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Dots404 from "@/components/visuals/Dots404";
import PixelWalker from "@/components/visuals/PixelWalker";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-5 pt-24 text-center">
        {/* the walker's lane is 56px tall and it stands on the lane's bottom edge, so the lane sits right above the dots */}
        <div className="relative w-full pt-14">
          <PixelWalker hop={0} party={false} />
          <Dots404 className="h-[min(40vw,320px)] w-full" />
        </div>
        <p className="eyebrow mt-8 text-ink/60">page not found</p>
        <p className="mt-3 max-w-md text-lg font-medium">This page wandered off. Let&apos;s get you back.</p>
        <Link href="/" className="mt-6 font-mono text-sm underline decoration-accent underline-offset-4 hover:text-accent">
          ← Back to home
        </Link>
      </main>
    </>
  );
}
