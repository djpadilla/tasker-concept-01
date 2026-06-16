export interface Course {
  id: string;
  name: string;
}

export const courses: Course[] = [
  { id: "organizational-behavior", name: "Organizational Behavior" },
  { id: "introduction-to-management", name: "Introduction to Management" },
  { id: "leadership-studies", name: "Leadership Studies" },
];

export const defaultCourseId = courses[0].id;
