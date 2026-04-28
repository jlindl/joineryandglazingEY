export default function SiteFooter() {
  return (
    <footer
      className="py-10"
      style={{ background: "var(--bone)", borderTop: "1px solid var(--brass)" }}
    >
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center md:items-end justify-between gap-4">
        {/* Monochrome logo */}
        <img
          src="/logo.png"
          alt="Joinery and Glazing Services East Yorkshire"
          className="h-10 w-auto"
          style={{ filter: "grayscale(1) brightness(0.3)" }}
          onError={(e) => {
            const el = e.currentTarget as HTMLImageElement;
            el.style.display = "none";
            const fallback = el.nextElementSibling as HTMLElement | null;
            if (fallback) fallback.style.display = "block";
          }}
        />
        {/* Text fallback */}
        <span
          className="hidden text-sm font-medium"
          style={{ color: "var(--ink)" }}
        >
          Joinery &amp; Glazing Services East Yorkshire
        </span>

        <div className="flex flex-col items-center md:items-end gap-1">
          <p className="text-sm" style={{ color: "var(--graphite)" }}>
            Hull, East Yorkshire
          </p>
          <p
            className="text-xs"
            style={{ color: "var(--graphite)", opacity: 0.6 }}
          >
            &copy; {new Date().getFullYear()} Joinery and Glazing Services East
            Yorkshire. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
