import { useNavigate } from "react-router-dom";
import { FiCheck, FiStar, FiUsers, FiClock, FiBookOpen, FiShoppingCart } from "react-icons/fi";
import VideoPlayer from "./VideoPlayer.jsx";
import CurriculumList from "./CurriculumList.jsx";
import { useCart } from "../../hooks/useCart.js";
import { formatPrice, discountPercent } from "../../utils/formatters.js";

export default function CourseDetail({ course }) {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const discount = discountPercent(course.price, course.originalPrice);
  const inCart = isInCart(course.id);

  const handleBuyNow = () => {
    if (!inCart) addToCart(course);
    navigate("/checkout");
  };

  return (
    <div>
      <div className="bg-gray-900 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-[1fr_360px]">
          <div>
            <div className="flex flex-wrap gap-2">
              {course.tags.map((t) => (
                <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
                  {t}
                </span>
              ))}
            </div>
            <h1 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">{course.title}</h1>
            <p className="mt-3 text-gray-300">{course.shortDescription}</p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <span className="flex items-center gap-1">
                <FiStar className="text-amber-400" />
                <span className="font-semibold">{course.rating}</span>
                <span className="text-gray-300">({course.reviews.toLocaleString()} reviews)</span>
              </span>
              <span className="flex items-center gap-1 text-gray-300">
                <FiUsers /> {course.students.toLocaleString()} students
              </span>
              <span className="flex items-center gap-1 text-gray-300">
                <FiClock /> {course.durationHours}h total
              </span>
              <span className="flex items-center gap-1 text-gray-300">
                <FiBookOpen /> {course.lessons} lessons
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3 text-sm text-gray-300">
              Created by <span className="font-medium text-white">{course.instructor}</span> · {course.instructorTitle}
            </div>
          </div>

          <aside className="md:row-span-2 md:-mt-4">
            <div className="overflow-hidden rounded-xl bg-white text-gray-900 shadow-xl">
              <VideoPlayer thumbnail={course.thumbnail} title={course.title} />
              <div className="p-5">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">{formatPrice(course.price)}</span>
                  {course.originalPrice > course.price && (
                    <>
                      <span className="text-base text-gray-400 line-through">
                        {formatPrice(course.originalPrice)}
                      </span>
                      <span className="text-sm font-semibold text-green-600">{discount}% off</span>
                    </>
                  )}
                </div>
                <p className="mt-1 text-xs text-red-600">⏰ Sale ends soon</p>

                <button
                  onClick={() => addToCart(course)}
                  disabled={inCart}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
                >
                  <FiShoppingCart /> {inCart ? "In Cart" : "Add to Cart"}
                </button>
                <button
                  onClick={handleBuyNow}
                  className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50"
                >
                  Buy Now
                </button>

                <ul className="mt-5 space-y-2 text-xs text-gray-600">
                  <li>✅ Lifetime access</li>
                  <li>✅ Certificate of completion</li>
                  <li>✅ 30-day money-back guarantee</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 md:grid md:grid-cols-[1fr_360px] md:gap-8">
        <div>
          <section>
            <h2 className="text-xl font-bold text-gray-900">What you'll learn</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {course.whatYouLearn.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-gray-700">
                  <FiCheck className="mt-1 shrink-0 text-green-600" />
                  {point}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-bold text-gray-900">Course content</h2>
            <p className="mt-1 text-sm text-gray-600">
              {course.curriculum.length} sections · {course.lessons} lessons · {course.durationHours}h
            </p>
            <div className="mt-4">
              <CurriculumList curriculum={course.curriculum} />
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-bold text-gray-900">About the instructor</h2>
            <div className="mt-4 flex gap-4 rounded-xl border border-gray-200 bg-white p-5">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-100 text-lg font-bold text-brand-700">
                {course.instructor.charAt(0)}
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">{course.instructor}</div>
                <div className="text-xs text-gray-500">{course.instructorTitle}</div>
                <p className="mt-2 text-sm text-gray-700">{course.description}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
