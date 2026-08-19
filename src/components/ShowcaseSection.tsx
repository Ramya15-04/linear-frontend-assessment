import { activity, issues, milestones, statusDot, teamMembers } from "../data/mock";
import { Avatar, SectionHeading, SheetLabel } from "./ui";

export default function ShowcaseSection() {
  const activeIssues = issues.filter((i) => i.status !== "Done");

  return (
    <section className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SheetLabel sheet="Sheet 04" title="Workspace overview" />
        <SectionHeading
          title="One workspace, the whole picture."
          description="Progress, people, and activity — visible at a glance, without leaving the page you're already on."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* progress + milestones */}
          <div className="rounded-2xl border border-line bg-surface/60 p-6 lg:col-span-1">
            <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-mute2">
              Website Redesign
            </p>
            <div className="mb-5 flex items-end gap-2">
              <span className="font-display text-[36px] font-medium leading-none text-bone">
                72%
              </span>
              <span className="pb-1 text-[12px] text-mint">on track</span>
            </div>
            <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-surface2">
              <div className="h-full w-[72%] rounded-full bg-signal" />
            </div>

            <p className="mb-3 text-[11px] font-medium uppercase tracking-wide text-mute2">
              Milestones
            </p>
            <ul className="space-y-2.5">
              {milestones.map((m) => (
                <li key={m.label} className="flex items-center gap-2.5 text-[13px]">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      m.done
                        ? "border-mint bg-mint/15 text-mint"
                        : "border-line2 text-transparent"
                    }`}
                  >
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                      <path d="M1 4.5L3.3 7L8 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className={m.done ? "text-bone" : "text-mute"}>{m.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* active issues */}
          <div className="rounded-2xl border border-line bg-surface/60 p-6 lg:col-span-1">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-wide text-mute2">
              Active issues
            </p>
            <ul className="space-y-3">
              {activeIssues.map((issue) => (
                <li key={issue.id} className="flex items-center gap-2.5 text-[13px]">
                  <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusDot[issue.status]}`} />
                  <span className="flex-1 truncate text-bone">{issue.title}</span>
                  <Avatar initials={issue.assignee} />
                </li>
              ))}
            </ul>
          </div>

          {/* team + activity */}
          <div className="rounded-2xl border border-line bg-surface/60 p-6 lg:col-span-1">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-wide text-mute2">
              Team
            </p>
            <div className="mb-6 flex -space-x-2">
              {teamMembers.map((m) => (
                <div
                  key={m.initials}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface bg-surface2 text-[11px] font-medium text-mute"
                  title={m.name}
                >
                  {m.initials}
                </div>
              ))}
            </div>

            <p className="mb-3 text-[11px] font-medium uppercase tracking-wide text-mute2">
              Recent activity
            </p>
            <ul className="space-y-3">
              {activity.slice(0, 3).map((a, i) => (
                <li key={i} className="flex gap-2.5 text-[12.5px] leading-snug text-mute">
                  <Avatar initials={a.actor} />
                  <span>
                    <span className="text-bone">{a.actor}</span> {a.action}
                    <span className="block text-[11px] text-mute2">{a.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
