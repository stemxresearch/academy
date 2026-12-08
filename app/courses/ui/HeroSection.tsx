"use client";

import { Expand, Shrink } from "lucide-react";
import { CourseList } from "./CourseList";

type HeroTone = "blue" | "emerald";

type HeroSectionProps = {
  tone: HeroTone;
  title: string;
  subtitle: string;
  countLabel: string;
  count: number;
  expanded: boolean;
  onToggle: () => void;
  courses: string[];
  category: string;
};

const TONES: Record<
  HeroTone,
  {
    outer: string;
    border: string;
    label: string;
  }
> = {
  blue: {
    outer:
      "border-blue-100 bg-blue-50/70 dark:border-blue-900/50 dark:bg-blue-950/30",
    border: "border-blue-100 dark:border-blue-900/50",
    label: "text-blue-700 dark:text-blue-300",
  },
  emerald: {
    outer:
      "border-emerald-100 bg-emerald-50/70 dark:border-emerald-900/50 dark:bg-emerald-950/30",
    border: "border-emerald-100 dark:border-emerald-900/50",
    label: "text-emerald-700 dark:text-emerald-300",
  },
};

export function HeroSection({
  tone,
  title,
  subtitle,
  countLabel,
  count,
  expanded,
  onToggle,
  courses,
  category,
}: HeroSectionProps) {
  const theme = TONES[tone];
  const isProjects = category.toLowerCase().includes("projects")

  return (
    <section className={`overflow-hidden rounded-xl border ${theme.outer}`}>
      <div className="p-5 text-center sm:p-6">
        <h3 className="text-base font-bold uppercase tracking-wide text-gray-900 dark:text-white">
          {title}
        </h3>

        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          {subtitle}
        </p>

        <p className={`mt-2 text-xs font-medium ${theme.label}`}>
          {count} {countLabel}
        </p>

        <button
          type="button"
          onClick={onToggle}
          className={`mt-3 inline-flex items-center gap-2 text-xs font-semibold ${theme.label}`}
        >
          {!isProjects ? (
            <>
              {expanded ? (
                <>
                  <Shrink size={14} />
                  Collapse courses {category}
                </>
              ) : (
                <>
                  <Expand size={14} />
                  Expand courses
                </>
              )}
            </>
          ) : <>Every course includes a dedicated capstone project.</>}
        </button>
      </div>

      {expanded && !isProjects && (
        <div
          className={`border-t ${theme.border} bg-white/70 p-5 dark:bg-gray-950/40 sm:p-6`}
        >
          <CourseList courses={courses} category={category} />
        </div>
      )}
    </section>
  );
}
