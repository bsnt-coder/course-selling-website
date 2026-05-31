import { useContext } from "react";
import { CoursesContext } from "../context/CoursesContext.jsx";

export function useCourses() {
  const ctx = useContext(CoursesContext);
  if (!ctx) throw new Error("useCourses must be used within CoursesProvider");
  return ctx;
}
