export interface User {
  id: string;
  name: string;
  role: string;
}

export const currentUser: User = {
  id: "jeanne-myers",
  name: "Jeanne Myers",
  role: "Instructor",
};
