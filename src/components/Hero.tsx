import ProductPreview from "./ProductPreview";
import { Eyebrow } from "./ui";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] blueprint-grid"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] blueprint-grid-major"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />

      <div className="container-page">
        <div className="mx-auto max-w-[760px] text-center">
          <Eyebrow index="FIG. 01">Product &amp; project management</Eyebrow>

          <h1 className="text-balance font-display text-[40px] font-medium leading-[1.08] tracking-tight text-bone sm:text-[56px] lg:text-[64px]">
            Build products
            <br />
            without the busywork.
          </h1>

          {/* dimension line — a blueprint measurement rule, not decoration for its own sake */}
          <div className="mx-auto mt-6 flex max-w-[420px] items-center gap-2" aria-hidden="true">
            <span className="h-1.5 w-px bg-line2" />
            <span className="h-px flex-1 bg-line2" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute2">
              idea → shipped
            </span>
            <span className="h-px flex-1 bg-line2" />
            <span className="h-1.5 w-px bg-line2" />
          </div>

          <p className="mx-auto mt-6 max-w-[540px] text-balance text-[17px] leading-relaxed text-mute sm:text-[18px]">
            Plan projects, manage issues, and keep your team aligned from idea
            to launch — in one focused workspace.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-md bg-signal px-6 py-3 font-mono text-[14px] font-medium text-void transition-transform duration-200 hover:-translate-y-0.5"
            >
              Start Building
            </a>
            <a
              href="#product"
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-line2 px-6 py-3 font-mono text-[14px] text-mute transition-colors hover:border-line2 hover:text-bone"
            >
              Explore the workspace
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-[1080px] sm:mt-20">
          <ProductPreview />
        </div>
      </div>
    </section>
  );
}
