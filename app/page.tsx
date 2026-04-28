"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import ScrollProgress from "./components/ScrollProgress";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import Story from "./components/Story";
import Services from "./components/Services";
import ProcessSection from "./components/ProcessSection";
import Showcase from "./components/Showcase";
import Testimonials from "./components/Testimonials";
import ContactSection from "./components/ContactSection";
import SiteFooter from "./components/SiteFooter";

export default function Home() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tickerFn = (time: number) => {
      lenis?.raf(time * 1000);
    };

    let lenis: Lenis | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      lenis?.destroy();
      gsap.ticker.remove(tickerFn);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <main>
      <ScrollProgress />
      <Header />
      <Hero />
      <TrustStrip />
      <Story />
      <Services />
      <ProcessSection />
      <Showcase />
      <Testimonials />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
