import { Stamp } from "./ui";

export default function CTASection() {
  return (
    <section id="cta" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 blueprint-grid"
        style={{
          maskImage: "radial-gradient(ellipse at center, black, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black, transparent 70%)",
        }}
      />
      <div className="container-page">
        <div className="mx-auto max-w-[620px] text-center">
          <div className="mb-6 flex justify-center">
            <Stamp>Ready to ship</Stamp>
          </div>
          <h2 className="text-balance font-display text-[34px] font-medium leading-[1.15] tracking-tight text-bone sm:text-[44px]">
            Make product work feel simple.
          </h2>
          <p className="mx-auto mt-4 max-w-[440px] text-[16px] leading-relaxed text-mute">
            A focused workspace for teams that care about building great
            products.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="#top"
              className="inline-flex items-center justify-center rounded-md bg-signal px-7 py-3.5 font-mono text-[14px] font-medium text-void transition-transform duration-200 hover:-translate-y-0.5"
            >
              Start Building
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
