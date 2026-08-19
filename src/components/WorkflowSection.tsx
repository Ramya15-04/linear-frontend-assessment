import { useScrollReveal } from "../hooks/useScrollReveal";
import { SectionHeading, SheetLabel } from "./ui";

const steps = [
  {
    number: "01",
    title: "Plan",
    description: "Turn ideas into structured projects with clear scope.",
  },
  {
    number: "02",
    title: "Prioritize",
    description: "Rank work by impact so the team knows what's next.",
  },
  {
    number: "03",
    title: "Build",
    description: "Track issues and cycles as work actually happens.",
  },
  {
    number: "04",
    title: "Ship",
    description: "Close the loop with a clear, visible launch.",
  },
];

function Step({ step, index }: { step: (typeof steps)[number]; index: number }) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${index * 90}ms` : "0ms" }}
      className={`relative flex-1 rounded-2xl border border-line bg-surface/50 p-6 transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      <span className="font-mono text-[13px] tracking-widest text-signal">
        {step.number}
      </span>
      <h3 className="mt-3 font-display text-[19px] font-medium text-bone">
        {step.title}
      </h3>
      <p className="mt-2 text-[13px] leading-relaxed text-mute">
        {step.description}
      </p>
    </div>
  );
}

export default function WorkflowSection() {
  return (
    <section id="workflow" className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SheetLabel sheet="Sheet 03" title="Workflow" />
        <SectionHeading
          title="From idea to shipped."
          description="A single, connected path — so work never gets lost between planning and delivery."
        />

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[38px] hidden border-t border-dashed border-line2 lg:block"
          />
          <div className="flex flex-col gap-4 lg:flex-row">
            {steps.map((step, i) => (
              <Step key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
