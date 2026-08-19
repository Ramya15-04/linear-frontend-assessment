// Static mock data powering the frontend-only product visualizations.
// Nothing here is fetched or persisted — it exists purely to demonstrate UI.

export type IssueStatus = "Backlog" | "In Progress" | "Review" | "Done";
export type Priority = "No priority" | "Low" | "Medium" | "High" | "Urgent";

export interface Issue {
  id: string;
  title: string;
  status: IssueStatus;
  priority: Priority;
  assignee: string;
  cycle: string;
  updated: string;
}

export const issues: Issue[] = [
  {
    id: "WEB-104",
    title: "Redesign onboarding flow",
    status: "In Progress",
    priority: "High",
    assignee: "AK",
    cycle: "Cycle 12",
    updated: "2h ago",
  },
  {
    id: "WEB-118",
    title: "Improve global search relevance",
    status: "In Progress",
    priority: "Medium",
    assignee: "RS",
    cycle: "Cycle 12",
    updated: "5h ago",
  },
  {
    id: "WEB-122",
    title: "Fix mobile navigation overlap",
    status: "Review",
    priority: "Urgent",
    assignee: "MT",
    cycle: "Cycle 12",
    updated: "1h ago",
  },
  {
    id: "WEB-129",
    title: "Finalize analytics dashboard",
    status: "Backlog",
    priority: "Medium",
    assignee: "AK",
    cycle: "Cycle 13",
    updated: "1d ago",
  },
  {
    id: "WEB-131",
    title: "Prepare launch checklist",
    status: "Backlog",
    priority: "Low",
    assignee: "JL",
    cycle: "Cycle 13",
    updated: "1d ago",
  },
  {
    id: "WEB-098",
    title: "Ship dark mode contrast fixes",
    status: "Done",
    priority: "Medium",
    assignee: "RS",
    cycle: "Cycle 11",
    updated: "3d ago",
  },
];

export const sidebarSections = [
  { label: "Inbox", count: 3 },
  { label: "Issues", count: 12 },
  { label: "Projects", count: 4 },
  { label: "Views", count: 2 },
  { label: "Cycles", count: 1 },
];

export const priorityColor: Record<Priority, string> = {
  "No priority": "bg-mute2",
  Low: "bg-mute",
  Medium: "bg-signal",
  High: "bg-coral",
  Urgent: "bg-coral",
};

export const statusOrder: IssueStatus[] = [
  "Backlog",
  "In Progress",
  "Review",
  "Done",
];

export const statusDot: Record<IssueStatus, string> = {
  Backlog: "bg-mute2",
  "In Progress": "bg-cyan",
  Review: "bg-signal",
  Done: "bg-mint",
};

export const teamMembers = [
  { initials: "AK", name: "Ama K." },
  { initials: "RS", name: "Rian S." },
  { initials: "MT", name: "Mei T." },
  { initials: "JL", name: "Jonas L." },
];

export const activity = [
  { actor: "AK", action: "moved Redesign onboarding flow to In Progress", time: "2h ago" },
  { actor: "MT", action: "requested review on Fix mobile navigation overlap", time: "1h ago" },
  { actor: "RS", action: "opened Improve global search relevance", time: "5h ago" },
  { actor: "JL", action: "completed Ship dark mode contrast fixes", time: "3d ago" },
];

export const milestones = [
  { label: "Design freeze", done: true },
  { label: "Beta rollout", done: true },
  { label: "Accessibility pass", done: false },
  { label: "Public launch", done: false },
];
