import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Meeting } from "@/lib/data";

type MeetingListProps = {
  meetings: Meeting[];
};

export function MeetingList({ meetings }: MeetingListProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {meetings.map((meeting) => (
        <Link key={meeting.id} href={`/meetings/${meeting.id}`} className="panel p-6 transition hover:-translate-y-0.5 hover:shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xl font-semibold text-slate-950">{meeting.title}</p>
              <p className="mt-2 text-sm text-slate-500">
                {meeting.date} • {meeting.time} • {meeting.duration}
              </p>
            </div>
            <Badge tone="success">{meeting.status}</Badge>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-600">{meeting.summary}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {meeting.participants.map((participant) => (
              <Badge key={participant}>{participant}</Badge>
            ))}
          </div>
        </Link>
      ))}
    </div>
  );
}
