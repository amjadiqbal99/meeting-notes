const workflowStates = [
  { label: "Calendar capture", value: "Connected", tone: "bg-mint text-emerald-800" },
  { label: "Recorder sync", value: "Live", tone: "bg-mint text-emerald-800" },
  { label: "AI summary engine", value: "Queued", tone: "bg-amber text-amber-900" },
  { label: "Slack delivery", value: "Healthy", tone: "bg-mint text-emerald-800" },
  { label: "Monday task push", value: "Healthy", tone: "bg-mint text-emerald-800" },
  { label: "Docs archive", value: "Healthy", tone: "bg-mint text-emerald-800" },
];

export function WorkflowStatusPanel() {
  return (
    <section className="panel p-6">
      <p className="eyebrow">Workflow Status</p>
      <h2 className="mt-2 text-xl font-semibold text-slate-950">
        Current automation health
      </h2>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        This panel keeps the story simple for a client demo: the meeting pipeline is active,
        summaries are generated, and follow-up systems receive structured outputs.
      </p>

      <div className="mt-6 space-y-3">
        {workflowStates.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
          >
            <span className="text-sm font-medium text-slate-700">{item.label}</span>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.tone}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
