"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STATS = [
  { value: "30+", label: "years on the tools", countUp: true },
  { value: "Owner-operated", label: "one joiner, your job", countUp: false },
  { value: "Hull-based", label: "East Yorkshire-wide", countUp: false },
  { value: "Free quotes", label: "no obligation", countUp: false },
];

export default function TrustStrip() {
  const stripRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    // Stagger fade-in left to right
    gsap.fromTo(
      itemsRef.current.filter(Boolean),
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        stagger: 0.1,
        scrollTrigger: {
          trigger: stripRef.current,
          start: "top 85%",
        },
      }
    );

    // Count-up "30" animation
    if (countRef.current) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: 30,
        duration: 1.2,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        scrollTrigger: {
          trigger: stripRef.current,
          start: "top 85%",
        },
        onUpdate() {
          if (countRef.current) {
            countRef.current.textContent = Math.round(obj.val).toString();
          }
        },
      });
    }
  }, []);

  return (
    <div
      ref={stripRef}
      className="w-full"
      style={{ background: "var(--ink)" }}
      role="region"
      aria-label="At a glance"
    >
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {STATS.map((stat, i) => (
            <div
              key={i}
              ref={(el) => {
                itemsRef.current[i] = el;
              }}
              className="flex flex-col items-center text-center px-6 py-4 relative"
              style={{ opacity: 0 }}
            >
              {/* Hairline brass divider between items */}
              {i > 0 && (
                <span
                  className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-8 w-px"
                  style={{ background: "var(--brass)", opacity: 0.5 }}
                  aria-hidden="true"
                />
              )}

              <span
                className="font-display font-semibold leading-none mb-1"
                style={{
                  fontSize: "clamp(22px, 3.5vw, 32px)",
                  color: "var(--bone)",
                }}
              >
                {stat.countUp ? (
                  <>
                    <span ref={countRef}>0</span>+
                  </>
                ) : (
                  stat.value
                )}
              </span>
              <span
                className="text-sm"
                style={{ color: "var(--brass)", letterSpacing: "0.04em" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
