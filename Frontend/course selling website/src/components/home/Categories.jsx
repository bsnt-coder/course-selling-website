import { Link } from "react-router-dom";
import { CATEGORIES } from "../../utils/constants.js";

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Browse by category</h2>
          <p className="mt-1 text-sm text-gray-600">Pick a path and start learning today.</p>
        </div>
        <Link to="/courses" className="hidden text-sm font-semibold text-brand-600 hover:underline md:block">
          See all →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            to={`/courses?category=${c.slug}`}
            className="group rounded-xl border border-gray-200 bg-white p-5 text-center transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
          >
            <div className="text-3xl">{c.icon}</div>
            <div className="mt-2 text-sm font-semibold text-gray-900 group-hover:text-brand-700">
              {c.label}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
