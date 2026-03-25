import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Meeting } from "@/lib/data";

type RecentMeetingsTableProps = {
  meetings: Meeting[];
};

export function RecentMeetingsTable({ meetings }: RecentMeetingsTableProps) {
  return (
    <section className="panel overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
        <div>
          <p className="eyebrow">Recent Meetings</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">
            Latest processed recordings
          </h2>
        </div>
        <Link
          href="/meetings"
          className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-accent hover:text-accent"
        >
          View all
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-6 py-4 font-medium">Meeting</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">Participants</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {meetings.map((meeting) => (
              <tr key={meeting.id} className="border-t border-slate-100">
                <td className="px-6 py-4">
                  <Link href={`/meetings/${meeting.id}`} className="block">
                    <p className="font-semibold text-slate-900">{meeting.title}</p>
                    <p className="mt-1 text-slate-500">{meeting.duration}</p>
                  </Link>
                </td>
                <td className="px-6 py-4 text-slate-600">{meeting.date}</td>
                <td className="px-6 py-4 text-slate-600">
                  {meeting.participants.slice(0, 3).join(", ")}
                  {meeting.participants.length > 3 ? " +" : ""}
                </td>
                <td className="px-6 py-4">
                  <Badge tone="success">{meeting.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
