"use client";

import { useEffect, useRef, FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    gsap.fromTo(
      [leftRef.current, formRef.current],
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      }
    );
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const contact = data.get("contact") as string;
    const postcode = data.get("postcode") as string;
    const job = data.get("job") as string;

    /* TODO: wire to Formspree / Netlify Forms / preferred handler.
       mailto: fallback used for now. */
    window.location.href = `mailto:TODO_REAL_EMAIL?subject=Quote request from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nHow to reach me: ${contact}\nPostcode: ${postcode}\n\nJob description:\n${job}`)}`;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 md:py-32"
      style={{ background: "var(--paper)" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: contact details */}
          <div ref={leftRef} style={{ opacity: 0 }}>
            <p
              className="uppercase text-xs font-medium tracking-widest mb-4"
              style={{ color: "var(--oxide)", letterSpacing: "0.12em" }}
            >
              Get a quote
            </p>
            <h2
              className="font-display font-semibold mb-6"
              style={{
                fontSize: "clamp(28px, 4vw, 48px)",
                color: "var(--ink)",
                letterSpacing: "-0.02em",
              }}
            >
              Tell me what&apos;s wrong.
            </h2>
            <p className="text-base leading-8 mb-10" style={{ color: "var(--graphite)" }}>
              Send a photo if you can, and I&apos;ll get back to you the same day.
              No obligation, no sales pressure.
            </p>

            <div className="flex flex-col gap-5">
              <div>
                <p
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{ color: "var(--oxide)", letterSpacing: "0.1em" }}
                >
                  Phone
                </p>
                {/* TODO: real phone number */}
                <a
                  href="tel:TODO"
                  className="text-lg font-medium transition-colors hover:underline"
                  style={{ color: "var(--ink)" }}
                >
                  TODO: real number
                </a>
              </div>

              <div>
                <p
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{ color: "var(--oxide)", letterSpacing: "0.1em" }}
                >
                  Email
                </p>
                {/* TODO: real email address */}
                <a
                  href="mailto:TODO"
                  className="text-lg font-medium transition-colors hover:underline"
                  style={{ color: "var(--ink)" }}
                >
                  TODO: real email
                </a>
              </div>

              <div>
                <p
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{ color: "var(--oxide)", letterSpacing: "0.1em" }}
                >
                  Hours
                </p>
                <p className="text-base" style={{ color: "var(--graphite)" }}>
                  Mon–Sat, 7am–6pm
                </p>
              </div>

              <div>
                <p
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{ color: "var(--oxide)", letterSpacing: "0.1em" }}
                >
                  Service area
                </p>
                <p className="text-base leading-7" style={{ color: "var(--graphite)" }}>
                  East Yorkshire — Hull, Beverley, the Wolds,
                  <br />
                  Holderness coast and beyond.
                </p>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div ref={formRef} style={{ opacity: 0 }}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              {/* Name */}
              <div className="field-wrap">
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder=" "
                  required
                  autoComplete="name"
                />
                <label htmlFor="name">Your name</label>
              </div>

              {/* Contact */}
              <div className="field-wrap">
                <input
                  type="text"
                  name="contact"
                  id="contact"
                  placeholder=" "
                  required
                  autoComplete="email tel"
                />
                <label htmlFor="contact">How should I reach you?</label>
              </div>

              {/* Postcode */}
              <div className="field-wrap">
                <input
                  type="text"
                  name="postcode"
                  id="postcode"
                  placeholder=" "
                  autoComplete="postal-code"
                />
                <label htmlFor="postcode">Postcode</label>
              </div>

              {/* Job description */}
              <div className="field-wrap">
                <textarea
                  name="job"
                  id="job"
                  placeholder=" "
                  rows={5}
                  required
                />
                <label htmlFor="job">What&apos;s the job?</label>
              </div>

              <button
                type="submit"
                className="self-start px-10 py-4 text-base font-medium transition-colors"
                style={{ background: "var(--oxide)", color: "var(--bone)" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    "var(--oxide-deep)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    "var(--oxide)")
                }
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
