import { Link } from "react-router-dom";
import { FiArrowRight, FiPlay } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-indigo-50">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
            🚀 New Cohort • Limited Seats
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            Learn programming.
            <br />
            <span className="text-brand-600">Ship real products.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base text-gray-600 md:text-lg">
            Hands-on courses taught by engineers from top companies. Build projects, not just theory.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
            >
              Browse Courses <FiArrowRight />
            </Link>
            <button className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50">
              <FiPlay /> Watch Demo
            </button>
          </div>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-4">
            <Stat value="50K+" label="Students" />
            <Stat value="120+" label="Courses" />
            <Stat value="4.8★" label="Avg Rating" />
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-indigo-700 p-1 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&q=80"
              alt="Coding"
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 hidden rounded-xl border border-gray-200 bg-white p-4 shadow-lg md:block">
            <div className="text-xs font-medium text-gray-500">This week</div>
            <div className="mt-1 text-xl font-bold text-gray-900">12,420 enrolled</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}
