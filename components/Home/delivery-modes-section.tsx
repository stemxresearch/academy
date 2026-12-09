import Image from "next/image";
import { learningFormats } from "@/data/learning-formats";

export default function DeliveryModesSection() {
  return (
    <section className="relative overflow-hidden bg-slate-100 py-24 dark:bg-slate-950">
      <Image
        src="/images/general/bg/bg-deliver.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-white/80 dark:bg-slate-950/80" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
            Flexible Learning
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Learn in a format that works for you.
          </h2>

          <p className="mt-5 leading-7 text-slate-600 dark:text-slate-400">
            Access professional software engineering education through flexible
            learning formats designed to accommodate different learning
            preferences and professional commitments.
          </p>
        </div>

        {/* Delivery format cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {learningFormats.map((format, index) => {
            const Icon = format.icon;

            return (
              <article
                key={format.title}
                className="group relative flex min-h-64 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-950/5 dark:border-white/10 dark:bg-slate-900 dark:hover:border-blue-400/40 dark:hover:shadow-black/20"
              >
                {/* Decorative background accent */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-50/70 transition-transform duration-500 group-hover:scale-150 dark:bg-blue-400/5" />

                {/* Card header */}
                <div className="relative flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700 transition-all duration-300 group-hover:border-blue-700 group-hover:bg-blue-700 group-hover:text-white dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-400 dark:group-hover:border-blue-600 dark:group-hover:bg-blue-600 dark:group-hover:text-white">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <span className="font-mono text-xs font-semibold tracking-wider text-slate-300 transition-colors group-hover:text-blue-600 dark:text-slate-600 dark:group-hover:text-blue-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Card content */}
                <div className="relative mt-7 flex flex-1 flex-col">
                  <h3 className="text-base font-bold tracking-tight text-slate-950 transition-colors group-hover:text-blue-800 dark:text-white dark:group-hover:text-blue-400">
                    {format.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-500 dark:text-slate-400">
                    {format.description}
                  </p>
                </div>

                {/* Bottom accent */}
                <div className="relative mt-6 h-px w-full overflow-hidden bg-slate-100 dark:bg-white/10">
                  <div className="h-full w-0 bg-blue-600 transition-all duration-500 group-hover:w-full" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}