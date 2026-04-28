"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STEPS = [
  {
    num: "01",
    label: "Call",
    title: "You call or message.",
    body: "A quick description, ideally a photo. He'll tell you on the phone whether it's a five-minute fix or a half-day job.",
  },
  {
    num: "02",
    label: "Visit",
    title: "He comes and looks.",
    body: "Free, no pressure. Most quotes are given on the spot.",
  },
  {
    num: "03",
    label: "Quote",
    title: "You get a written quote.",
    body: "No “from £X” nonsense — a real number for the work in front of him.",
  },
  {
    num: "04",
    label: "Work",
    title: "The job gets done.",
    body: "On the day agreed. Cleaner than he found it.",
  },
  {
    num: "05",
    label: "Done",
    title: "You only pay when you’re happy.",
    body: "That’s the whole guarantee.",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  // Vertical mobile line
  const vLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      // Reveal everything immediately
      gsap.set([lineRef.current, vLineRef.current], { scaleX: 1, scaleY: 1 });
      gsap.set([...circleRefs.current, ...contentRefs.current], { opacity: 1, y: 0 });
      return;
    }

    const trigger = {
      trigger: sectionRef.current,
      start: "top 68%",
    };

    // Desktop horizontal connector line draws left → right
    gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.1, ease: "cubic-bezier(0.16,1,0.3,1)", scrollTrigger: trigger }
    );

    // Mobile vertical connector line draws top → bottom
    gsap.fromTo(
      vLineRef.current,
      { scaleY: 0 },
      { scaleY: 1, duration: 1.4, ease: "cubic-bezier(0.16,1,0.3,1)", scrollTrigger: trigger }
    );

    // Circles drop down from above — staggered
    gsap.fromTo(
      circleRefs.current.filter(Boolean),
      { y: -28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        ease: "cubic-bezier(0.16,1,0.3,1)",
        stagger: 0.09,
        delay: 0.25,
        scrollTrigger: trigger,
      }
    );

    // Content blocks fade up — staggered after circles
    gsap.fromTo(
      contentRefs.current.filter(Boolean),
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "cubic-bezier(0.16,1,0.3,1)",
        stagger: 0.09,
        delay: 0.55,
        scrollTrigger: trigger,
      }
    );
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-24 md:py-32"
      style={{ background: "var(--paper)" }}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <p
            className="uppercase text-xs font-medium mb-4"
            style={{ color: "var(--oxide)", letterSpacing: "0.12em" }}
          >
            How a job runs
          </p>
          <h2
            className="font-display font-semibold"
            style={{
              fontSize: "clamp(30px, 4.5vw, 56px)",
              color: "var(--ink)",
              letterSpacing: "-0.02em",
            }}
          >
            Five honest promises.
          </h2>
        </div>

        {/* ── Desktop: horizontal timeline ──────────────────── */}
        <div className="hidden md:block">
          {/* Circle row + connector line */}
          <div className="relative flex mb-10" style={{ height: 44 }}>
            {/* Connector line — GSAP draws scaleX 0 → 1 */}
            <div
              ref={lineRef}
              className="absolute"
              style={{
                top: "50%",
                left: "calc(44px / 2)",
                right: "calc(44px / 2)",
                height: 1,
                background: "var(--brass)",
                transform: "scaleX(0)",
                transformOrigin: "left",
              }}
              aria-hidden="true"
            />

            {STEPS.map((step, i) => (
              <div
                key={i}
                className="flex flex-1 justify-center items-center relative z-10"
              >
                <div
                  ref={(el) => { circleRefs.current[i] = el; }}
                  className="flex items-center justify-center"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "var(--oxide)",
                    opacity: 0,
                    transition: "transform 220ms cubic-bezier(0.16,1,0.3,1)",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1.15)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}
                >
                  <span
                    className="font-display font-semibold"
                    style={{ color: "var(--bone)", fontSize: 15, letterSpacing: "-0.02em" }}
                  >
                    {step.num}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Content row */}
          <div className="flex gap-4">
            {STEPS.map((step, i) => (
              <div
                key={i}
                ref={(el) => { contentRefs.current[i] = el; }}
                className="flex-1 pt-6 opacity-0"
                style={{
                  borderTop: "1px solid rgba(58,51,45,0.1)",
                }}
              >
                <span
                  className="block uppercase font-medium mb-3"
                  style={{
                    color: "var(--oxide)",
                    fontSize: 10,
                    letterSpacing: "0.14em",
                  }}
                >
                  {step.label}
                </span>
                <h3
                  className="font-display font-semibold leading-snug mb-3"
                  style={{
                    fontSize: "clamp(16px, 1.5vw, 20px)",
                    color: "var(--ink)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-6"
                  style={{ color: "var(--graphite)" }}
                >
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Mobile: vertical timeline ─────────────────────── */}
        <div className="md:hidden relative">
          {/* Vertical connector line */}
          <div
            ref={vLineRef}
            className="absolute"
            style={{
              left: 21,
              top: 22,
              bottom: 22,
              width: 1,
              background: "var(--brass)",
              transform: "scaleY(0)",
              transformOrigin: "top",
            }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-10">
            {STEPS.map((step, i) => (
              <div key={i} className="flex gap-6 items-start">
                {/* Circle — stored after the 5 desktop circles so GSAP targets both sets */}
                <div
                  ref={(el) => { circleRefs.current[STEPS.length + i] = el; }}
                  className="shrink-0 flex items-center justify-center relative z-10 opacity-0"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "var(--oxide)",
                  }}
                >
                  <span
                    className="font-display font-semibold"
                    style={{ color: "var(--bone)", fontSize: 15 }}
                  >
                    {step.num}
                  </span>
                </div>

                {/* Content */}
                <div
                  className="pt-2 pb-2 opacity-0"
                  ref={(el) => { contentRefs.current[STEPS.length + i] = el; }}
                >
                  <span
                    className="block uppercase font-medium mb-2"
                    style={{ color: "var(--oxide)", fontSize: 10, letterSpacing: "0.14em" }}
                  >
                    {step.label}
                  </span>
                  <h3
                    className="font-display font-semibold leading-snug mb-2"
                    style={{ fontSize: "clamp(17px, 4vw, 22px)", color: "var(--ink)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm leading-6" style={{ color: "var(--graphite)" }}>
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing statement */}
        <div
          className="mt-16 md:mt-20 pt-8"
          style={{ borderTop: "1px solid rgba(58,51,45,0.1)" }}
        >
          <p
            className="font-display italic"
            style={{
              fontSize: "clamp(18px, 2vw, 24px)",
              color: "var(--graphite)",
              letterSpacing: "-0.01em",
            }}
          >
            One joiner. One phone number. One guarantee.
          </p>
        </div>
      </div>
    </section>
  );
}
