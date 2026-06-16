import { useState } from "react";

import { defaultCourseId } from "@/data/courses";

import { DashboardMainContent } from "./DashboardMainContent";
import { DashboardSidebar } from "./DashboardSidebar";
import { PageTitle } from "./PageTitle";

export function OrganizerDashboard() {
  const [selectedCourseId, setSelectedCourseId] = useState(defaultCourseId);

  return (
    <main id="dashboard-main" className="organizer-dashboard">
      <PageTitle id="dashboard-page-title">Organizer View</PageTitle>
      <div className="organizer-body">
        <DashboardSidebar
          selectedCourseId={selectedCourseId}
          onCourseChange={setSelectedCourseId}
        />
        <DashboardMainContent />
      </div>
    </main>
  );
}
