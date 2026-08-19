import { useMemo, useState } from "react";
import {
  activity,
  issues as initialIssues,
  priorityColor,
  sidebarSections,
  statusDot,
  statusOrder,
} from "../data/mock";
import type { Issue } from "../data/mock";
import { Avatar } from "./ui";

type Tab = "Overview" | "Issues" | "Projects" | "Cycles";
const tabs: Tab[] = ["Overview", "Issues", "Projects", "Cycles"];

const projects = [
  { name: "Website Redesign", progress: 72, issues: 18 },
  { name: "Billing v2", progress: 41, issues: 9 },
  { name: "Mobile Onboarding", progress: 90, issues: 6 },
];

export default function ProductPreview() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [issues, setIssues] = useState<Issue[]>(initialIssues);
  const [selectedId, setSelectedId] = useState<string>(initialIssues[0].id);
  const [justMoved, setJustMoved] = useState<string | null>(null);

  const selected = useMemo(
    () => issues.find((i) => i.id === selectedId) ?? issues[0],
    [issues, selectedId]
  );

  const progress = 72;

  function advanceStatus(id: string) {
    setIssues((prev) =>
      prev.map((issue) => {
        if (issue.id !== id) return issue;
        const idx = statusOrder.indexOf(issue.status);
        const next = statusOrder[Math.min(idx + 1, statusOrder.length - 1)];
        return { ...issue, status: next, updated: "just now" };
      })
    );
    setJustMoved(id);
    window.setTimeout(() => setJustMoved(null), 700);
  }

  return (
    <div
      id="product"
      className="corner-brackets overflow-hidden rounded-2xl border border-line bg-surface/80 shadow-2xl shadow-black/40 backdrop-blur"
    >
      {/* drawing-sheet header, in place of generic browser chrome */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-mute2">
        <span className="text-signal">Dwg</span>
        <span>Web-104</span>
        <span className="h-3 w-px bg-line2" />
        <span>Scale 1:1</span>
        <span className="ml-auto hidden sm:inline">workspace.linear.app</span>
      </div>

      <div className="flex min-h-[480px] flex-col md:flex-row">
        {/* sidebar */}
        <aside className="hidden w-[180px] shrink-0 border-r border-line bg-surface/60 p-4 md:block">
          <p className="mb-3 px-2 text-[11px] font-medium uppercase tracking-wide text-mute2">
            Workspace
          </p>
          <ul className="space-y-0.5">
            {sidebarSections.map((s) => (
              <li key={s.label}>
                <button
                  type="button"
                  className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-[13px] transition-colors ${
                    s.label === "Issues"
                      ? "bg-surface2 text-bone"
                      : "text-mute hover:bg-surface2/60 hover:text-bone"
                  }`}
                >
                  <span>{s.label}</span>
                  <span className="text-[11px] text-mute2">{s.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* main */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="border-b border-line px-4 py-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-mute2">
                  Project
                </p>
                <h3 className="font-display text-[18px] font-medium text-bone">
                  Website Redesign
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-24 overflow-hidden rounded-full bg-surface2">
                  <div
                    className="h-full rounded-full bg-signal transition-all duration-700"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-[12px] tabular-nums text-mute">{progress}%</span>
              </div>
            </div>

            {/* tabs */}
            <div
              role="tablist"
              aria-label="Product view"
              className="mt-4 flex gap-1 overflow-x-auto"
            >
              {tabs.map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    tab === t
                      ? "bg-surface2 text-bone"
                      : "text-mute hover:text-bone"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* content */}
          <div className="min-h-0 flex-1 overflow-x-auto p-4 sm:p-6">
            {tab === "Overview" && (
              <div className="flex gap-4">
                {statusOrder.map((status) => (
                  <div key={status} className="w-[220px] shrink-0">
                    <div className="mb-2 flex items-center gap-2 px-1">
                      <span className={`h-1.5 w-1.5 rounded-full ${statusDot[status]}`} />
                      <p className="text-[12px] font-medium text-mute">{status}</p>
                      <span className="text-[11px] text-mute2">
                        {issues.filter((i) => i.status === status).length}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {issues
                        .filter((i) => i.status === status)
                        .map((issue) => (
                          <button
                            key={issue.id}
                            type="button"
                            onClick={() => setSelectedId(issue.id)}
                            className={`w-full rounded-lg border bg-surface p-3 text-left transition-all duration-300 hover:border-line2 ${
                              selectedId === issue.id
                                ? "border-signal/60 ring-1 ring-signal/30"
                                : "border-line"
                            } ${justMoved === issue.id ? "animate-fadeUp" : ""}`}
                          >
                            <p className="mb-2 text-[11px] text-mute2">{issue.id}</p>
                            <p className="mb-3 text-[13px] leading-snug text-bone">
                              {issue.title}
                            </p>
                            <div className="flex items-center justify-between">
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${priorityColor[issue.priority]}`}
                                aria-label={`Priority: ${issue.priority}`}
                              />
                              <Avatar initials={issue.assignee} />
                            </div>
                          </button>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "Issues" && (
              <div className="min-w-[520px] overflow-hidden rounded-lg border border-line">
                {issues.map((issue, idx) => (
                  <div
                    key={issue.id}
                    className={`flex items-center gap-3 px-4 py-3 text-[13px] ${
                      idx !== issues.length - 1 ? "border-b border-line" : ""
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusDot[issue.status]}`} />
                    <span className="w-16 shrink-0 text-mute2">{issue.id}</span>
                    <span className="flex-1 truncate text-bone">{issue.title}</span>
                    <span
                      className={`hidden h-1.5 w-1.5 rounded-full sm:block ${priorityColor[issue.priority]}`}
                    />
                    <span className="hidden w-20 shrink-0 text-mute2 sm:block">{issue.updated}</span>
                    <Avatar initials={issue.assignee} />
                  </div>
                ))}
              </div>
            )}

            {tab === "Projects" && (
              <div className="min-w-[420px] space-y-3">
                {projects.map((p) => (
                  <div key={p.name} className="rounded-lg border border-line p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[13px] font-medium text-bone">{p.name}</span>
                      <span className="text-[12px] text-mute2">{p.issues} issues</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface2">
                      <div
                        className="h-full rounded-full bg-signal"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "Cycles" && (
              <div className="min-w-[420px]">
                <div className="mb-4 rounded-lg border border-line p-4">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-[13px] font-medium text-bone">Cycle 12</span>
                    <span className="text-[12px] text-mute2">4 days left</span>
                  </div>
                  <p className="mb-3 text-[12px] text-mute">6 of 9 issues completed</p>
                  <div className="h-1.5 overflow-hidden rounded-full bg-surface2">
                    <div className="h-full w-2/3 rounded-full bg-mint" />
                  </div>
                </div>
                <ul className="space-y-2">
                  {activity.map((a, i) => (
                    <li key={i} className="flex items-start gap-2 text-[12px] text-mute">
                      <Avatar initials={a.actor} />
                      <span className="pt-0.5">
                        <span className="text-bone">{a.actor}</span> {a.action}
                        <span className="text-mute2"> · {a.time}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* details rail */}
        <aside className="hidden w-[220px] shrink-0 border-l border-line p-4 lg:block">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-wide text-mute2">
            {selected.id}
          </p>
          <p className="mb-4 text-[13px] leading-snug text-bone">{selected.title}</p>

          <dl className="space-y-3 text-[12px]">
            <div className="flex items-center justify-between">
              <dt className="text-mute2">Status</dt>
              <dd className="flex items-center gap-1.5 text-bone">
                <span className={`h-1.5 w-1.5 rounded-full ${statusDot[selected.status]}`} />
                {selected.status}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-mute2">Priority</dt>
              <dd className="flex items-center gap-1.5 text-bone">
                <span className={`h-1.5 w-1.5 rounded-full ${priorityColor[selected.priority]}`} />
                {selected.priority}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-mute2">Assignee</dt>
              <dd className="flex items-center gap-1.5 text-bone">
                <Avatar initials={selected.assignee} />
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-mute2">Cycle</dt>
              <dd className="text-bone">{selected.cycle}</dd>
            </div>
          </dl>

          <button
            type="button"
            disabled={selected.status === "Done"}
            onClick={() => advanceStatus(selected.id)}
            className="mt-5 w-full rounded-md border border-line2 bg-surface2 py-2 text-[12px] font-medium text-bone transition-colors hover:border-signal/50 hover:bg-surface2/70 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {selected.status === "Done" ? "Completed" : "Move to next status →"}
          </button>
        </aside>
      </div>
    </div>
  );
}
