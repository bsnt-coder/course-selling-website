import { createContext, useState, useEffect, useCallback, useMemo } from "react";
import toast from "react-hot-toast";
import { courses as seedCourses } from "../data/courses.js";

export const CoursesContext = createContext(null);

const STORAGE_KEY = "codecart_user_courses";

export function CoursesProvider({ children }) {
  const [userCourses, setUserCourses] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userCourses));
  }, [userCourses]);

  const allCourses = useMemo(
    () => [...userCourses, ...seedCourses],
    [userCourses]
  );

  const addCourse = useCallback((course) => {
    const id = course.id || `user-${Date.now()}`;
    const newCourse = {
      id,
      rating: 0,
      reviews: 0,
      students: 0,
      lessons: course.curriculum?.reduce((s, sec) => s + sec.lessons.length, 0) || 0,
      ...course,
    };
    setUserCourses((prev) => [newCourse, ...prev]);
    toast.success("Course published! 🎉");
    return newCourse;
  }, []);

  const updateCourse = useCallback((id, patch) => {
    setUserCourses((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
    toast.success("Course updated");
  }, []);

  const deleteCourse = useCallback((id) => {
    setUserCourses((prev) => prev.filter((c) => c.id !== id));
    toast.success("Course deleted");
  }, []);

  const getCourseById = useCallback(
    (id) => allCourses.find((c) => c.id === id),
    [allCourses]
  );

  const getCoursesByInstructor = useCallback(
    (instructorId) => userCourses.filter((c) => c.instructorId === instructorId),
    [userCourses]
  );

  const getFeaturedCourses = useCallback(
    (limit = 6) => [...allCourses].sort((a, b) => b.rating - a.rating).slice(0, limit),
    [allCourses]
  );

  const value = useMemo(
    () => ({
      courses: allCourses,
      userCourses,
      addCourse,
      updateCourse,
      deleteCourse,
      getCourseById,
      getCoursesByInstructor,
      getFeaturedCourses,
    }),
    [
      allCourses,
      userCourses,
      addCourse,
      updateCourse,
      deleteCourse,
      getCourseById,
      getCoursesByInstructor,
      getFeaturedCourses,
    ]
  );

  return <CoursesContext.Provider value={value}>{children}</CoursesContext.Provider>;
}
