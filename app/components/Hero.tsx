"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const btn1Ref = useRef<HTMLAnchorElement>(null);
  const btn2Ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set([logoRef.current, line1Ref.current, line2Ref.current, sublineRef.current, ctasRef.current], {
        opacity: 1,
        clipPath: "inset(0% 0 0 0)",
        y: 0,
      });
      return;
    }

    // Logo settle: scale down from 1.3, blur clears
    gsap.fromTo(
      logoRef.current,
      { scale: 1.25, filter: "blur(6px)", opacity: 0 },
      { scale: 1, filter: "blur(0px)", opacity: 1, duration: 0.9, ease: "cubic-bezier(0.16,1,0.3,1)" }
    );

    // Headline masked reveal (clip-path wipe from bottom)
    gsap.fromTo(
      [line1Ref.current, line2Ref.current],
      { clipPath: "inset(100% 0 0 0)" },
      { clipPath: "inset(0% 0 0 0)", duration: 0.75, ease: "cubic-bezier(0.16,1,0.3,1)", stagger: 0.13, delay: 0.95 }
    );

    // Subline + CTAs fade up
    gsap.fromTo(
      [sublineRef.current, ctasRef.current],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.65, ease: "cubic-bezier(0.16,1,0.3,1)", stagger: 0.1, delay: 1.5 }
    );

    // Parallax on scroll — bg image moves slower than foreground (Ken Burns exit)
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate(self) {
          const p = self.progress;
          // Background image scrolls at 40% of page speed (parallax)
          gsap.set(bgImgRef.current, { y: p * window.innerHeight * 0.4 });
          // Foreground layers — differential
          gsap.set(line1Ref.current, { y: p * -60 * 0.65 });
          gsap.set(line2Ref.current, { y: p * -60 });
          gsap.set(sublineRef.current, { y: p * -60 });
          gsap.set(logoRef.current, { y: p * -60 * 0.8, scale: 1 - p * 0.04 });
        },
      });
    }, sectionRef);

    // Magnetic CTAs (desktop only)
    const setupMagnetic = (el: HTMLAnchorElement | null) => {
      if (!el || window.matchMedia("(hover: none)").matches) return () => {};
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const dist = Math.hypot(dx, dy);
        if (dist < 80) {
          const s = (80 - dist) / 80;
          gsap.to(el, { x: dx * s * 0.35, y: dy * s * 0.35, duration: 0.3, ease: "power2.out" });
        } else {
          gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "power2.out" });
        }
      };
      const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "power2.out" });
      window.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      return () => {
        window.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    };

    const c1 = setupMagnetic(btn1Ref.current);
    const c2 = setupMagnetic(btn2Ref.current);

    return () => {
      ctx.revert();
      c1();
      c2();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image — TODO: replace with real project photo (Yorkshire exterior / workshop) */}
      <div
        ref={bgImgRef}
        className="absolute inset-0 will-change-transform"
        style={{ top: "-10%", height: "120%" }}
      >
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=85"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
          style={{ filter: "saturate(0.75)" }}
        />
      </div>

      {/* Dark gradient overlay — heavier at bottom, lets image breathe at top */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to bottom, rgba(26,23,20,0.45) 0%, rgba(26,23,20,0.52) 50%, rgba(26,23,20,0.78) 100%)",
        }}
      />

      {/* Warm oxide tint — brand temperature on the image */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: "var(--oxide)", opacity: 0.08, mixBlendMode: "multiply" }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-32 max-w-5xl mx-auto w-full">
        {/* Logo */}
        <div ref={logoRef} className="mb-10" style={{ opacity: 0 }}>
          <img
            src="/logo.png"
            alt="Joinery and Glazing Services East Yorkshire"
            className="h-16 w-auto md:h-24 mx-auto"
            style={{ filter: "brightness(0) invert(1)" }}
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement;
              img.style.display = "none";
              const fb = img.nextElementSibling as HTMLElement | null;
              if (fb) fb.style.display = "block";
            }}
          />
          <p
            className="hidden text-xs uppercase font-medium"
            style={{ color: "var(--bone)", letterSpacing: "0.2em" }}
          >
            Joinery &amp; Glazing East Yorkshire
          </p>
        </div>

        {/* Headline */}
        <h1
          className="mb-7 font-display font-semibold leading-none"
          style={{
            fontSize: "clamp(44px, 8.5vw, 100px)",
            letterSpacing: "-0.025em",
            color: "var(--bone)",
          }}
        >
          <span ref={line1Ref} className="block" style={{ clipPath: "inset(100% 0 0 0)" }}>
            Joinery and glazing,
          </span>
          <span ref={line2Ref} className="block" style={{ clipPath: "inset(100% 0 0 0)", color: "var(--brass)" }}>
            done properly.
          </span>
        </h1>

        {/* Sub-line */}
        <p
          ref={sublineRef}
          className="mb-10 text-base md:text-lg leading-8 max-w-xl"
          style={{ color: "rgba(245,239,230,0.75)", opacity: 0 }}
        >
          Three decades of hand-finished work across East Yorkshire. Sash windows,
          bespoke timber, glass replacement — by one tradesman who answers his own phone.
        </p>

        {/* CTAs */}
        <div ref={ctasRef} className="flex flex-wrap gap-4 justify-center" style={{ opacity: 0 }}>
          <a
            ref={btn1Ref}
            href="#contact"
            className="magnetic-btn px-8 py-4 text-sm font-medium uppercase tracking-wider"
            style={{ background: "var(--oxide)", color: "var(--bone)", letterSpacing: "0.08em" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--oxide-deep)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--oxide)")}
          >
            Request a quote
          </a>
          <a
            ref={btn2Ref}
            href="#showcase"
            className="magnetic-btn px-8 py-4 text-sm font-medium uppercase tracking-wider border"
            style={{
              borderColor: "rgba(245,239,230,0.4)",
              color: "var(--bone)",
              background: "transparent",
              letterSpacing: "0.08em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(245,239,230,0.1)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,239,230,0.7)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,239,230,0.4)";
            }}
          >
            See the work
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        aria-hidden="true"
      >
        <span
          className="uppercase font-medium"
          style={{ color: "rgba(245,239,230,0.5)", letterSpacing: "0.14em", fontSize: 10 }}
        >
          Scroll
        </span>
        <div className="scroll-cue-line" />
      </div>
    </section>
  );
}
