import { Link } from "react-router-dom";
import CourseCard from "../courses/CourseCard.jsx";
import { useCourses } from "../../hooks/useCourses.js";

export default function FeaturedCourses() {
  const { getFeaturedCourses } = useCourses();
  const featured = getFeaturedCourses(6);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Featured courses</h2>
            <p className="mt-1 text-sm text-gray-600">Hand-picked top-rated programs.</p>
          </div>
          <Link to="/courses" className="hidden text-sm font-semibold text-brand-600 hover:underline md:block">
            View all courses →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
