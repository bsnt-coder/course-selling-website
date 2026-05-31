import { Link } from "react-router-dom";
import { FiStar, FiUsers, FiClock } from "react-icons/fi";
import { formatPrice, discountPercent } from "../../utils/formatters.js";

export default function CourseCard({ course }) {
  const discount = discountPercent(course.price, course.originalPrice);

  return (
    <Link
      to={`/courses/${course.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
    >
      <div className="relative aspect-video overflow-hidden bg-gray-100">
        <img
          src={course.thumbnail}
          alt={course.title}
          loading="lazy"
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
        {discount > 0 && (
          <span className="absolute left-2 top-2 rounded-md bg-green-600 px-2 py-1 text-xs font-semibold text-white">
            {discount}% OFF
          </span>
        )}
        <span className="absolute right-2 top-2 rounded-md bg-black/60 px-2 py-1 text-xs font-medium text-white">
          {course.level}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-sm font-semibold text-gray-900 group-hover:text-brand-700">
          {course.title}
        </h3>
        <p className="mt-1 text-xs text-gray-500">{course.instructor}</p>

        <div className="mt-3 flex items-center gap-3 text-xs text-gray-600">
          <span className="flex items-center gap-1">
            <FiStar className="text-amber-500" />
            <span className="font-semibold text-gray-900">{course.rating}</span>
            <span className="text-gray-500">({course.reviews.toLocaleString()})</span>
          </span>
          <span className="flex items-center gap-1">
            <FiUsers /> {course.students.toLocaleString()}
          </span>
          <span className="flex items-center gap-1">
            <FiClock /> {course.durationHours}h
          </span>
        </div>

        <div className="mt-auto flex items-center gap-2 pt-4">
          <span className="text-base font-bold text-gray-900">
            {formatPrice(course.price)}
          </span>
          {course.originalPrice > course.price && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(course.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
