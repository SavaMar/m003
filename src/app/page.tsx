import AccentPicker from "@/components/features/AccentPicker";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { AboutAi, Contact, Cost, Faq, Hero, Industries, Levels, WorkPreview, Partner, Problem, Process, System } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Problem />
        <System />
        <Industries />
        <WorkPreview />
        <Cost />
        <Levels />
        <AboutAi />
        <Process />
        <Partner />
        <Faq />
        <Contact />
      </main>
      <Footer />
      {process.env.NODE_ENV === "development" && <AccentPicker />}
    </>
  );
}
