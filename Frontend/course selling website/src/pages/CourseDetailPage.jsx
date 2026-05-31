import { useParams, Link } from "react-router-dom";
import CourseDetail from "../components/courses/CourseDetail.jsx";
import { useCourses } from "../hooks/useCourses.js";

export default function CourseDetailPage() {
  const { id } = useParams();
  const { getCourseById } = useCourses();
  const course = getCourseById(id);

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Course not found</h1>
        <p className="mt-2 text-sm text-gray-600">We couldn't find a course with that ID.</p>
        <Link
          to="/courses"
          className="mt-6 inline-block rounded-lg bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Browse all courses
        </Link>
      </div>
    );
  }

  return <CourseDetail course={course} />;
}
