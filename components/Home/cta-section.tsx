import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-white px-5 py-24 dark:bg-slate-900 sm:px-8 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-blue-700 px-7 py-16 transition-colors duration-300 dark:bg-blue-900 sm:px-12 lg:px-16">
        <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full border-50 border-white/5" />
        <div className="absolute -bottom-40 right-1/3 h-96 w-96 rounded-full border-50 border-white/5" />

        <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Start Your Engineering Journey
            </p>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Develop the skills to build what&apos;s next.
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-blue-100">
              Explore our professional courses and take the next step towards
              developing your technical and engineering capabilities.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-4 sm:flex-row lg:flex-col">
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-3 rounded-lg bg-white px-7 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-50"
            >
              Explore Courses
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/40 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact Our Academy
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
