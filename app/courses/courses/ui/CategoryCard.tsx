"use client";

import { Expand, Shrink } from "lucide-react";
import { CourseList } from "./CourseList";
import { CurriculumCategory } from "../data/curriculum";
import { getCourseCount } from "../utils/curriculumHelpers";

type CategoryCardProps = {
  category: CurriculumCategory;
  expanded: boolean;
  onToggle: () => void;
};

export function CategoryCard({
  category,
  expanded,
  onToggle,
}: CategoryCardProps) {
  const count = getCourseCount(category);

  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow duration-200 hover:shadow-md dark:border-gray-700 dark:bg-gray-950">
      <div className="border-b border-gray-100 p-5 dark:border-gray-800">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">
              {category.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
              {category.description}
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
            {count} {count === 1 ? "Course" : "Courses"}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggle}
          className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
        >
          {expanded ? (
            <>
              <Shrink size={14} />
              Collapse courses
            </>
          ) : (
            <>
              <Expand size={14} />
              Expand courses
            </>
          )}
        </button>
      </div>

      {expanded && (
        <div className="p-5">
          {category.groups ? (
            <div className="space-y-6">
              {category.groups.map((group, groupIndex) => {
                const previousCount = category.groups!
                  .slice(0, groupIndex)
                  .reduce(
                    (total, item) => total + item.courses.length,
                    0
                  );

                return (
                  <div key={group.title}>
                    <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {group.title}
                    </h4>

                    <CourseList
                      courses={group.courses}
                      category={category.title}
                      start={previousCount + 1}
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <CourseList
              courses={category.courses ?? []}
              category={category.title}
            />
          )}
        </div>
      )}
    </article>
  );
}