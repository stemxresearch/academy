import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { featuredCourses } from "@/data/featured-courses";

export default function FeaturedCoursesSection() {
  return (
    <section className="relative overflow-hidden bg-white py-24 transition-colors duration-300 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
              Featured Programmes
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Build practical engineering expertise.
            </h2>

            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-400">
              Explore selected professional programmes designed to develop the
              technical knowledge, practical skills, and engineering discipline
              required to build modern software systems.
            </p>
          </div>

          <Link
            href="/courses"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-blue-700 transition hover:gap-3 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Browse Course Catalogue
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Featured programme cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((course, index) => {
            const Icon = course.icon;

            return (
              <article
                key={course.title}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-950/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800 dark:hover:shadow-black/20"
              >
                {/* Visual header */}
                <div className="relative flex h-52 items-center justify-center overflow-hidden bg-slate-950">
                  {/* Background grid */}
                  <div
                    className="absolute inset-0 opacity-[0.12]"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(148,163,184,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.35) 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />

                  {/* Background accents */}
                  <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-blue-400/20 transition-transform duration-700 group-hover:scale-110" />

                  <div className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-blue-400/20" />

                  <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-blue-600/10 blur-3xl" />

                  {/* Programme icon */}
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-blue-400 shadow-2xl shadow-blue-950/20 transition-all duration-300 group-hover:scale-105 group-hover:border-blue-400/60 group-hover:bg-blue-500/15 group-hover:text-blue-300">
                    <Icon size={43} strokeWidth={1.5} />
                  </div>

                  {/* Programme number */}
                  <span className="absolute right-6 top-6 font-mono text-xs font-semibold tracking-widest text-slate-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-blue-700 via-blue-400 to-cyan-300 opacity-70" />
                </div>

                {/* Programme content */}
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-700 dark:text-blue-400">
                    {course.category}
                  </p>

                  <h3 className="mt-4 text-lg font-bold leading-7 tracking-tight text-slate-950 transition-colors group-hover:text-blue-800 dark:text-white dark:group-hover:text-blue-400">
                    {course.title}
                  </h3>

                  {/* Programme information */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {course.level}
                    </span>

                    <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {course.duration}
                    </span>
                  </div>

                  {/* Programme action */}
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                    <Link
                      href={course.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 transition-colors hover:text-blue-700 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4 dark:text-slate-200 dark:hover:text-blue-400 dark:focus-visible:ring-offset-slate-900"
                    >
                      View Programme
                      <ArrowUpRight
                        size={17}
                        className="text-blue-700 transition-transform duration-300 hover:translate-x-0.5 hover:-translate-y-0.5 dark:text-blue-400"
                      />
                    </Link>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-700 dark:border-slate-700 dark:text-slate-500 dark:group-hover:border-blue-800 dark:group-hover:bg-blue-950 dark:group-hover:text-blue-400">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
