import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import CourseList from "../components/courses/CourseList.jsx";
import CourseFilter from "../components/courses/CourseFilter.jsx";
import { useCourses } from "../hooks/useCourses.js";

const DEFAULTS = { category: "", level: "", maxPrice: 3000, sort: "popular", query: "" };

export default function Courses() {
  const { courses } = useCourses();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    ...DEFAULTS,
    category: searchParams.get("category") || "",
  });

  useEffect(() => {
    if (filters.category) {
      setSearchParams({ category: filters.category });
    } else {
      setSearchParams({});
    }
  }, [filters.category, setSearchParams]);

  const filtered = useMemo(() => {
    let list = courses.filter((c) => {
      if (filters.category && c.category !== filters.category) return false;
      if (filters.level && c.level !== filters.level) return false;
      if (c.price > filters.maxPrice) return false;
      if (
        filters.query &&
        !c.title.toLowerCase().includes(filters.query.toLowerCase()) &&
        !c.tags.some((t) => t.toLowerCase().includes(filters.query.toLowerCase()))
      )
        return false;
      return true;
    });

    if (filters.sort === "popular") list.sort((a, b) => b.students - a.students);
    if (filters.sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (filters.sort === "price-low") list.sort((a, b) => a.price - b.price);
    if (filters.sort === "price-high") list.sort((a, b) => b.price - a.price);

    return list;
  }, [filters, courses]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">All Courses</h1>
        <p className="mt-1 text-sm text-gray-600">
          {filtered.length} course{filtered.length !== 1 ? "s" : ""} available
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <CourseFilter
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(DEFAULTS)}
        />

        <div>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={filters.query}
              onChange={(e) => setFilters({ ...filters, query: e.target.value })}
              placeholder="Search by title or tag..."
              className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none focus:border-brand-500"
            />
            <select
              value={filters.sort}
              onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          <CourseList courses={filtered} />
        </div>
      </div>
    </div>
  );
}
