import { CoursesSection } from "./CoursesSection";

interface DashboardSidebarProps {
  selectedCourseId: string;
  onCourseChange: (courseId: string) => void;
}

export function DashboardSidebar({
  selectedCourseId,
  onCourseChange,
}: DashboardSidebarProps) {
  return (
    <aside id="dashboard-sidebar" className="dashboard-sidebar">
      <CoursesSection
        selectedCourseId={selectedCourseId}
        onCourseChange={onCourseChange}
      />
    </aside>
  );
}
