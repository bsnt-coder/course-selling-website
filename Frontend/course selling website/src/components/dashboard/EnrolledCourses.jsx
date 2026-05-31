import { Link } from "react-router-dom";
import { FiPlay } from "react-icons/fi";
import ProgressBar from "./ProgressBar.jsx";

export default function EnrolledCourses({ courses }) {
  if (courses.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">
        <div className="text-4xl">📚</div>
        <h3 className="mt-3 text-base font-semibold text-gray-900">No courses yet</h3>
        <p className="mt-1 text-sm text-gray-600">Browse the catalog and enroll in your first course.</p>
        <Link
          to="/courses"
          className="mt-4 inline-block rounded-lg bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Browse Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((c) => {
        const progress = Math.floor(Math.random() * 60) + 10;
        return (
          <div
            key={c.id}
            className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white"
          >
            <img src={c.thumbnail} alt={c.title} className="aspect-video w-full object-cover" />
            <div className="flex flex-1 flex-col p-4">
              <h4 className="line-clamp-2 text-sm font-semibold text-gray-900">{c.title}</h4>
              <p className="mt-1 text-xs text-gray-500">By {c.instructor}</p>

              <div className="mt-3">
                <ProgressBar value={progress} />
              </div>

              <Link
                to={`/courses/${c.id}`}
                className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-700"
              >
                <FiPlay /> Continue Learning
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
