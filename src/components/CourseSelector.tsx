import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { courses } from "@/data/courses";

interface CourseSelectorProps {
  value: string;
  onValueChange: (value: string) => void;
}

export function CourseSelector({ value, onValueChange }: CourseSelectorProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger id="dashboard-course-selector" className="course-selector-trigger">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {courses.map((course) => (
          <SelectItem key={course.id} value={course.id}>
            {course.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
