"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, ListChecks } from "lucide-react";

export interface CurriculumCourse {
  title: string;
  description: string;
  topics: string[];
}

interface CourseCurriculumProps {
  courses: CurriculumCourse[];
}

export default function CourseCurriculum({ courses }: CourseCurriculumProps) {
  const [expandedCourses, setExpandedCourses] = useState<string[]>([]);

  const toggleCourse = (courseId: string) => {
    setExpandedCourses((current) =>
      current.includes(courseId)
        ? current.filter((id) => id !== courseId)
        : [...current, courseId],
    );
  };

  return (
    <div className="mt-10 space-y-5">
      {courses.map((course, index) => {
        const courseId = `course-${index}`;
        const isExpanded = expandedCourses.includes(courseId);
        const visibleTopics = isExpanded
          ? course.topics
          : course.topics.slice(0, 8);
        const hasMoreTopics = course.topics.length > 8;

        return (
          <article
            key={`${course.title}-${index}`}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                    Course {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-lg font-bold leading-7 text-slate-950 dark:text-white">
                    {course.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {course.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-slate-700 dark:text-slate-300">
                    <ListChecks className="h-4 w-4" /> Course topics
                  </h4>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {course.topics.length} topics
                  </span>
                </div>

                <ol className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {visibleTopics.map((topic, topicIndex) => (
                    <li
                      key={`${courseId}-topic-${topicIndex}`}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        {String(topicIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm leading-6 text-slate-700 dark:text-slate-300">
                        {topic}
                      </span>
                    </li>
                  ))}
                </ol>

                {hasMoreTopics && (
                  <button
                    type="button"
                    onClick={() => toggleCourse(courseId)}
                    aria-expanded={isExpanded}
                    className="mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:bg-slate-800"
                  >
                    {isExpanded
                      ? "Show fewer topics"
                      : `Show all ${course.topics.length} topics`}
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}