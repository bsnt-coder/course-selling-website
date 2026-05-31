import { FiTarget, FiUsers, FiAward } from "react-icons/fi";

const values = [
  {
    icon: <FiTarget />,
    title: "Outcomes first",
    text: "We measure success by your career, not by hours of video watched.",
  },
  {
    icon: <FiUsers />,
    title: "Real instructors",
    text: "Every course is taught by engineers shipping production code today.",
  },
  {
    icon: <FiAward />,
    title: "Hands-on projects",
    text: "Build real apps you can show off in interviews, not toy demos.",
  },
];

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">About CodeCart</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600">
          We're on a mission to make world-class programming education accessible to everyone.
          Learn from engineers at top companies, build real projects, and ship real code.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {values.map((v) => (
          <div key={v.title} className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-700">
              {v.icon}
            </div>
            <h3 className="mt-4 text-base font-semibold text-gray-900">{v.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{v.text}</p>
          </div>
        ))}
      </div>

      <section className="mt-16 grid gap-8 rounded-2xl bg-gradient-to-br from-brand-50 to-indigo-50 p-8 sm:grid-cols-3 sm:p-12">
        <Stat value="50K+" label="Students worldwide" />
        <Stat value="120+" label="Expert-led courses" />
        <Stat value="4.8★" label="Average rating" />
      </section>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold text-gray-900">{value}</div>
      <div className="mt-1 text-sm text-gray-600">{label}</div>
    </div>
  );
}
