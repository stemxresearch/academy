"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Layers3,
} from "lucide-react";
import { learningPaths } from "./_data/course-paths";
import HeroSection from "@/components/Sections/AcademyHeroSection"

export default function CoursesPage() {
  const [expanded, setExpanded] = useState<string[]>([]);

  const togglePath = (slug: string) => {
    setExpanded((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug],
    );
  };

  const allExpanded = expanded.length === learningPaths.length;

  const toggleAll = () => {
    setExpanded(allExpanded ? [] : learningPaths.map((path) => path.slug));
  };

  const totalCourseEntries = learningPaths.reduce(
    (total, path) => total + path.courses.length,
    0,
  );

  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <HeroSection
        image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2200&q=90"
        imagePosition="center 25%"
        variant="right"
      >
        <div className="max-w-3xl">
          <div className="mb-8 inline-flex items-center gap-2 uppercase rounded-full border border-blue-200 bg-blue-50/90 px-4 py-2 text-xs font-semibold tracking-wide text-blue-700 shadow-sm backdrop-blur-md dark:border-blue-400/20 dark:bg-slate-900/70 dark:text-blue-300">
            <GraduationCap className="h-4 w-4" />
            Professional Training
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
            Professional Learning Paths
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Develop industry-relevant engineering capabilities through
            structured learning paths designed around professional competencies,
            practical application and production-ready skills.
          </p>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Layers3 className="h-4 w-4" />
              {learningPaths.length} Learning Paths
            </span>

            <span className="inline-flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              {totalCourseEntries} Course Entries Across Paths
            </span>
          </div>
        </div>
      </HeroSection>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Explore the catalogue
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              Engineering Learning Paths
            </h2>

            <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
              Expand a learning path to explore its curriculum and professional
              outcomes, or open its dedicated programme page for full details.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-500 hover:bg-slate-50 dark:border-white/15 dark:text-slate-300 dark:hover:border-white/30 dark:hover:bg-white/5 sm:self-auto"
          >
            {allExpanded ? "Collapse all" : "Expand all"}

            {allExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>

        <div className="space-y-4">
          {learningPaths.map((path, idx) => {
            const isExpanded = expanded.includes(path.slug);
            const panelId = `path-panel-${path.slug}`;

            return (
              <article
                key={path.slug}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-300 dark:border-white/10 dark:bg-slate-900 dark:hover:border-white/20"
              >
                <button
                  type="button"
                  onClick={() => togglePath(path.slug)}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  className="flex w-full items-start gap-5 p-5 text-left sm:p-7"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200">
                    {idx + 1}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                      {path.title}
                    </span>

                    <span className="mt-2 block max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                      {path.description}
                    </span>

                    <div className="mt-5 flex flex-col gap-4 border-t border-slate-200 pt-4 dark:border-white/10 sm:flex-row sm:items-end sm:justify-between">
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                        <div className="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-4">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                              Courses
                            </p>
                            <p className="mt-0.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                              {path.courses.length}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                              Next Start
                            </p>
                            <p className="mt-0.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                              {path.details.start}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                              Duration
                            </p>
                            <p className="mt-0.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                              {path.details.duration}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                              Fees
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                              {path.details.fee}
                            </p>
                          </div>
                        </div>
                      </div>

                      <Link
                        href={`/learning-paths/${path.slug}`}
                        className="inline-flex shrink-0 items-center gap-2 rounded-full text-sm font-semibold text-sky-600 transition-colors hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300"
                      >
                        Explore Learning Path
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </span>

                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 dark:border-white/15 dark:text-slate-300">
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isExpanded && (
                  <div
                    id={panelId}
                    className="border-t border-slate-200 bg-slate-50/70 px-5 py-7 dark:border-white/10 dark:bg-slate-950/50 sm:px-7"
                  >
                    {path.caption && (
                      <div className="mb-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                          Caption
                        </p>

                        <p className="mt-2 text-base font-medium leading-7 text-slate-800 dark:text-slate-200">
                          {path.caption}
                        </p>
                      </div>
                    )}

                    <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
                      <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-700 dark:text-slate-300">
                          Course sequence
                        </h3>

                        <ol className="mt-4 space-y-3">
                          {path.courses.map((course, index) => (
                            <li
                              key={`${path.slug}-${index}`}
                              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 dark:border-white/10 dark:bg-slate-900"
                            >
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                                {String(index + 1).padStart(2, "0")}
                              </span>

                              <span className="text-sm font-medium leading-6 text-slate-800 dark:text-slate-200">
                                {course}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <aside className="space-y-6">
                        <div>
                          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-700 dark:text-slate-300">
                            Professional outcome
                          </h3>

                          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                            {path.outcome}
                          </p>
                        </div>

                        {path.capstone && (
                          <div>
                            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-700 dark:text-slate-300">
                              Capstone
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                              {path.capstone}
                            </p>
                          </div>
                        )}

                        <Link
                          href={`/learning-paths/${path.slug}`}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-blue-700 dark:hover:bg-blue-600"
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
