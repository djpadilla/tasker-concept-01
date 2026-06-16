import { DashboardHeader } from "./DashboardHeader";
import { OrganizerDashboard } from "./OrganizerDashboard";

export function DashboardShell() {
  return (
    <div className="dashboard-shell">
      <DashboardHeader />
      <OrganizerDashboard />
    </div>
  );
}
