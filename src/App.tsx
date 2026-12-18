import { useEffect } from "react";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { FloatingWhatsApp } from "./components/layout/FloatingWhatsApp";
import { BookNow } from "./components/layout/BookNow";
import { DelayedFormPopup } from "./components/layout/DelayedFormPopup";
import { CookieBanner } from "./components/layout/CookieBanner";
import { ScrollProgress } from "./components/layout/ScrollProgress";
import { Splash } from "./components/layout/Splash";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Founder } from "./components/sections/Founder";
import { Programmes } from "./components/sections/Programmes";
import { Benefits } from "./components/sections/Benefits";
import { Why } from "./components/sections/Why";
import { Centres } from "./components/sections/Centres";
import { Gallery } from "./components/sections/Gallery";
import { Enquiry } from "./components/sections/Enquiry";
import { CtaBanner } from "./components/sections/CtaBanner";
import { useLenis } from "./hooks/useLenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useLenis();

  // Refresh ScrollTrigger measurements once images/fonts settle
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      clearTimeout(t);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-bold focus:text-white"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <Splash />
      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Founder />
        <Programmes />
        <Benefits />
        <Why />
        <Centres />
        <Gallery />
        <Enquiry />
        <CtaBanner />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <BookNow />
      <DelayedFormPopup />
      <CookieBanner />
    </>
  );
}
