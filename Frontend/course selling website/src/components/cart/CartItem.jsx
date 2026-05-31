import { Link } from "react-router-dom";
import { FiTrash2, FiStar } from "react-icons/fi";
import { useCart } from "../../hooks/useCart.js";
import { formatPrice } from "../../utils/formatters.js";

export default function CartItem({ course }) {
  const { removeFromCart } = useCart();

  return (
    <div className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4">
      <Link to={`/courses/${course.id}`} className="shrink-0">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-24 w-32 rounded-lg object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col">
        <Link
          to={`/courses/${course.id}`}
          className="line-clamp-2 text-sm font-semibold text-gray-900 hover:text-brand-700"
        >
          {course.title}
        </Link>
        <div className="mt-1 text-xs text-gray-500">By {course.instructor}</div>
        <div className="mt-1 flex items-center gap-1 text-xs text-gray-600">
          <FiStar className="text-amber-500" />
          <span className="font-semibold text-gray-900">{course.rating}</span>
          <span>({course.reviews.toLocaleString()})</span>
        </div>

        <div className="mt-auto flex items-end justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-gray-900">{formatPrice(course.price)}</span>
            {course.originalPrice > course.price && (
              <span className="text-xs text-gray-400 line-through">{formatPrice(course.originalPrice)}</span>
            )}
          </div>
          <button
            onClick={() => removeFromCart(course.id)}
            className="flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
          >
            <FiTrash2 /> Remove
          </button>
        </div>
      </div>
    </div>
  );
}
