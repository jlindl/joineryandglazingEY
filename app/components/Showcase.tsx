"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* TODO: replace all src values with real project photos */
const PROJECTS = [
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80",
    caption: "Sash restoration · Beverley",
  },
  {
    src: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=700&q=80",
    caption: "Bespoke oak door · Cottingham",
  },
  {
    src: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700&q=80",
    caption: "Misted unit replacement · Hessle",
  },
  {
    src: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=700&q=80",
    caption: "Staircase joinery · Beverley",
  },
  {
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=80",
    caption: "Casement windows · Brough",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=80",
    caption: "Conservation repair · Driffield",
  },
  {
    src: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=700&q=80",
    caption: "Glass replacement · Hornsea",
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80",
    caption: "Skirting & architraves · Hull",
  },
];

export default function Showcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (!isDesktop) return;

    // How far to scroll horizontally = total track width minus one viewport width
    const getScrollDist = () => track.scrollWidth - section.offsetWidth;

    const tween = gsap.to(track, {
      x: () => -getScrollDist(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        // ScrollTrigger adds the scroll distance as padding automatically when pin:true
        end: () => "+=" + getScrollDist(),
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate(self) {
          if (progressFillRef.current) {
            progressFillRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    /* sectionRef is both the pin target and the trigger — GSAP adds scroll padding automatically */
    <div
      ref={sectionRef}
      id="showcase"
      className="overflow-hidden"
      style={{ background: "var(--ink)" }}
    >
      {/* Inner layout — pinned as a unit */}
      <div className="flex flex-col h-screen justify-between py-16 px-6 md:px-12">
        {/* Header */}
        <div className="max-w-2xl">
          <p
            className="uppercase text-xs font-medium mb-3"
            style={{ color: "var(--oxide)", letterSpacing: "0.12em" }}
          >
            Recent Work
          </p>
          <h2
            className="font-display font-semibold italic"
            style={{
              fontSize: "clamp(22px, 3vw, 38px)",
              color: "var(--bone)",
              letterSpacing: "-0.02em",
            }}
          >
            A small selection. Most jobs go straight from the workshop to a happy customer.
          </h2>
        </div>

        {/* Scrolling track — overflows intentionally, GSAP drives x */}
        <div
          ref={trackRef}
          className="flex gap-5 will-change-transform"
          style={{ width: "max-content" }}
        >
          {PROJECTS.map((p, i) => (
            <div
              key={i}
              className="group shrink-0"
              style={{ width: "clamp(220px, 24vw, 340px)" }}
            >
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: "3 / 4" }}
              >
                <img
                  src={p.src}
                  alt={p.caption}
                  className="w-full h-full object-cover"
                  style={{ transition: "transform 700ms cubic-bezier(0.16,1,0.3,1)" }}
                  loading="lazy"
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.transform = "scale(1.05)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.transform = "scale(1)")
                  }
                />
                {/* Warm tint */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "var(--oxide)", opacity: 0.07, mixBlendMode: "multiply" }}
                  aria-hidden="true"
                />
              </div>
              <p
                className="mt-3 text-sm"
                style={{
                  color: "var(--brass)",
                  transition: "transform 300ms cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                {p.caption}
              </p>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-full" style={{ height: 1, background: "rgba(184,146,74,0.2)" }}>
          <div
            ref={progressFillRef}
            style={{
              height: "100%",
              background: "var(--brass)",
              transformOrigin: "left",
              transform: "scaleX(0)",
            }}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
