"use client";

import { useEffect, useState } from "react";

type ActionKey = "slack" | "monday" | "docs";

const actionLabels: Record<ActionKey, string> = {
  slack: "Send to Slack",
  monday: "Create in Monday",
  docs: "Save to Google Docs",
};

type MeetingActionsProps = {
  meetingTitle: string;
};

export function MeetingActions({ meetingTitle }: MeetingActionsProps) {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!message) {
      return;
    }

    const timeout = window.setTimeout(() => setMessage(null), 2800);
    return () => window.clearTimeout(timeout);
  }, [message]);

  const handleAction = (action: ActionKey) => {
    const outcomes: Record<ActionKey, string> = {
      slack: `Recap for "${meetingTitle}" sent to Slack.`,
      monday: `Action items from "${meetingTitle}" added to Monday.com.`,
      docs: `Meeting notes for "${meetingTitle}" archived to Google Docs.`,
    };

    setMessage(outcomes[action]);
  };

  return (
    <div className="panel p-6">
      <p className="eyebrow">Demo Actions</p>
      <h2 className="mt-2 text-xl font-semibold text-slate-950">
        Simulate follow-up automations
      </h2>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        These buttons use local state only. They are designed to feel interactive during a
        client walkthrough without requiring any live integrations.
      </p>

      <div className="mt-6 space-y-3">
        {(Object.keys(actionLabels) as ActionKey[]).map((action) => (
          <button
            key={action}
            type="button"
            onClick={() => handleAction(action)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-800 transition hover:border-accent hover:bg-blue-50"
          >
            {actionLabels[action]}
          </button>
        ))}
      </div>

      <div className="mt-4 min-h-14 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
        {message ?? "Choose an action to display a simulated success state."}
      </div>
    </div>
  );
}
