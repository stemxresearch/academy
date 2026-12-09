
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { learningAreas } from "@/data/learning-areas";

export default function LearningAreasSection() {
  return (
    <section className="bg-slate-100/75 py-24 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
              Our Academic Disciplines
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Explore our engineering disciplines.
            </h2>

            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-400">
              Develop specialized technical competencies through professional
              courses across nine areas of modern software engineering.
            </p>
          </div>

          <Link
            href="/learning-paths"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-blue-700 transition hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
          >
            View All Courses
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {learningAreas.map((area) => {
            const Icon = area.icon;

            return (
              <div
                key={area.number}
                className="group relative flex min-h-68 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800 dark:hover:shadow-black/20"
              >
                {/* Decorative background accent */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-50/70 transition-transform duration-500 group-hover:scale-150 dark:bg-blue-950/50" />

                {/* Card header */}
                <div className="relative flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700 transition-all duration-300 group-hover:border-blue-700 group-hover:bg-blue-700 group-hover:text-white dark:border-blue-900 dark:bg-blue-950 dark:text-blue-400 dark:group-hover:border-blue-600 dark:group-hover:bg-blue-700 dark:group-hover:text-white">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <span className="font-mono text-xs font-semibold tracking-wider text-slate-300 transition-colors group-hover:text-blue-600 dark:text-slate-600 dark:group-hover:text-blue-400">
                    {area.number}
                  </span>
                </div>

                {/* Card content */}
                <div className="relative mt-7 flex flex-1 flex-col">
                  <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                    {area.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {area.description}
                  </p>
                </div>

                {/* Card footer */}
                <div className="relative mt-7 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {area.courses}
                  </span>

                  <Link
                    href={area.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-all duration-300 hover:gap-3 hover:text-blue-900 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4 dark:text-blue-400 dark:hover:text-blue-300 dark:focus-visible:ring-offset-slate-900"
                  >
                    Explore
                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}