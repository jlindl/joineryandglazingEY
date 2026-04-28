"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#showcase", label: "Work" },
  { href: "#story", label: "About" },
  { href: "#contact", label: "Get a quote" },
];

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Transparent over hero → solid --ink after hero scrolls past
    ScrollTrigger.create({
      trigger: "#hero",
      start: "bottom top+=72",
      onEnter: () => {
        gsap.to(headerRef.current, {
          backgroundColor: "rgba(26, 23, 20, 0.97)",
          backdropFilter: "blur(12px)",
          duration: 0.4,
          ease: "power2.out",
        });
      },
      onLeaveBack: () => {
        gsap.to(headerRef.current, {
          backgroundColor: "transparent",
          backdropFilter: "blur(0px)",
          duration: 0.35,
          ease: "power2.out",
        });
      },
    });
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const close = () => setMobileOpen(false);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between"
        style={{
          height: 72,
          padding: "0 clamp(20px, 4vw, 48px)",
          backgroundColor: "transparent",
        }}
      >
        {/* Logo */}
        <a href="#hero" aria-label="Home" className="shrink-0">
          <img
            src="/logo.png"
            alt="Joinery and Glazing Services East Yorkshire"
            style={{ height: 38, width: "auto", filter: "brightness(0) invert(1)" }}
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement;
              img.style.display = "none";
              const fb = img.nextElementSibling as HTMLElement | null;
              if (fb) fb.style.display = "block";
            }}
          />
          {/* Text fallback */}
          <span
            className="hidden font-display font-semibold"
            style={{ color: "var(--bone)", fontSize: 15, letterSpacing: "-0.01em" }}
          >
            J&amp;G East Yorkshire
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main">
          {NAV.slice(0, 3).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium"
              style={{ color: "var(--bone)", opacity: 0.85, letterSpacing: "0.01em" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.85")}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm font-medium px-5 py-2.5"
            style={{ background: "var(--oxide)", color: "var(--bone)" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--oxide-deep)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--oxide)")}
          >
            Get a quote
          </a>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] p-2 -mr-2"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-6 h-px"
              style={{
                background: "var(--bone)",
                transition: "transform 300ms cubic-bezier(0.16,1,0.3,1), opacity 200ms ease",
                transform:
                  mobileOpen && i === 0
                    ? "translateY(6px) rotate(45deg)"
                    : mobileOpen && i === 2
                    ? "translateY(-6px) rotate(-45deg)"
                    : "none",
                opacity: mobileOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </header>

      {/* Mobile fullscreen menu */}
      <div
        className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-8 md:hidden"
        style={{
          background: "var(--ink)",
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "auto" : "none",
          transition: "opacity 350ms cubic-bezier(0.16,1,0.3,1)",
        }}
        aria-hidden={!mobileOpen}
      >
        {NAV.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={close}
            className="font-display font-semibold"
            style={{
              fontSize: "clamp(28px, 7vw, 44px)",
              color: "var(--bone)",
              letterSpacing: "-0.02em",
              transform: mobileOpen ? "translateY(0)" : "translateY(16px)",
              transition: `transform 400ms cubic-bezier(0.16,1,0.3,1) ${i * 40}ms, opacity 300ms ease ${i * 40}ms`,
              opacity: mobileOpen ? 1 : 0,
            }}
          >
            {link.label}
          </a>
        ))}
        <div
          className="mt-6 w-10 h-px"
          style={{ background: "var(--brass)", opacity: mobileOpen ? 1 : 0, transition: "opacity 400ms ease 160ms" }}
          aria-hidden="true"
        />
        {/* TODO: replace with real phone number */}
        <a
          href="tel:TODO"
          onClick={close}
          className="text-sm tracking-wider uppercase"
          style={{
            color: "var(--brass)",
            letterSpacing: "0.1em",
            opacity: mobileOpen ? 1 : 0,
            transition: "opacity 400ms ease 200ms",
          }}
        >
          Call now
        </a>
      </div>
    </>
  );
}
