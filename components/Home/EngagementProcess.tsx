import { CheckCircle2Icon } from "lucide-react";
import LearningPath from "./LearningPath";
import OrganizationsCapabilityProcess from "./OrganizationProcess";
import ProcessFlow from "./ProcessFlow";

export function EngagementProcess() {
  return (
    <div id="process">
      <section className="bg-slate-50 px-4 py-8 dark:bg-slate-900/50 md:px-8 md:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
            {/* LEFT: STICKY SECTION INTRODUCTION — FORCED WITH TAILWIND ONLY */}
            <div className="self-stretch lg:col-span-5">
              <div className="sticky top-28 self-start">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-400">
                  Our Approach
                </p>

                <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  More than learning technology. Learn to engineer with it.
                </h2>

                <LearningPath
                  steps={[
                    "Build skills",
                    "Strengthen capabilities",
                    "Deliver results",
                  ]}
                />

                <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
                  Our training approach connects technical foundations with
                  practical implementation, engineering discipline and
                  production-oriented problem solving.
                </p>
              </div>
            </div>

            {/* RIGHT: SCROLLING PROCESS CONTENT */}
            <div className="lg:col-span-7">
              <OrganizationsCapabilityProcess />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-slate-50 px-4 pb-8 dark:bg-slate-900/50 md:px-8 md:pb-12">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900/80 dark:shadow-black/20 sm:p-10">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl" />

          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2Icon className="h-5 w-5" />
                Continuous capability development
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Training becomes a capability-development cycle.
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
                Each program creates evidence that informs what your teams
                should learn next—helping organizations build skills
                systematically rather than treating training as a one-time
                event.
              </p>
            </div>

            <ProcessFlow steps={["Assess", "Develop", "Measure", "Upskill"]} />
          </div>
        </div>
      </section>
    </div>
  );
}