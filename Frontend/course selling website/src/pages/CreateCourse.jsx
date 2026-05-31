import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import CourseForm from "../components/instructor/CourseForm.jsx";

export default function CreateCourse() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link
        to="/instructor"
        className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-brand-600"
      >
        <FiArrowLeft /> Back to dashboard
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-gray-900 md:text-3xl">Create a new course</h1>
      <p className="mt-1 text-sm text-gray-600">
        Fill out the details below. You can preview before publishing.
      </p>

      <div className="mt-8">
        <CourseForm />
      </div>
    </div>
  );
}