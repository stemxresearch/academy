"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock3,
  GraduationCap,
  Layers3,
} from "lucide-react";
import { learningPaths } from "./_data/course-paths";

export default function CoursesPage() {
  const [expanded, setExpanded] = useState<string[]>([]);

  const togglePath = (slug: string) => {
    setExpanded((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug],
    );
  };

  const expandAll = () => {
    setExpanded(
      expanded.length === learningPaths.length
        ? []
        : learningPaths.map((path) => path.slug),
    );
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
              <GraduationCap className="h-4 w-4" />
              Professional Training
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Professional Learning Paths
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Develop industry-relevant engineering capabilities through
              structured learning paths designed around professional
              competencies, practical application and production-ready
              engineering skills.
            </p>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Layers3 className="h-4 w-4" />
                <span>{learningPaths.length} Learning Paths</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4" />
                <span>
                  {learningPaths.reduce(
                    (total, path) => total + path.courses.length,
                    0,
                  )}{" "}
                  Course Enrolments Across Paths
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning paths */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
              Explore the catalogue
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Engineering Learning Paths
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Explore each learning path to view its course sequence, curriculum
              structure and expected professional outcomes.
            </p>
          </div>

          <button
            type="button"
            onClick={expandAll}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-500 hover:bg-slate-50 sm:self-auto"
          >
            {expanded.length === learningPaths.length
              ? "Collapse all"
              : "Expand all"}
            {expanded.length === learningPaths.length ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>

        <div className="space-y-4">
          {learningPaths.map((path) => {
            const isExpanded = expanded.includes(path.slug);

            return (
              <article
                key={path.slug}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-300"
              >
                <button
                  type="button"
                  onClick={() => togglePath(path.slug)}
                  aria-expanded={isExpanded}
                  aria-controls={`path-panel-${path.slug}`}
                  className="flex w-full items-start gap-5 p-5 text-left sm:p-7"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-700">
                    {path.number}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-xl font-bold tracking-tight text-slate-950">
                      {path.title}
                    </span>
                    <span className="mt-2 block max-w-3xl text-sm leading-6 text-slate-600">
                      {path.description}
                    </span>
                    <span className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <GraduationCap className="h-4 w-4" />
                        Professional Learning Path
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Layers3 className="h-4 w-4" />
                        {path.courses.length} Courses
                      </span>
                    </span>
                  </span>

                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600">
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isExpanded && (
                  <div
                    id={`path-panel-${path.slug}`}
                    className="border-t border-slate-200 bg-slate-50/70 px-5 py-7 sm:px-7"
                  >
                    {path.caption && (
                      <div className="mb-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                          Caption
                        </p>
                        <p className="mt-2 text-base font-medium leading-7 text-slate-800">
                          {path.caption}
                        </p>
                      </div>
                    )}

                    <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
                      <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-700">
                          Course sequence
                        </h3>

                        <ol className="mt-4 space-y-3">
                          {path.courses.map((course, index) => (
                            <li
                              key={`${path.slug}-${index}`}
                              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5"
                            >
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-600">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="text-sm font-medium leading-6 text-slate-800">
                                {course}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <aside className="space-y-6">
                        <div>
                          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-700">
                            Professional outcome
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-slate-600">
                            {path.outcome}
                          </p>
                        </div>

                        {path.capstone && (
                          <div>
                            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-700">
                              Capstone
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-slate-600">
                              {path.capstone}
                            </p>
                          </div>
                        )}

                        <Link
                          href={`/courses/${path.slug}`}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                        >
                          Explore Learning Path
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </aside>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
