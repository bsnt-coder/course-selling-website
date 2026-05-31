import CourseCard from "./CourseCard.jsx";

export default function CourseList({ courses }) {
  if (courses.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">
        <div className="text-4xl">🔍</div>
        <h3 className="mt-3 text-base font-semibold text-gray-900">No courses match your filters</h3>
        <p className="mt-1 text-sm text-gray-600">Try resetting filters or picking a different category.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {courses.map((c) => (
        <CourseCard key={c.id} course={c} />
      ))}
    </div>
  );
}
