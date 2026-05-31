import { useState } from "react";
import { FiChevronDown, FiPlay } from "react-icons/fi";

export default function CurriculumList({ curriculum = [] }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
      {curriculum.map((section, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={section.section}>
            <button
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-gray-50"
            >
              <div>
                <div className="text-sm font-semibold text-gray-900">{section.section}</div>
                <div className="text-xs text-gray-500">{section.lessons.length} lessons</div>
              </div>
              <FiChevronDown
                className={`text-gray-500 transition ${isOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isOpen && (
              <ul className="border-t border-gray-100 bg-gray-50 px-5 py-3">
                {section.lessons.map((lesson, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between py-2 text-sm text-gray-700"
                  >
                    <span className="flex items-center gap-3">
                      <FiPlay className="text-brand-600" />
                      {lesson.title}
                    </span>
                    <span className="text-xs text-gray-500">{lesson.duration}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
