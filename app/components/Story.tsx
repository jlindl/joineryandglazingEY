"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    // Pinned zoom on the left image as right column scrolls
    gsap.fromTo(
      imgRef.current,
      { scale: 1 },
      {
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      }
    );

    // Fade-in prose paragraphs
    gsap.fromTo(
      textRef.current?.querySelectorAll("p, h2, .eyebrow") ?? [],
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative"
      style={{ background: "var(--paper)" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row gap-0">
          {/* Left: sticky image */}
          <div className="md:w-1/2 md:sticky md:top-0 md:self-start md:h-screen flex items-center overflow-hidden">
            <div
              ref={imgWrapRef}
              className="relative w-full overflow-hidden"
              style={{ height: "clamp(300px, 60vh, 720px)" }}
            >
              {/* TODO: replace with real project photo — hands working timber */}
              <img
                ref={imgRef}
                src="https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80"
                alt="Close-up of hands working on timber joinery"
                className="w-full h-full object-cover"
                loading="lazy"
                style={{
                  /* Warm tone overlay effect */
                  filter: "saturate(0.85)",
                  mixBlendMode: "multiply",
                }}
              />
              {/* Warm oxide overlay for brand temperature */}
              <div
                className="absolute inset-0 pointer-events-none"
                aria-hidden="true"
                style={{
                  background: "var(--oxide)",
                  opacity: 0.06,
                  mixBlendMode: "multiply",
                }}
              />
            </div>
          </div>

          {/* Right: scrolling prose */}
          <div
            ref={textRef}
            className="md:w-1/2 py-16 md:py-32 px-0 md:pl-16 flex flex-col justify-center gap-10"
          >
            <div>
              <p
                className="eyebrow uppercase text-xs font-medium tracking-widest mb-4"
                style={{ color: "var(--oxide)", letterSpacing: "0.12em" }}
              >
                A craftsman, not a call centre
              </p>
              <h2
                className="font-display font-semibold mb-6 leading-snug"
                style={{
                  fontSize: "clamp(28px, 4vw, 44px)",
                  color: "var(--ink)",
                  letterSpacing: "-0.02em",
                }}
              >
                Three Decades of Sawdust
              </h2>
              <p className="text-base leading-8" style={{ color: "var(--graphite)" }}>
                Some firms send a salesman, then send a fitter who has never
                met him. That is not how this works. You speak to the joiner
                who will be doing the work, from the first phone call to the
                last coat of paint. If something is not right, there is one
                person to call — and he will pick up.
              </p>
            </div>

            <p className="text-base leading-8" style={{ color: "var(--graphite)" }}>
              Thirty years on the tools means most problems are familiar. A
              sash that won&apos;t lift. A door that swings shut on its own. A
              misted unit that has lost its seal. The diagnosis is usually
              quick. The repair is always done properly, with materials that
              will outlast the next owner.
            </p>

            <p className="text-base leading-8" style={{ color: "var(--graphite)" }}>
              Across Hull, Beverley, the Wolds and the coast — from Victorian
              terraces to new-builds — the work is the same: measure twice,
              cut once, leave it cleaner than you found it.
            </p>

            {/* Brass rule detail */}
            <div
              className="w-16 h-px"
              style={{ background: "var(--brass)" }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
