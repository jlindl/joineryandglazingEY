@AGENTS.md
# Build Brief — Joinery and Glazing Services East Yorkshire
## A homepage for a master tradesman, not a corporate window factory.

You are an elite frontend engineer and art director. Build a single-page marketing website for **Joinery and Glazing Services East Yorkshire** — a Hull-based craftsman with **30+ years of experience** in all joinery and glazing work. Output must be production-ready, accessible, fast on a builder's mobile phone over 4G, and feel like it was hand-built by someone who has obsessed over every section transition.

This is **not** a generic tradesman template. The end result should make a homeowner stop scrolling and feel they have found someone who actually cares about their craft.

---

## 1. North Star

A homeowner in Beverley with a cracked Victorian sash window lands on this page from a Google search at 11pm. Within 8 seconds they should feel:

1. **Trust** — this person has done this for decades and knows what they are doing.
2. **Quality** — the work is hand-finished, not flat-packed.
3. **Locality** — they understand East Yorkshire houses (red brick terraces, Hull stock, Wolds villages, conservation areas).
4. **Reachability** — one tap and they are talking to him.

Every design decision serves those four feelings. Anything that does not goes in the bin.

---

## 2. Brand Truth (do not embellish)

- **Name:** Joinery and Glazing Services East Yorkshire
- **Operator scale:** Small, owner-operated. **Do not** invent a "team of expert craftsmen", a 50-strong workforce, awards he hasn't won, or a 1973 founding date. The honest pitch — *one experienced joiner, three decades of work, your job done properly* — is more persuasive than any fabrication.
- **Service area:** East Yorkshire — Hull, Beverley, Cottingham, Hessle, Brough, Driffield, Bridlington, Hornsea, Withernsea, the Wolds, Holderness.
- **Services to feature:**
  - Bespoke joinery (doors, frames, staircases, skirtings, bespoke timber pieces)
  - Sash window restoration and repair
  - Casement windows (timber and uPVC)
  - Double-glazed unit replacement (misted / blown units)
  - Glass replacement (smashed panes, splashbacks, mirrors)
  - Door hanging, locks, hinges, frames
  - Conservation-sympathetic work for period properties
  - General joinery repairs and second-fix carpentry
- **Tone:** Confident, plain-spoken, Yorkshire. No marketing froth. No "synergy." No "passion for delivering excellence." Write like a person who actually swings a hammer.

---

## 3. Design System

### Palette (derived from the logo)
| Token | Hex | Usage |
|---|---|---|
| `--oxide` | `#8B3A1E` | Primary brand accent. Yorkshire brick / iron oxide. Used sparingly for emphasis, never as a flat full-bleed background. |
| `--oxide-deep` | `#5C2410` | Hover states, deep accents |
| `--ink` | `#1A1714` | Primary text, headlines |
| `--graphite` | `#3A332D` | Secondary text |
| `--bone` | `#F5EFE6` | Page background — warm, not white |
| `--paper` | `#FBF7F0` | Card / surface elevation |
| `--brass` | `#B8924A` | Subtle metallic accent for fine rules and detail |
| `--shadow` | `rgba(26, 23, 20, 0.08)` | Soft elevation |

Backgrounds shift between `--bone` and `--paper` between sections to give a sense of paper layered on paper. **Never** use pure black or pure white anywhere.

### Typography
Use the Google Fonts CDN (no bundling).

- **Display:** `Fraunces` — opsz 144, weight 600, slight slant for emphasis where appropriate. This is a serif with workshop character and modern bones. Use it large.
- **Body:** `Inter` — weight 400 / 500 for everything else. Tight tracking on headlines (`-0.02em`), open tracking on small caps labels (`0.12em`).
- **Eyebrow labels:** `Inter` 500, uppercase, `0.12em` tracking, 12–13px, in `--oxide`.

Set a clean modular type scale. Display sizes go large on desktop (clamp up to ~104px on hero) — this is a portfolio-feeling site, not a SaaS dashboard.

### Motion principles
- **Easing:** custom cubic-bezier `(0.16, 1, 0.3, 1)` ("expo out") for entrances; `(0.7, 0, 0.84, 0)` for exits. **Never** use the default `ease`.
- **Durations:** 600–900ms for major reveals, 200–300ms for micro-interactions.
- **Reduced motion:** respect `prefers-reduced-motion` everywhere — animations collapse to instant fades or are removed.
- **Cinematic ≠ noisy.** Movement should feel like a heavy oak door swinging on good hinges — weighty, deliberate, never bouncy or twee.

### Imagery
Use placeholder image URLs from `https://images.unsplash.com/` with appropriate query strings (workshop hands, timber, sash windows, hand planes, woodgrain close-ups, Yorkshire brick exteriors). Add a subtle warm tone overlay (`mix-blend-mode: multiply` with a low-opacity `--oxide` layer) so all imagery shares the brand temperature. Mark these clearly in code comments as `TODO: replace with real project photos`.

---

## 4. Tech Stack

Keep it lean and hostable anywhere (Netlify, GitHub Pages, basic shared hosting):

- **Vanilla HTML / CSS / JS.** No framework, no build step.
- **GSAP 3** + **ScrollTrigger** (CDN) for cinematic scroll effects.
- **Lenis** (CDN) for buttery smooth scroll. Disabled on `prefers-reduced-motion`.
- **No jQuery. No Bootstrap. No Tailwind.** Hand-write the CSS — this site has too much character for utility classes.
- Use CSS custom properties for the design tokens above.
- File structure:
  ```
  /index.html
  /styles/main.css
  /scripts/main.js
  /assets/logo.png         (the transparent logo from earlier)
  /assets/og-image.jpg     (placeholder, document the spec)
  ```

The logo asset already exists as a transparent PNG and should be placed at `/assets/logo.png`. Reference it in markup, not as a CSS background, so screen readers get the alt text.

---

## 5. Page Architecture

Eight sections, in this order. Every section has a deliberate purpose — none are filler.

### 5.1 Hero — "The Reveal"
- Full-viewport. Background: `--bone` with a faint, hand-drawn-looking woodgrain SVG pattern at ~4% opacity.
- Logo enters first: scaled up to ~30% larger than its resting size, slightly blurred, then settles. 900ms.
- Headline appears in two lines, masked reveal (clip-path inset from bottom):
  > **Joinery and glazing,**
  > **done properly.**
- Sub-line below in `--graphite`, max-width 56ch:
  > *Three decades of hand-finished work across East Yorkshire. Sash windows, bespoke timber, glass replacement — by one tradesman who answers his own phone.*
- Two CTAs: primary `Request a quote` (filled `--oxide`), secondary `See the work` (ghost, `--ink` outline).
- Scroll cue at the bottom: a slow, vertical 1px brass line that draws downward on a 2-second loop with a small eyebrow label "Scroll".
- **Cinematic effect:** as the user scrolls out of hero, the headline's leading line moves ~40px slower than the body (parallax differential), and the logo scales down 5% and translates upward, so it feels like the page is tilting backward.

### 5.2 Trust Strip
A thin band, `--ink` background, `--bone` text. Horizontal row of four data points separated by hairline `--brass` rules:

> 30+ years on the tools · Owner-operated · Hull-based, East Yorkshire-wide · Free no-obligation quotes

On scroll into view: each data point fades in with a 100ms stagger, left to right.

### 5.3 The Story — "Three Decades of Sawdust"
A two-column layout on desktop, single column on mobile.

Left column (sticky on desktop, scrolls on mobile): a large vertical image of hands working timber — kept warm-toned, slightly desaturated.

Right column: scrolling prose, broken into three short paragraphs that introduce the operator, his philosophy, and his honesty about scale. Sample copy:

> **Eyebrow:** A craftsman, not a call centre
>
> Some firms send a salesman, then send a fitter who has never met him. That is not how this works. You speak to the joiner who will be doing the work, from the first phone call to the last coat of paint. If something is not right, there is one person to call — and he will pick up.
>
> Thirty years on the tools means most problems are familiar. A sash that won't lift. A door that swings shut on its own. A misted unit that has lost its seal. The diagnosis is usually quick. The repair is always done properly, with materials that will outlast the next owner.
>
> Across Hull, Beverley, the Wolds and the coast — from Victorian terraces to new-builds — the work is the same: measure twice, cut once, leave it cleaner than you found it.

**Cinematic effect:** as the right column scrolls past, the left image stays pinned and **subtly zooms** (~1.0 → 1.08 over the section duration). The hand in the image should feel like it is leaning in toward the reader.

### 5.4 Services — "What He Does"
A grid of service cards (3 × 3 on desktop, single column on mobile). Each card:
- Hairline border in `--graphite` at 15% opacity
- Service name in Fraunces, large
- One-line description in Inter
- Hover (desktop): card lifts 4px, border thickens to `--oxide`, a small `--brass` arrow slides in from the left

Services to list (use exact wording — short and direct):
1. **Sash window restoration** — Cords, weights, beads, glazing — kept original, working better than new.
2. **Bespoke timber joinery** — Doors, frames, staircases, custom pieces. Made to fit the building you actually have.
3. **Casement windows** — Timber or uPVC, supplied and fitted, with the joinery done right.
4. **Misted unit replacement** — Blown double-glazed panes swapped without replacing the whole frame.
5. **Glass replacement** — Smashed panes, mirrors, splashbacks. Same-week fitting where possible.
6. **Door hanging & repairs** — Hinges, locks, frames, dropped doors — the small jobs other people won't take.
7. **Period & conservation work** — Sympathetic repairs to listed and conservation-area properties.
8. **Second-fix carpentry** — Skirtings, architraves, ironmongery, the finishing details.
9. **Emergency boarding & repairs** — Break-in or storm damage made safe quickly, properly fixed after.

**Cinematic effect:** cards animate in on a 60ms-staggered grid as the section enters the viewport. Each card's content is masked by a `--oxide` sliding curtain that wipes left-to-right, revealing the text behind.

### 5.5 Process — "How a Job Runs"
The signature scroll moment of the site. Pinned section, ~3 viewports tall.

Five steps appear sequentially as the user scrolls:
1. **You call or message.** A quick description, ideally a photo. He will tell you on the phone whether it's a five-minute fix or a half-day job.
2. **He comes and looks.** Free, no pressure. Most quotes are given on the spot.
3. **You get a written quote.** No "from £X" nonsense — a real number for the work in front of him.
4. **The job gets done.** On the day agreed. Cleaner than he found it.
5. **You only pay when you're happy.** That's the whole guarantee.

The number for each step (1–5) renders huge in Fraunces, in `--oxide` outline-only style, behind the prose. As each step becomes active, the number fills in solid and the prose fades from `--graphite` to `--ink`. Inactive steps dim to 30% opacity.

A vertical hairline `--brass` rail runs down the left side of the section; a small filled circle slides down it as scroll progresses, marking the active step.

### 5.6 Showcase — "Recent Work"
Horizontal-scroll gallery on desktop (pinned section, scrolls horizontally as the user scrolls vertically). On mobile: standard vertical scroll.

8–10 project tiles. Each tile:
- A primary image (use varied Unsplash workshop / window / timber imagery, with TODO comments)
- A small caption: project type + town, e.g. "Sash restoration · Beverley", "Bespoke oak door · Cottingham", "Misted unit replacement · Hessle"
- Hover (desktop): image scales 1.04, caption rises slightly

The horizontal scroll should feel weighty — use Lenis's eased scroll value, not raw scroll. Add a faint progress bar at the bottom of the section showing horizontal position.

Above the gallery: an eyebrow `RECENT WORK` and a one-line headline:
> *A small selection. Most jobs go straight from the workshop to a happy customer.*

### 5.7 Testimonials — "What Customers Say"
**If real reviews are not yet available, mark this section with a clear `TODO: replace with verified Google / Facebook / MyBuilder reviews` comment and use generic, plausible placeholder text.** Never fabricate named testimonials with full names — that is dishonest and ruinous if discovered.

Three testimonial cards on desktop (single column mobile). Each: a short pull-quote in Fraunces italic, a first name + initial + town below in Inter, and a small five-pip rating drawn in SVG using `--oxide` (echoing the three stars in the logo).

**Cinematic effect:** as the section enters view, a single oxide hairline draws horizontally across the top of the section (left to right, 800ms), then the cards fade up with a 120ms stagger.

### 5.8 Contact — "Get in Touch"
Two-column on desktop. Left: a short, direct paragraph and the contact details. Right: a simple form.

**Left:**
> **Eyebrow:** Get a quote
>
> Tell me what's wrong, send a photo if you can, and I'll get back to you the same day. No obligation, no sales pressure.
>
> **Phone:** [TODO: real number]
> **Email:** [TODO: real email]
> **Hours:** Mon–Sat, 7am–6pm
> **Service area:** East Yorkshire — Hull, Beverley, the Wolds, Holderness coast.

**Right:** Form fields (no `<form>` action — use JS + a `mailto:` fallback, with a TODO for the user to wire to Formspree / Netlify Forms / their preferred handler):
- Name
- Phone or email (one field, label "How should I reach you?")
- Postcode (helps gauge travel)
- What's the job? (textarea)
- Submit button: `Send`

Inputs: warm `--paper` background, 1px `--graphite` border at 20% opacity, `--oxide` border on focus (no blue browser default — kill the focus ring and replace it). Generous padding. No placeholder text inside inputs — use floating labels.

### 5.9 Footer
Minimal. Logo (small, monochrome `--ink` version — apply a CSS filter to the existing PNG: `filter: grayscale(1) brightness(0.3)`). Address line. Tiny copyright. A single `--brass` hairline above. That's it.

---

## 6. Cinematic Scroll Specification (the showcase moments)

Implement these specific named effects. They are what elevates this from a competent site to a masterpiece:

1. **`hero-settle`** — Logo scales from 1.3 → 1.0 with a slight blur (4px → 0px) over 900ms on page load. Headline reveals on a `clip-path: inset(100% 0 0 0)` → `inset(0 0 0 0)` transition, 700ms, 80ms after logo settles.

2. **`parallax-differential`** — Hero headline first line moves at 0.7× scroll speed; second line and subhead at 1.0×; logo at 0.85×. Creates a layered, three-dimensional feeling as the user scrolls away.

3. **`pinned-zoom`** — Story section's left image is pinned via ScrollTrigger and scales from 1.0 to 1.08 over the section's scroll duration.

4. **`stagger-grid-reveal`** — Service cards reveal with a wiping curtain (oxide `transform: scaleX(1)` → `scaleX(0)` from `transform-origin: right`, 600ms, 60ms stagger).

5. **`pinned-step-counter`** — Process section pins for ~3 viewports. As scroll progresses, active-step index updates; numerals transition from outline to filled, prose color shifts, dot slides down rail. Use ScrollTrigger's `scrub` value at 0.6 for weighty feel.

6. **`horizontal-pin-scroll`** — Showcase section pins; vertical scroll translates the gallery horizontally. Use Lenis's smoothed scroll value, not native scroll, to avoid jank.

7. **`hairline-draw`** — Testimonial section's top rule animates `width: 0` → `width: 100%` over 800ms on enter.

8. **`magnetic-cta`** — Hero buttons have a subtle magnetic hover: cursor proximity within 40px causes the button to translate up to 6px toward the cursor. Disabled on touch devices.

9. **`number-count-up`** — Trust strip "30+" animates from 0 → 30 on enter, 1.2s, expo-out.

10. **`scroll-progress-rule`** — A 1px `--oxide` line at the very top of the page reflects total scroll progress. Subtle, never garish.

All effects respect `prefers-reduced-motion: reduce` and degrade to instant or no-op.

---

## 7. Technical Acceptance Criteria

- **Performance:** Lighthouse Performance ≥ 90 on mobile. Defer non-critical JS. Lazy-load images below the fold (`loading="lazy"`). Preconnect to Google Fonts. Inline critical CSS for the hero.
- **Accessibility:** Lighthouse Accessibility ≥ 95. Real semantic HTML (`<main>`, `<section>`, `<article>`, headings in correct order). Visible focus states (custom, on-brand). All imagery has meaningful alt text or is marked decorative. Form labels properly associated. Color contrast ≥ 4.5:1 for body text.
- **Responsive:** Test at 360px, 768px, 1024px, 1440px, 1920px. The cinematic effects should gracefully simplify on mobile (no horizontal-pin scroll on mobile — fall back to vertical).
- **SEO basics:** Proper `<title>`, `<meta description>`, OpenGraph + Twitter card tags, `LocalBusiness` JSON-LD schema with serviceArea = East Yorkshire and the listed services. `lang="en-GB"` on the html element.
- **No layout shift.** CLS ≤ 0.05.
- **Browsers:** Latest Chrome, Safari, Firefox, Edge. Safari iOS especially — test that Lenis + GSAP do not break momentum scroll.

---

## 8. What to Avoid (hard rules)

- ❌ No stock-template-feeling hero with a generic "We are a leading provider of..." paragraph.
- ❌ No invented team members, awards, certifications, or year-of-founding.
- ❌ No emoji icons. Use SVG line icons drawn in-house, or none at all.
- ❌ No carousels with auto-rotating slides. Carousels are user-hostile.
- ❌ No cookie banner unless an analytics tool is added (don't add one by default).
- ❌ No Tailwind classes scattered through the markup — write proper CSS.
- ❌ No bouncy, springy, "fun" animations. The motion language is **slow, weighty, certain**. A heavy oak door, not a beach ball.
- ❌ No purple gradients, glassmorphism, neon, or any 2021-SaaS visual cliché. This is a heritage trade business.
- ❌ Do not auto-play sound. Ever.

---

## 9. Deliverable

A working `index.html`, `main.css`, `main.js`, and the supplied `logo.png` in the structure given above. Code should be **commented where intent is non-obvious** — particularly the GSAP/ScrollTrigger setups — so the owner's future developer can maintain it.

Open the finished build and walk through it once yourself. If any section feels generic, rework it before declaring done.

---

## 10. Final note

A homepage like this is, in its way, the same job as a well-hung sash window: most of the value is invisible, in the parts the customer never sees, but they will feel it every time they use it. Build it accordingly.