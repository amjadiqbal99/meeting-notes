import { MeetingList } from "@/components/meetings/meeting-list";
import { PageHeader } from "@/components/ui/page-header";
import { meetings } from "@/lib/data";

export default function MeetingsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Meetings"
        title="Recorded meeting library"
        description="Browse mocked business meetings with summaries, action items, and automation status for quick client walkthroughs."
      />
      <MeetingList meetings={meetings} />
    </div>
  );
}
