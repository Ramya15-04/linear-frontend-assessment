import { Avatar, SectionHeading, SheetLabel } from "./ui";

function IssueMiniCard() {
  return (
    <div className="rounded-lg border border-line bg-void p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] text-mute2">WEB-122</span>
        <span className="h-1.5 w-1.5 rounded-full bg-coral" />
      </div>
      <p className="mb-2 text-[12px] leading-snug text-bone">
        Fix mobile navigation overlap
      </p>
      <div className="flex items-center justify-between">
        <span className="rounded border border-line2 px-1.5 py-0.5 text-[10px] text-mute">
          Review
        </span>
        <Avatar initials="MT" />
      </div>
    </div>
  );
}

function ProjectMiniBar() {
  return (
    <div className="space-y-2.5">
      {[
        { label: "Design", value: 100 },
        { label: "Build", value: 68 },
        { label: "Launch", value: 20 },
      ].map((row) => (
        <div key={row.label}>
          <div className="mb-1 flex items-center justify-between text-[11px] text-mute">
            <span>{row.label}</span>
            <span className="text-mute2">{row.value}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-void">
            <div
              className="h-full rounded-full bg-signal"
              style={{ width: `${row.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function CycleMiniTimeline() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-[11px] text-mute">
        <span>Cycle 12</span>
        <span className="text-mute2">4 days left</span>
      </div>
      <div className="flex items-center gap-1.5">
        {days.map((d, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
            <div
              className={`h-8 w-full rounded-md ${
                i < 3 ? "bg-signal/70" : i === 3 ? "bg-signal/30 ring-1 ring-signal/60" : "bg-void"
              }`}
            />
            <span className="text-[9px] text-mute2">{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function InsightsMiniChart() {
  const bars = [40, 65, 50, 80, 60, 90, 72];
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <span className="font-display text-[22px] font-medium text-bone">72%</span>
        <span className="text-[11px] text-mint">on track</span>
      </div>
      <div className="flex h-16 items-end gap-1.5">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-void"
            style={{ height: "100%" }}
          >
            <div
              className={`w-full rounded-sm ${i === bars.length - 1 ? "bg-signal" : "bg-line2"}`}
              style={{ height: `${h}%`, marginTop: `${100 - h}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

const features = [
  {
    title: "Issues",
    description: "Turn product problems into clear, actionable work.",
    visual: <IssueMiniCard />,
  },
  {
    title: "Projects",
    description: "Keep large initiatives organized from planning to launch.",
    visual: <ProjectMiniBar />,
  },
  {
    title: "Cycles",
    description: "Focus the team on what matters right now.",
    visual: <CycleMiniTimeline />,
  },
  {
    title: "Insights",
    description: "Understand progress without drowning in dashboards.",
    visual: <InsightsMiniChart />,
  },
];

export default function FeatureSection() {
  return (
    <section id="features" className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SheetLabel sheet="Sheet 02" title="Product value" />
        <SectionHeading
          title="Everything your team needs to ship clearly."
          align="left"
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="flex flex-col justify-between rounded-2xl border border-line bg-surface/60 p-5 transition-colors duration-300 hover:border-line2"
            >
              <div className="mb-6 rounded-lg border border-line bg-surface2/40 p-4">
                {f.visual}
              </div>
              <div>
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="font-mono text-[10px] text-mute2">
                    Fig. 0{i + 1}
                  </span>
                  <h3 className="font-display text-[16px] font-medium text-bone">
                    {f.title}
                  </h3>
                </div>
                <p className="text-[13px] leading-relaxed text-mute">
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
