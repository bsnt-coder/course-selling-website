import { Link } from "react-router-dom";
import { FiPlus, FiBookOpen, FiUsers, FiDollarSign, FiTrash2, FiEdit2 } from "react-icons/fi";
import { useAuth } from "../hooks/useAuth.js";
import { useCourses } from "../hooks/useCourses.js";
import { formatPrice } from "../utils/formatters.js";

export default function Instructor() {
  const { user } = useAuth();
  const { getCoursesByInstructor, deleteCourse } = useCourses();
  const myCourses = getCoursesByInstructor(user.id);

  const totalStudents = myCourses.reduce((s, c) => s + (c.students || 0), 0);
  const totalRevenue = myCourses.reduce((s, c) => s + (c.price || 0) * (c.students || 0), 0);

  const stats = [
    { label: "Published courses", value: myCourses.length, icon: <FiBookOpen />, color: "bg-blue-50 text-blue-700" },
    { label: "Total students", value: totalStudents, icon: <FiUsers />, color: "bg-green-50 text-green-700" },
    { label: "Revenue (estimated)", value: formatPrice(totalRevenue), icon: <FiDollarSign />, color: "bg-amber-50 text-amber-700" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Instructor Dashboard</h1>
          <p className="mt-1 text-sm text-gray-600">Hi {user.name}, manage your courses below.</p>
        </div>
        <Link
          to="/instructor/courses/new"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          <FiPlus /> New Course
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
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
        <h2 className="text-xl font-bold text-gray-900">Your courses</h2>

        {myCourses.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">
            <div className="text-4xl">🎓</div>
            <h3 className="mt-3 text-base font-semibold text-gray-900">No courses yet</h3>
            <p className="mt-1 text-sm text-gray-600">Create your first course to start teaching.</p>
            <Link
              to="/instructor/courses/new"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              <FiPlus /> Create your first course
            </Link>
          </div>
        ) : (
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-3">Course</th>
                  <th className="px-5 py-3">Price</th>
                  <th className="px-5 py-3">Students</th>
                  <th className="px-5 py-3">Rating</th>
                  <th className="px-5 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {myCourses.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3">
                      <Link
                        to={`/courses/${c.id}`}
                        className="flex items-center gap-3 font-medium text-gray-900 hover:text-brand-700"
                      >
                        <img
                          src={c.thumbnail}
                          alt={c.title}
                          className="h-10 w-16 rounded object-cover"
                        />
                        <span className="line-clamp-1">{c.title}</span>
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-gray-700">{formatPrice(c.price)}</td>
                    <td className="px-5 py-3 text-gray-700">{(c.students || 0).toLocaleString()}</td>
                    <td className="px-5 py-3 text-gray-700">⭐ {c.rating || "—"}</td>
                    <td className="px-5 py-3 text-right">
                      <button
                        onClick={() => {
                          if (confirm(`Delete "${c.title}"?`)) deleteCourse(c.id);
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}