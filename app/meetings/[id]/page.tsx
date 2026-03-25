import Link from "next/link";
import { notFound } from "next/navigation";
import { MeetingActions } from "@/components/meetings/meeting-actions";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { getMeetingById } from "@/lib/data";

type MeetingDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MeetingDetailPage({
  params,
}: MeetingDetailPageProps) {
  const { id } = await params;
  const meeting = getMeetingById(id);

  if (!meeting) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageHeader
          eyebrow="Meeting Detail"
          title={meeting.title}
          description={`${meeting.date} • ${meeting.time} • ${meeting.duration} • ${meeting.platform}`}
        />
        <Link
          href="/meetings"
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-accent hover:text-accent"
        >
          Back to meetings
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <section className="space-y-6">
          <div className="panel p-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="success">{meeting.status}</Badge>
              <Badge>{meeting.category}</Badge>
              <Badge>{meeting.participants.length} participants</Badge>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="eyebrow">Participants</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {meeting.participants.join(", ")}
                </p>
              </div>
              <div>
                <p className="eyebrow">Automation Progress</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {meeting.automationSteps.map((step) => (
                    <Badge key={step.label} tone={step.complete ? "success" : "warning"}>
                      {step.label}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="panel p-6">
            <p className="eyebrow">AI Summary</p>
            <p className="mt-3 max-w-3xl text-base leading-8 text-slate-700">
              {meeting.summary}
            </p>
          </div>

          <div className="panel p-6">
            <p className="eyebrow">Key Discussion Points</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
              {meeting.keyPoints.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel p-6">
            <p className="eyebrow">Transcript Preview</p>
            <div className="mt-4 rounded-2xl bg-slate-950 px-5 py-4 font-[family-name:var(--font-mono)] text-sm leading-7 text-slate-100">
              {meeting.transcriptSnippet}
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="panel p-6">
            <p className="eyebrow">Action Items</p>
            <div className="mt-4 space-y-4">
              {meeting.actionItems.map((item) => (
                <div
                  key={item.task}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <p className="text-sm font-semibold text-slate-900">{item.task}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-600">
                    <Badge>{item.owner}</Badge>
                    <Badge>{item.dueDate}</Badge>
                    <Badge tone={item.status === "Done" ? "success" : "warning"}>
                      {item.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <MeetingActions meetingTitle={meeting.title} />
        </aside>
      </div>
    </div>
  );
}
