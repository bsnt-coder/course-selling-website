import { FiStar } from "react-icons/fi";

const testimonials = [
  {
    name: "Ananya Gupta",
    role: "Software Engineer @ Microsoft",
    avatar: "https://i.pravatar.cc/100?img=47",
    quote:
      "CodeCart's React course completely changed how I build apps. The projects are real-world and the instructor explains every why, not just the how.",
    rating: 5,
  },
  {
    name: "Siddharth Rao",
    role: "Full Stack Developer",
    avatar: "https://i.pravatar.cc/100?img=12",
    quote:
      "I cracked my dream job after taking the System Design course. The case studies are gold — exactly what gets asked in FAANG interviews.",
    rating: 5,
  },
  {
    name: "Meera Patel",
    role: "Data Scientist @ Razorpay",
    avatar: "https://i.pravatar.cc/100?img=32",
    quote:
      "Best Python for Data Science course out there. Hands-on, well-paced, and the community support is incredible.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Loved by learners</h2>
        <p className="mt-2 text-sm text-gray-600">Join 50,000+ students building real careers.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
          >
            <div className="flex gap-1 text-amber-500">
              {Array.from({ length: t.rating }).map((_, i) => (
                <FiStar key={i} className="fill-current" />
              ))}
            </div>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-700">"{t.quote}"</p>
            <div className="mt-6 flex items-center gap-3">
              <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
              <div>
                <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                <div className="text-xs text-gray-500">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
