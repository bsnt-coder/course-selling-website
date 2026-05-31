import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { CATEGORIES, LEVELS } from "../../utils/constants.js";
import { useCourses } from "../../hooks/useCourses.js";
import { useAuth } from "../../hooks/useAuth.js";

const emptySection = () => ({ section: "", lessons: [{ title: "", duration: "" }] });

export default function CourseForm({ initial }) {
  const navigate = useNavigate();
  const { addCourse } = useCourses();
  const { user } = useAuth();

  const [form, setForm] = useState(
    initial || {
      title: "",
      shortDescription: "",
      description: "",
      category: CATEGORIES[0].slug,
      level: LEVELS[0],
      price: 999,
      originalPrice: 2999,
      durationHours: 10,
      thumbnail: "",
      tags: "",
      whatYouLearn: ["", "", ""],
      curriculum: [emptySection()],
    }
  );

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const updateOutcome = (i, value) => {
    setForm((f) => {
      const next = [...f.whatYouLearn];
      next[i] = value;
      return { ...f, whatYouLearn: next };
    });
  };
  const addOutcome = () => setForm((f) => ({ ...f, whatYouLearn: [...f.whatYouLearn, ""] }));
  const removeOutcome = (i) =>
    setForm((f) => ({ ...f, whatYouLearn: f.whatYouLearn.filter((_, idx) => idx !== i) }));

  const updateSection = (idx, key, value) => {
    setForm((f) => {
      const next = [...f.curriculum];
      next[idx] = { ...next[idx], [key]: value };
      return { ...f, curriculum: next };
    });
  };
  const updateLesson = (sIdx, lIdx, key, value) => {
    setForm((f) => {
      const next = [...f.curriculum];
      const lessons = [...next[sIdx].lessons];
      lessons[lIdx] = { ...lessons[lIdx], [key]: value };
      next[sIdx] = { ...next[sIdx], lessons };
      return { ...f, curriculum: next };
    });
  };
  const addSection = () =>
    setForm((f) => ({ ...f, curriculum: [...f.curriculum, emptySection()] }));
  const removeSection = (idx) =>
    setForm((f) => ({ ...f, curriculum: f.curriculum.filter((_, i) => i !== idx) }));
  const addLesson = (sIdx) => {
    setForm((f) => {
      const next = [...f.curriculum];
      next[sIdx] = { ...next[sIdx], lessons: [...next[sIdx].lessons, { title: "", duration: "" }] };
      return { ...f, curriculum: next };
    });
  };
  const removeLesson = (sIdx, lIdx) => {
    setForm((f) => {
      const next = [...f.curriculum];
      next[sIdx] = { ...next[sIdx], lessons: next[sIdx].lessons.filter((_, i) => i !== lIdx) };
      return { ...f, curriculum: next };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const tags = form.tags.split(",").map((t) => t.trim()).filter(Boolean);
    const cleanCurriculum = form.curriculum
      .filter((s) => s.section.trim())
      .map((s) => ({
        section: s.section,
        lessons: s.lessons.filter((l) => l.title.trim()),
      }));
    const newCourse = {
      ...form,
      tags: tags.length ? tags : ["General"],
      whatYouLearn: form.whatYouLearn.filter(Boolean),
      curriculum: cleanCurriculum.length ? cleanCurriculum : [{ section: "Introduction", lessons: [] }],
      thumbnail:
        form.thumbnail ||
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
      instructor: user.name,
      instructorId: user.id,
      instructorTitle: user.instructorTitle || "Instructor",
      price: Number(form.price) || 0,
      originalPrice: Number(form.originalPrice) || Number(form.price) || 0,
      durationHours: Number(form.durationHours) || 1,
    };
    const created = addCourse(newCourse);
    navigate(`/courses/${created.id}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Section title="Basics">
        <Field label="Course title" value={form.title} onChange={(v) => update("title", v)} required />
        <Field
          label="Short description"
          value={form.shortDescription}
          onChange={(v) => update("shortDescription", v)}
          required
        />
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-gray-700">Full description</span>
          <textarea
            rows={4}
            required
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="Category" value={form.category} onChange={(v) => update("category", v)}>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.label}
              </option>
            ))}
          </Select>
          <Select label="Level" value={form.level} onChange={(v) => update("level", v)}>
            {LEVELS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </Select>
        </div>
        <Field
          label="Tags (comma separated)"
          value={form.tags}
          onChange={(v) => update("tags", v)}
          placeholder="React, Hooks, Frontend"
        />
        <Field
          label="Thumbnail URL"
          value={form.thumbnail}
          onChange={(v) => update("thumbnail", v)}
          placeholder="https://images.unsplash.com/..."
        />
        {form.thumbnail && (
          <img
            src={form.thumbnail}
            alt="Preview"
            className="h-32 w-56 rounded-lg border border-gray-200 object-cover"
          />
        )}
      </Section>

      <Section title="Pricing & duration">
        <div className="grid gap-4 sm:grid-cols-3">
          <Field
            label="Price (₹)"
            type="number"
            value={form.price}
            onChange={(v) => update("price", v)}
            required
          />
          <Field
            label="Original price (₹)"
            type="number"
            value={form.originalPrice}
            onChange={(v) => update("originalPrice", v)}
          />
          <Field
            label="Duration (hours)"
            type="number"
            value={form.durationHours}
            onChange={(v) => update("durationHours", v)}
            required
          />
        </div>
      </Section>

      <Section title="What students will learn">
        <div className="space-y-2">
          {form.whatYouLearn.map((point, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={point}
                onChange={(e) => updateOutcome(i, e.target.value)}
                placeholder={`Outcome #${i + 1}`}
                className="flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
              />
              <button
                type="button"
                onClick={() => removeOutcome(i)}
                className="rounded-lg border border-gray-200 px-3 text-red-600 hover:bg-red-50"
                aria-label="Remove outcome"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addOutcome}
            className="flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline"
          >
            <FiPlus /> Add outcome
          </button>
        </div>
      </Section>

      <Section title="Curriculum">
        <div className="space-y-4">
          {form.curriculum.map((section, sIdx) => (
            <div key={sIdx} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
              <div className="flex gap-2">
                <input
                  value={section.section}
                  onChange={(e) => updateSection(sIdx, "section", e.target.value)}
                  placeholder={`Section ${sIdx + 1} title`}
                  className="flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold outline-none focus:border-brand-500"
                />
                <button
                  type="button"
                  onClick={() => removeSection(sIdx)}
                  className="rounded-lg border border-gray-200 bg-white px-3 text-red-600 hover:bg-red-50"
                  aria-label="Remove section"
                >
                  <FiTrash2 />
                </button>
              </div>

              <div className="mt-3 space-y-2">
                {section.lessons.map((lesson, lIdx) => (
                  <div key={lIdx} className="flex gap-2">
                    <input
                      value={lesson.title}
                      onChange={(e) => updateLesson(sIdx, lIdx, "title", e.target.value)}
                      placeholder={`Lesson ${lIdx + 1} title`}
                      className="flex-1 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm outline-none focus:border-brand-500"
                    />
                    <input
                      value={lesson.duration}
                      onChange={(e) => updateLesson(sIdx, lIdx, "duration", e.target.value)}
                      placeholder="12:30"
                      className="w-24 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm outline-none focus:border-brand-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeLesson(sIdx, lIdx)}
                      className="rounded-lg border border-gray-200 bg-white px-3 text-red-600 hover:bg-red-50"
                      aria-label="Remove lesson"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addLesson(sIdx)}
                  className="flex items-center gap-2 text-xs font-semibold text-brand-600 hover:underline"
                >
                  <FiPlus /> Add lesson
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={addSection}
            className="flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline"
          >
            <FiPlus /> Add section
          </button>
        </div>
      </Section>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-lg bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Publish Course
        </button>
        <button
          type="button"
          onClick={() => navigate("/instructor")}
          className="rounded-lg border border-gray-200 bg-white px-6 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function Section({ title, children }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="text-base font-semibold text-gray-900">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function Field({ label, onChange, ...rest }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-gray-700">{label}</span>
      <input
        {...rest}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
      />
    </label>
  );
}

function Select({ label, value, onChange, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-gray-700">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
      >
        {children}
      </select>
    </label>
  );
}