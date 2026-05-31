import EnrolledCourses from "../components/dashboard/EnrolledCourses.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useCourses } from "../hooks/useCourses.js";

export default function MyLearning() {
  const { user } = useAuth();
  const { courses } = useCourses();
  const enrolled = courses.filter((c) => user.enrolled.includes(c.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">My Learning</h1>
      <p className="mt-1 text-sm text-gray-600">
        {enrolled.length} course{enrolled.length !== 1 ? "s" : ""} in your library
      </p>

      <div className="mt-6">
        <EnrolledCourses courses={enrolled} />
      </div>
    </div>
  );
}
