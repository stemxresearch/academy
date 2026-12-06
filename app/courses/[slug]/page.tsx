import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Layers3,
  Target,
  Trophy,
} from "lucide-react";
import { getLearningPath, learningPaths } from "../_data/course-paths";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return learningPaths.map((path) => ({
    slug: path.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = getLearningPath(slug);

  if (!path) {
    return {
      title: "Learning Path Not Found",
    };
  }

  return {
    title: `${path.title} | Professional Learning Paths`,
    description: path.description,
  };
}

export default async function LearningPathPage({ params }: PageProps) {
  const { slug } = await params;
  const path = getLearningPath(slug);

  if (!path) {
    notFound();
  }

  const faqs = [
    {
      question: "What is a professional learning path?",
      answer:
        "A professional learning path is a structured sequence of courses designed to develop a defined set of engineering competencies. Courses are arranged in a progressive order to support systematic skills development.",
    },
    {
      question: "Should I follow the courses in the listed order?",
      answer:
        "The courses are presented in their intended learning sequence. Following the sequence helps learners build the knowledge and practical competencies needed for subsequent courses.",
    },
    {
      question: "What will I gain from completing this learning path?",
      answer:
        "The professional outcome section describes the capabilities this learning path is designed to develop. The course sequence provides the structured learning experience through which those capabilities are developed.",
    },
    {
      question: "Is there a capstone project?",
      answer: path.capstone
        ? `Yes. The learning path includes a capstone project: ${path.capstone}`
        : "A capstone project has not been specified in the current learning path catalogue.",
    },
    {
      question: "Are prerequisites specified?",
      answer:
        "Formal entry prerequisites have not been specified in the current catalogue. Any recommended preparation or entry requirements should be confirmed in the relevant course information before enrolment.",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm text-slate-500"
          >
            <Link href="/" className="transition hover:text-slate-900">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/courses" className="transition hover:text-slate-900">
              Learning Paths
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="font-medium text-slate-900">{path.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="max-w-4xl">
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate-200">
                <GraduationCap className="h-4 w-4" />
                {path.category}
              </span>
              <span className="text-sm font-semibold text-slate-400">
                Learning Path {path.number}
              </span>
            </div>

            <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {path.title}
            </h1>

            {path.caption && (
              <p className="mt-6 max-w-3xl text-xl font-medium leading-8 text-slate-200">
                {path.caption}
              </p>
            )}

            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              {path.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#curriculum"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Explore Curriculum
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" />
                All Learning Paths
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview metrics */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-200 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-8">
          <div className="flex items-center gap-4 py-7 sm:pr-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm ring-1 ring-slate-200">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-950">
                {path.courses.length}
              </p>
              <p className="text-sm text-slate-500">Courses in this path</p>
            </div>
          </div>

          <div className="flex items-center gap-4 py-7 sm:px-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm ring-1 ring-slate-200">
              <Layers3 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-950">
                {path.number} / 08
              </p>
              <p className="text-sm text-slate-500">Learning path</p>
            </div>
          </div>

          <div className="flex items-center gap-4 py-7 sm:pl-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm ring-1 ring-slate-200">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-950">
                {path.capstone ? "Included" : "Not specified"}
              </p>
              <p className="text-sm text-slate-500">Capstone project</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
              About this learning path
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
              Develop professional engineering capabilities
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-600">
              {path.description}
            </p>
          </div>

          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm ring-1 ring-slate-200">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-950">
              Structured professional training
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Follow the course sequence to develop the knowledge and
              competencies associated with this professional learning path.
            </p>
            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                Curriculum structure
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-800">
                {path.courses.length} courses arranged in sequence
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Curriculum */}
      <section
        id="curriculum"
        className="scroll-mt-8 border-y border-slate-200 bg-slate-50"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
              Learning curriculum
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
              Course sequence
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              The following courses form the structured curriculum for this
              learning path. They are arranged in the intended learning order.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {path.courses.map((course, index) => (
              <article
                key={`${path.slug}-${index}`}
                className="flex gap-5 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-400"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-700">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                    Course {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-base font-semibold leading-7 text-slate-900">
                    {course}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Capstone */}
      {path.capstone && (
        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="grid lg:grid-cols-[280px_minmax(0,1fr)]">
              <div className="flex flex-col justify-center bg-slate-950 p-8 text-white lg:p-10">
                <Trophy className="h-8 w-8 text-slate-300" />
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Applied engineering
                </p>
                <h2 className="mt-3 text-2xl font-bold">Capstone Project</h2>
              </div>

              <div className="p-8 lg:p-12">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Final practical project
                </p>
                <h3 className="mt-4 text-2xl font-bold leading-snug text-slate-950">
                  {path.capstone}
                </h3>
                <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                  Apply the knowledge and competencies developed throughout the
                  learning path to the capstone project described above.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Professional outcome */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
              Professional outcome
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
              What you will be equipped to do
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-600">
              {path.outcome}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Develop professional engineering competencies",
              "Apply technical knowledge to practical work",
              "Build solutions using the technologies in the curriculum",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-slate-700" />
                <p className="text-sm font-medium leading-6 text-slate-700">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
            Frequently asked questions
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
            Learning path FAQs
          </h2>
        </div>

        <div className="mt-10 max-w-4xl divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold text-slate-900 marker:content-none">
                {faq.question}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition group-open:rotate-180">
                  <ChevronRight className="h-4 w-4 rotate-90" />
                </span>
              </summary>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Bottom navigation */}
      <section className="border-t border-slate-200 bg-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-12 sm:flex-row sm:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">
              Explore more
            </p>
            <h2 className="mt-3 text-2xl font-bold text-white">
              Discover other professional learning paths
            </h2>
          </div>

          <Link
            href="/courses"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            View All Learning Paths
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
