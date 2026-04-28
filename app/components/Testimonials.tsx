"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* TODO: replace with verified Google / Facebook / MyBuilder reviews.
   Never fabricate named testimonials with full names. */
const REVIEWS = [
  {
    quote:
      "Our sash windows hadn't opened properly in years. He looked at them, explained exactly what was wrong, and had them running perfectly by the afternoon. No fuss, no overselling.",
    author: "Sarah M.",
    location: "Beverley",
  },
  {
    quote:
      "Replaced three misted units on the same visit. Fair price, tidy work, and he was on time — which is more than I can say for most tradesmen.",
    author: "David K.",
    location: "Cottingham",
  },
  {
    quote:
      "Needed a new back door frame after a break-in. He made it safe on the day, came back with a proper hardwood frame the following week. Exactly what you want.",
    author: "J. Thornton",
    location: "Hull",
  },
];

function StarRating() {
  return (
    <div className="star-rating flex gap-1" aria-label="Five stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          aria-hidden="true"
        >
          <path
            d="M7 1l1.545 3.131 3.455.502-2.5 2.436.59 3.438L7 8.897l-3.09 1.61.59-3.438-2.5-2.436 3.455-.502z"
            fill="var(--oxide)"
          />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      if (ruleRef.current) ruleRef.current.style.width = "100%";
      return;
    }

    // Hairline draw left → right
    gsap.fromTo(
      ruleRef.current,
      { width: "0%" },
      {
        width: "100%",
        duration: 0.8,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );

    // Cards fade up with stagger
    gsap.fromTo(
      cardsRef.current.filter(Boolean),
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-24 md:py-32"
      style={{ background: "var(--bone)" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Animated hairline */}
        <div
          ref={ruleRef}
          className="testimonial-rule mb-12"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="mb-12">
          <p
            className="uppercase text-xs font-medium tracking-widest mb-4"
            style={{ color: "var(--oxide)", letterSpacing: "0.12em" }}
          >
            What customers say
          </p>
          <h2
            className="font-display font-semibold"
            style={{
              fontSize: "clamp(28px, 4vw, 48px)",
              color: "var(--ink)",
              letterSpacing: "-0.02em",
            }}
          >
            Straight from the people who hired him.
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((r, i) => (
            <div
              key={i}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              className="flex flex-col gap-6 p-8"
              style={{
                background: "var(--paper)",
                borderTop: "2px solid var(--oxide)",
                opacity: 0,
              }}
            >
              <StarRating />
              <blockquote
                className="font-display italic leading-relaxed"
                style={{
                  fontSize: "clamp(16px, 1.5vw, 19px)",
                  color: "var(--ink)",
                }}
              >
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <footer>
                <p
                  className="text-sm font-medium"
                  style={{ color: "var(--graphite)" }}
                >
                  {r.author} &middot; {r.location}
                </p>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
