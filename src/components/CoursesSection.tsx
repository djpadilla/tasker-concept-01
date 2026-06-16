import { CourseSelector } from "./CourseSelector";

interface CoursesSectionProps {
  selectedCourseId: string;
  onCourseChange: (courseId: string) => void;
}

export function CoursesSection({
  selectedCourseId,
  onCourseChange,
}: CoursesSectionProps) {
  return (
    <section id="dashboard-courses-section" className="courses-section">
      <h2 id="dashboard-courses-label" className="section-label">
        Courses
      </h2>
      <CourseSelector value={selectedCourseId} onValueChange={onCourseChange} />
    </section>
  );
}
