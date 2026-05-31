import { CATEGORIES, LEVELS } from "../../utils/constants.js";

export default function CourseFilter({ filters, onChange, onReset }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <aside className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">Filters</h3>
        <button
          onClick={onReset}
          className="text-xs font-medium text-brand-600 hover:underline"
        >
          Reset
        </button>
      </div>

      <div className="mt-5">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Category</h4>
        <div className="mt-2 space-y-1">
          <FilterRadio
            name="category"
            value=""
            label="All categories"
            checked={!filters.category}
            onChange={() => update("category", "")}
          />
          {CATEGORIES.map((c) => (
            <FilterRadio
              key={c.slug}
              name="category"
              value={c.slug}
              label={c.label}
              checked={filters.category === c.slug}
              onChange={() => update("category", c.slug)}
            />
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Level</h4>
        <div className="mt-2 space-y-1">
          <FilterRadio
            name="level"
            value=""
            label="All levels"
            checked={!filters.level}
            onChange={() => update("level", "")}
          />
          {LEVELS.map((l) => (
            <FilterRadio
              key={l}
              name="level"
              value={l}
              label={l}
              checked={filters.level === l}
              onChange={() => update("level", l)}
            />
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Max Price</h4>
        <input
          type="range"
          min="0"
          max="3000"
          step="100"
          value={filters.maxPrice}
          onChange={(e) => update("maxPrice", Number(e.target.value))}
          className="mt-3 w-full accent-brand-600"
        />
        <div className="mt-1 text-xs text-gray-600">Up to ₹{filters.maxPrice.toLocaleString()}</div>
      </div>
    </aside>
  );
}

function FilterRadio({ name, value, label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-sm text-gray-700 hover:bg-gray-50">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="accent-brand-600"
      />
      {label}
    </label>
  );
}
