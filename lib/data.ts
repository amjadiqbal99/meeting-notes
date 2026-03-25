export type ActionItem = {
  task: string;
  owner: string;
  dueDate: string;
  status: "Open" | "In Progress" | "Done";
};

export type AutomationStep = {
  label: string;
  complete: boolean;
};

export type Meeting = {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  status: "Processed" | "Ready";
  category: string;
  platform: string;
  participants: string[];
  summary: string;
  keyPoints: string[];
  actionItems: ActionItem[];
  transcriptSnippet: string;
  automationSteps: AutomationStep[];
};

export type Stat = {
  label: string;
  value: string;
  context: string;
  change: string;
};

export const meetings: Meeting[] = [
  {
    id: "client-discovery-call",
    title: "Client Discovery Call",
    date: "Mar 24, 2026",
    time: "10:00 AM",
    duration: "42 min",
    status: "Processed",
    category: "Client",
    platform: "Google Meet",
    participants: ["Ava Patel", "Liam Carter", "Noah Brooks", "Ella Foster"],
    summary:
      "The prospect outlined a need for faster post-meeting follow-up, better visibility into commitments, and a simpler way to circulate summaries to sales and operations teams.",
    keyPoints: [
      "The client wants every recorded call summarized within 10 minutes of ending.",
      "Slack recaps should route into a shared revenue channel for visibility.",
      "Action items need ownership and due dates pushed into Monday.com automatically.",
    ],
    actionItems: [
      {
        task: "Share proposed workflow mockup",
        owner: "Ava Patel",
        dueDate: "Mar 27, 2026",
        status: "Open",
      },
      {
        task: "Confirm Monday.com board structure",
        owner: "Liam Carter",
        dueDate: "Mar 28, 2026",
        status: "In Progress",
      },
    ],
    transcriptSnippet:
      "Client: The biggest pain point is speed after the meeting. If the recap, task list, and notes are already ready when the call ends, our team can move immediately.",
    automationSteps: [
      { label: "Transcript captured", complete: true },
      { label: "AI summary ready", complete: true },
      { label: "Slack recap sent", complete: false },
      { label: "Tasks created", complete: false },
    ],
  },
  {
    id: "weekly-sales-sync",
    title: "Weekly Sales Sync",
    date: "Mar 23, 2026",
    time: "2:30 PM",
    duration: "36 min",
    status: "Processed",
    category: "Sales",
    platform: "Google Meet",
    participants: ["Maya Chen", "Jordan Lee", "Chris Wong", "Tara Reed"],
    summary:
      "The sales team reviewed pipeline movement, flagged delayed handoffs from demos to proposals, and agreed to standardize recap formatting for executive updates.",
    keyPoints: [
      "Enterprise deals are moving slower at proposal stage than expected.",
      "Leadership wants concise deal-risk notes after weekly syncs.",
      "Sales ops asked for tasks to be assigned immediately after meetings.",
    ],
    actionItems: [
      {
        task: "Standardize proposal handoff checklist",
        owner: "Jordan Lee",
        dueDate: "Mar 29, 2026",
        status: "Open",
      },
      {
        task: "Draft exec recap template",
        owner: "Maya Chen",
        dueDate: "Mar 30, 2026",
        status: "In Progress",
      },
    ],
    transcriptSnippet:
      "Jordan: If our weekly sync could publish a summary directly to Slack and push the follow-ups into Monday, we'd remove a lot of manual admin from the team.",
    automationSteps: [
      { label: "Transcript captured", complete: true },
      { label: "AI summary ready", complete: true },
      { label: "Slack recap sent", complete: true },
      { label: "Tasks created", complete: true },
    ],
  },
  {
    id: "product-review-meeting",
    title: "Product Review Meeting",
    date: "Mar 22, 2026",
    time: "11:15 AM",
    duration: "51 min",
    status: "Ready",
    category: "Product",
    platform: "Google Meet",
    participants: ["Sofia Nguyen", "Ben Kim", "Harper Adams"],
    summary:
      "The product team reviewed onboarding friction, aligned on a simplified setup flow, and captured follow-up items around analytics instrumentation and release timing.",
    keyPoints: [
      "Users are dropping before completing workspace setup.",
      "A reduced setup path should be tested before the next release cycle.",
      "Analytics events need to map more cleanly to activation milestones.",
    ],
    actionItems: [
      {
        task: "Prototype simplified onboarding path",
        owner: "Sofia Nguyen",
        dueDate: "Apr 1, 2026",
        status: "In Progress",
      },
      {
        task: "Review analytics coverage gaps",
        owner: "Ben Kim",
        dueDate: "Mar 31, 2026",
        status: "Open",
      },
    ],
    transcriptSnippet:
      "Sofia: We don't need a longer meeting summary here. We need the AI to surface exactly what changed, what is blocked, and which team owns the next step.",
    automationSteps: [
      { label: "Transcript captured", complete: true },
      { label: "AI summary ready", complete: true },
      { label: "Slack recap sent", complete: true },
      { label: "Tasks created", complete: false },
    ],
  },
  {
    id: "internal-operations-standup",
    title: "Internal Operations Standup",
    date: "Mar 21, 2026",
    time: "9:00 AM",
    duration: "19 min",
    status: "Processed",
    category: "Operations",
    platform: "Google Meet",
    participants: ["Olivia Ross", "Daniel Clark", "Grace Hall"],
    summary:
      "Operations reviewed current process bottlenecks, flagged two vendor-related delays, and agreed to maintain a more searchable archive of recurring team standup notes.",
    keyPoints: [
      "Vendor delays are impacting onboarding timelines for two accounts.",
      "Recurring standups should auto-save notes into a shared document library.",
      "A more visible recap format would help reduce duplicate follow-up questions.",
    ],
    actionItems: [
      {
        task: "Update vendor escalation tracker",
        owner: "Daniel Clark",
        dueDate: "Mar 26, 2026",
        status: "Open",
      },
      {
        task: "Define shared notes folder structure",
        owner: "Grace Hall",
        dueDate: "Mar 28, 2026",
        status: "Done",
      },
    ],
    transcriptSnippet:
      "Olivia: We keep repeating the same context in follow-up emails. If these notes were saved automatically and searchable, we'd save time every week.",
    automationSteps: [
      { label: "Transcript captured", complete: true },
      { label: "AI summary ready", complete: true },
      { label: "Slack recap sent", complete: true },
      { label: "Tasks created", complete: true },
    ],
  },
  {
    id: "customer-success-qbr-prep",
    title: "Customer Success QBR Prep",
    date: "Mar 20, 2026",
    time: "1:00 PM",
    duration: "47 min",
    status: "Ready",
    category: "Customer Success",
    platform: "Google Meet",
    participants: ["Emma Davis", "Lucas Perez", "Henry Scott", "Chloe Diaz"],
    summary:
      "The team aligned on upcoming QBR talking points, highlighted renewal risk signals, and requested automated recaps to support leadership visibility before customer reviews.",
    keyPoints: [
      "Renewal risk needs to be surfaced earlier in internal prep meetings.",
      "Leadership wants cleaner summaries before each QBR session.",
      "Task ownership from prep calls should not rely on manual note taking.",
    ],
    actionItems: [
      {
        task: "Finalize QBR storyline",
        owner: "Emma Davis",
        dueDate: "Mar 27, 2026",
        status: "In Progress",
      },
      {
        task: "List renewal blockers by account",
        owner: "Lucas Perez",
        dueDate: "Mar 26, 2026",
        status: "Open",
      },
    ],
    transcriptSnippet:
      "Chloe: A short AI recap posted right after this prep call would help leadership catch issues before the customer-facing meeting starts.",
    automationSteps: [
      { label: "Transcript captured", complete: true },
      { label: "AI summary ready", complete: true },
      { label: "Slack recap sent", complete: false },
      { label: "Tasks created", complete: false },
    ],
  },
  {
    id: "marketing-campaign-retro",
    title: "Marketing Campaign Retro",
    date: "Mar 19, 2026",
    time: "3:45 PM",
    duration: "33 min",
    status: "Processed",
    category: "Marketing",
    platform: "Google Meet",
    participants: ["Zoe Martin", "Ethan Bell", "Nina Shah"],
    summary:
      "Marketing reviewed campaign performance, identified stronger messaging themes, and agreed to turn repeated retrospective outcomes into trackable tasks for future launches.",
    keyPoints: [
      "Lifecycle messaging outperformed broader awareness messaging.",
      "The team wants recurring retro notes stored in one archive location.",
      "Experiment follow-ups should move directly into the campaign board.",
    ],
    actionItems: [
      {
        task: "Document winning messaging themes",
        owner: "Zoe Martin",
        dueDate: "Mar 28, 2026",
        status: "Done",
      },
      {
        task: "Create next-quarter experiment backlog",
        owner: "Ethan Bell",
        dueDate: "Apr 2, 2026",
        status: "Open",
      },
    ],
    transcriptSnippet:
      "Ethan: If retros automatically generated a summary plus action list, we'd spend less time cleaning notes and more time planning the next campaign.",
    automationSteps: [
      { label: "Transcript captured", complete: true },
      { label: "AI summary ready", complete: true },
      { label: "Slack recap sent", complete: true },
      { label: "Tasks created", complete: true },
    ],
  },
];

export const dashboardStats: Stat[] = [
  {
    label: "Meetings Processed",
    value: "28",
    context: "This month",
    change: "+14%",
  },
  {
    label: "Action Items Extracted",
    value: "96",
    context: "Across all meetings",
    change: "+22%",
  },
  {
    label: "Tasks Created",
    value: "74",
    context: "Pushed to Monday",
    change: "+18%",
  },
  {
    label: "Slack Recaps Sent",
    value: "24",
    context: "Delivered successfully",
    change: "+11%",
  },
];

export function getMeetingById(id: string) {
  return meetings.find((meeting) => meeting.id === id);
}
