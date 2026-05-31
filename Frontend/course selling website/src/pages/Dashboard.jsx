import { Link } from "react-router-dom";
import { FiBookOpen, FiClock, FiAward, FiTrendingUp } from "react-icons/fi";
import EnrolledCourses from "../components/dashboard/EnrolledCourses.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useCourses } from "../hooks/useCourses.js";

export default function Dashboard() {
  const { user } = useAuth();
  const { courses } = useCourses();
  const enrolled = courses.filter((c) => user.enrolled.includes(c.id));

  const stats = [
    { label: "Courses enrolled", value: enrolled.length, icon: <FiBookOpen />, color: "bg-blue-50 text-blue-700" },
    { label: "Hours learned", value: enrolled.reduce((s, c) => s + c.durationHours, 0), icon: <FiClock />, color: "bg-green-50 text-green-700" },
    { label: "Certificates", value: 0, icon: <FiAward />, color: "bg-amber-50 text-amber-700" },
    { label: "Streak", value: "3 days", icon: <FiTrendingUp />, color: "bg-violet-50 text-violet-700" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Welcome, {user.name} 👋</h1>
      <p className="mt-1 text-sm text-gray-600">Here's a snapshot of your learning journey.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-gray-200 bg-white p-5">
            <div className={`grid h-10 w-10 place-items-center rounded-lg ${s.color}`}>
              {s.icon}
            </div>
            <div className="mt-3 text-2xl font-bold text-gray-900">{s.value}</div>
            <div className="text-xs text-gray-500">{s.label}</div>
          </div>
        ))}
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-xl font-bold text-gray-900">Continue learning</h2>
          <Link to="/my-learning" className="text-sm font-semibold text-brand-600 hover:underline">
            View all →
          </Link>
        </div>
        <EnrolledCourses courses={enrolled.slice(0, 3)} />
      </section>
    </div>
  );
}
