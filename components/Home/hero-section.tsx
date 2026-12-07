import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle,
  Code2,
  GraduationCapIcon,
  Terminal,
  Zap,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-slate-950">
      {/* Full-width background image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2200&q=90')",
          backgroundPosition: "center 40%",
        }}
      />

      {/* Image treatment */}
      <div className="absolute inset-0 -z-10" />

      {/* Protect text readability */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-white/80 via-white/75 to-white/35 dark:from-slate-950/85 dark:via-slate-950/75 dark:to-slate-950/35" />

      {/* Bottom fade */}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-white/90 via-transparent to-white/20 dark:from-slate-950/90 dark:via-transparent dark:to-slate-950/20" />

      {/* Decorative accents */}
      <div className="absolute -right-40 top-10 -z-10 h-96 w-96 rounded-full border border-blue-500/20 dark:border-blue-400/15" />
      <div className="absolute -right-20 top-28 -z-10 h-64 w-64 rounded-full border border-blue-500/20 dark:border-blue-400/15" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-16">
        <div>
          <div className="mb-8 inline-flex items-center gap-2 uppercase rounded-full border border-blue-200 bg-blue-50/90 px-4 py-2 text-xs font-semibold tracking-wide text-blue-700 shadow-sm backdrop-blur-md dark:border-blue-400/20 dark:bg-slate-900/70 dark:text-blue-300">
            <GraduationCapIcon className="h-4 w-4" />
            Professional Engineering Education
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[62px] dark:text-white">
            Engineer the skills.
            <span className="mt-2 block text-blue-600 dark:text-blue-400">
              Build what&apos;s next.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-slate-700 sm:text-lg dark:text-slate-300">
            Develop professional software engineering skills through structured
            technical training, hands-on projects and production-oriented
            learning.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-blue-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-500"
            >
              Explore Our Courses
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/learning-paths"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-slate-300 bg-white/60 px-7 py-3 text-sm font-semibold text-slate-800 backdrop-blur-sm transition hover:border-blue-300 hover:bg-white/80 dark:border-slate-600 dark:bg-slate-900/40 dark:text-white dark:hover:border-slate-400 dark:hover:bg-white/5"
            >
              Explore Learning Paths
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-slate-300/80 pt-8 dark:border-slate-800">
            {[
              "Practical Learning",
              "Industry-Relevant Skills",
              "Professional Instruction",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-[13px] font-medium text-slate-700 dark:text-slate-300"
              >
                <span className="text-blue-600 dark:text-blue-400">
                  <CheckCircle className="h-4 w-4" />
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Illustration */}
        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-8 rounded-full bg-blue-600/10 blur-3xl" />

          <div className="relative rounded-2xl border border-slate-700 bg-slate-900/90 px-4 pt-3 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="flex items-center justify-between border-b border-slate-700 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              </div>

              <span className="text-sm font-medium text-slate-400">
                engineering.py
              </span>

              <Terminal size={20} className="text-slate-500" />
            </div>

            <div className="space-y-5 py-7 font-mono text-xs sm:text-sm">
              <div>
                <p className="text-slate-500">01</p>
                <p className="mt-2">
                  <span className="text-purple-400">class</span>{" "}
                  <span className="text-blue-300">Engineer</span>
                  <span className="text-slate-300">:</span>
                </p>
              </div>

              <div className="pl-7">
                <p className="text-slate-500">02</p>
                <p className="mt-2 text-slate-300">
                  def <span className="text-amber-300">build</span>
                  (self, idea):
                </p>
              </div>

              <div className="pl-14">
                <p className="text-slate-500">03</p>
                <p className="mt-2">
                  <span className="text-purple-400">return</span>{" "}
                  <span className="text-green-300">production_ready</span>
                </p>
              </div>

              <div className="rounded-lg border border-blue-500/20 bg-blue-500/10 p-4">
                <div className="mb-3 flex items-center gap-2 text-blue-300">
                  <Zap size={15} />
                  <span className="font-semibold">Engineering Workflow</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["01", "DESIGN"],
                    ["02", "ENGINEER"],
                    ["03", "TEST"],
                    ["04", "DEPLOY"],
                  ].map(([number, label]) => (
                    <div
                      key={number}
                      className="flex items-center gap-2 rounded-md border border-slate-700 bg-slate-900 p-3"
                    >
                      <span className="text-[10px] text-blue-400">
                        {number}
                      </span>
                      <span className="text-[10px] font-bold tracking-wider text-slate-200">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-green-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                <span className="text-sm">
                  Ready to build something meaningful.
                </span>
              </div>
            </div>
          </div>

          <div className="absolute -left-23 top-20 hidden rounded-xl border border-slate-200 bg-white/90 p-4 shadow-xl backdrop-blur-md sm:block dark:border-slate-700 dark:bg-slate-900/90">
            <Code2 className="mb-2 text-blue-600 dark:text-blue-400" size={22} />
            <p className="text-sm font-semibold tracking-widest text-slate-950 dark:text-white">
              Software
            </p>
            <p className="text-xs text-end text-slate-500">Engineering</p>
          </div>

          <div className="absolute -right-5 bottom-16 hidden rounded-xl border border-slate-200 bg-white/90 p-4 shadow-xl backdrop-blur-md sm:block dark:border-slate-700 dark:bg-slate-900/90">
            <BrainCircuit className="mb-2 text-indigo-600 dark:text-indigo-400" size={22} />
            <p className="text-sm font-semibold tracking-wider text-slate-950 dark:text-white">
              Technology
            </p>
            <p className="text-xs text-end text-slate-500">Innovation</p>
          </div>
        </div>
      </div>
    </section>
  );
}