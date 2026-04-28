"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SERVICES = [
  {
    name: "Sash window restoration",
    desc: "Cords, weights, beads, glazing — kept original, working better than new.",
  },
  {
    name: "Bespoke timber joinery",
    desc: "Doors, frames, staircases, custom pieces. Made to fit the building you actually have.",
  },
  {
    name: "Casement windows",
    desc: "Timber or uPVC, supplied and fitted, with the joinery done right.",
  },
  {
    name: "Misted unit replacement",
    desc: "Blown double-glazed panes swapped without replacing the whole frame.",
  },
  {
    name: "Glass replacement",
    desc: "Smashed panes, mirrors, splashbacks. Same-week fitting where possible.",
  },
  {
    name: "Door hanging & repairs",
    desc: "Hinges, locks, frames, dropped doors — the small jobs other people won't take.",
  },
  {
    name: "Period & conservation work",
    desc: "Sympathetic repairs to listed and conservation-area properties.",
  },
  {
    name: "Second-fix carpentry",
    desc: "Skirtings, architraves, ironmongery, the finishing details.",
  },
  {
    name: "Emergency boarding & repairs",
    desc: "Break-in or storm damage made safe quickly, properly fixed after.",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const curtainsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      curtainsRef.current.forEach((c) => c && (c.style.display = "none"));
      return;
    }

    // Staggered curtain wipe reveal: oxide panel slides from right to left (scaleX 1→0)
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const curtain = curtainsRef.current[i];

      gsap.fromTo(
        curtain,
        { scaleX: 1 },
        {
          scaleX: 0,
          duration: 0.6,
          ease: "cubic-bezier(0.16, 1, 0.3, 1)",
          delay: (i % 3) * 0.06 + Math.floor(i / 3) * 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    });
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 md:py-32"
      style={{ background: "var(--bone)" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-16">
          <p
            className="uppercase text-xs font-medium tracking-widest mb-4"
            style={{ color: "var(--oxide)", letterSpacing: "0.12em" }}
          >
            What he does
          </p>
          <h2
            className="font-display font-semibold"
            style={{
              fontSize: "clamp(32px, 5vw, 56px)",
              color: "var(--ink)",
              letterSpacing: "-0.02em",
            }}
          >
            The full scope of the work.
          </h2>
        </div>

        {/* 3×3 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-ink/10">
          {SERVICES.map((svc, i) => (
            <div
              key={i}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              className="service-card group relative p-8 flex flex-col gap-3"
              style={{ background: "var(--paper)" }}
            >
              {/* Oxide curtain overlay (GSAP removes it) */}
              <div
                ref={(el) => {
                  curtainsRef.current[i] = el;
                }}
                className="service-card-curtain"
                aria-hidden="true"
              />

              {/* Brass arrow */}
              <span
                className="card-arrow absolute right-6 top-1/2 -translate-y-1/2 text-base font-medium"
                style={{ color: "var(--brass)" }}
                aria-hidden="true"
              >
                →
              </span>

              <h3
                className="font-display font-semibold leading-tight"
                style={{
                  fontSize: "clamp(20px, 2.5vw, 26px)",
                  color: "var(--ink)",
                }}
              >
                {svc.name}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--graphite)" }}
              >
                {svc.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
