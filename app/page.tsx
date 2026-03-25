import { PageHeader } from "@/components/ui/page-header";
import { RecentMeetingsTable } from "@/components/dashboard/recent-meetings-table";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { WorkflowStatusPanel } from "@/components/dashboard/workflow-status-panel";
import { dashboardStats, meetings } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Dashboard"
        title="AI meeting automation overview"
        description="A clean client demo showing how recorded meetings can flow into summaries, Slack recaps, Monday tasks, and archived notes."
      />

      <StatsGrid stats={dashboardStats} />

      <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <RecentMeetingsTable meetings={meetings.slice(0, 5)} />
        <WorkflowStatusPanel />
      </div>
    </div>
  );
}
