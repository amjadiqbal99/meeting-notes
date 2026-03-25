const flow = [
  {
    title: "Google Calendar / Meet",
    description: "Meetings are scheduled and attended through the standard calendar stack.",
  },
  {
    title: "Fireflies Recorder",
    description: "A recorder joins automatically and captures the conversation transcript.",
  },
  {
    title: "AI Summary",
    description: "The transcript is condensed into summaries, key themes, and action items.",
  },
  {
    title: "Slack Recap",
    description: "A concise recap is posted to the team channel after the meeting ends.",
  },
  {
    title: "Monday Tasks",
    description: "Action items become trackable tasks with owners and target dates.",
  },
  {
    title: "Google Docs Archive",
    description: "The meeting record is stored for searchable notes and future reference.",
  },
];

export function AutomationFlow() {
  return (
    <div className="space-y-6">
      <section className="panel p-6">
        <p className="eyebrow">Visual Workflow</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-950">
          From meeting capture to automated follow-up
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
          The cards below are arranged as a presentation-friendly sequence so a client can
          understand the value chain in seconds.
        </p>

        <div className="mt-8 grid gap-4 xl:grid-cols-6">
          {flow.map((step, index) => (
            <div key={step.title} className="relative">
              <div className="panel h-full min-h-52 border-slate-200 p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-950">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
              </div>
              {index < flow.length - 1 ? (
                <div className="pointer-events-none absolute -right-2 top-1/2 hidden h-px w-4 -translate-y-1/2 bg-slate-300 xl:block" />
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="panel p-6">
          <p className="eyebrow">Demo Narrative</p>
          <div className="mt-4 space-y-4 text-sm leading-7 text-slate-700">
            <p>
              1. A meeting occurs on Google Meet and is automatically recorded by the
              Fireflies-style bot.
            </p>
            <p>
              2. Once the transcript is ready, the AI layer extracts a concise summary,
              key discussion points, and owner-specific tasks.
            </p>
            <p>
              3. Follow-up destinations are triggered in parallel for team communication,
              task tracking, and archive retention.
            </p>
          </div>
        </div>

        <div className="panel p-6">
          <p className="eyebrow">Automation Outputs</p>
          <div className="mt-4 space-y-3">
            {["Summary generated", "Slack recap drafted", "Monday tasks mapped", "Docs archive saved"].map(
              (item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700"
                >
                  {item}
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
