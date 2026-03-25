import { AutomationFlow } from "@/components/automation/automation-flow";
import { PageHeader } from "@/components/ui/page-header";

export default function AutomationPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Automation"
        title="Workflow preview"
        description="A simple visual explanation of how the demo captures meetings, generates AI summaries, and distributes follow-up outputs across the stack."
      />
      <AutomationFlow />
    </div>
  );
}
