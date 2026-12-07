
import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock3,
  GraduationCap,
  Layers3,
  Mail,
  Target,
  Trophy,
} from "lucide-react";
import { getLearningPath, learningPaths } from "../_data/course-paths";
import { getCourseDetail } from "../_data/course-catalog";
import CourseCurriculum from "../_components/course-curriculum";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return learningPaths.map((path) => ({ slug: path.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = getLearningPath(slug);

  if (!path) return { title: "Learning Path Not Found" };

  return {
    title: `${path.title} | Professional Learning Paths`,
    description: path.description,
    openGraph: {
      title: path.title,
      description: path.description,
      images: [path.heroImage],
    },
  };
}

export default function LearningPathPage({ params }: PageProps) {
  return (
    <Suspense fallback={<LearningPathLoading />}>
      <LearningPathContent params={params} />
    </Suspense>
  );
}

async function LearningPathContent({ params }: PageProps) {
  const { slug } = await params;
  const path = getLearningPath(slug);

  if (!path) notFound();

  const curriculumCourses = path.courses.map((title) => ({
    title,
    ...getCourseDetail(title),
  }));

  const faqs = [
    {
      question: "What is included in this learning path?",
      answer: `This learning path consists of ${path.courses.length} structured courses covering the subject areas outlined in the curriculum. It is designed to progressively develop professional engineering competencies.`,
    },
    {
      question: "How long does the programme take?",
      answer: `The demonstration programme duration is ${path.details.duration}, with approximately ${path.details.hours} of learning.`,
    },
    {
      question: "When does the next programme begin?",
      answer: `The demonstration start date is ${path.details.start}. Please contact the academy to confirm the actual intake schedule.`,
    },
    {
      question: "What is the programme fee?",
      answer: `The demonstration programme fee is ${path.details.fee}. Confirm the actual tuition fee and payment arrangements with the academy before registering.`,
    },
    {
      question: "Are there prerequisites?",
      answer:
        "Formal entry prerequisites have not yet been specified in this programme catalogue. Please contact the academy for the applicable entry requirements.",
    },
    {
      question: "Who delivers the training?",
      answer:
        "The programme is delivered by trainers assigned to individual courses. Their profiles and course responsibilities are presented in the programme faculty section. The profiles currently shown are demonstration profiles.",
    },
    {
      question: "Is there a capstone project?",
      answer: path.capstone
        ? `Yes. The programme includes a capstone project: ${path.capstone}`
        : "A capstone project has not been specified for this learning path.",
    },
    {
      question: "How can I register or request more information?",
      answer:
        "Use the Register for Programme or Request Programme Information links on this page to proceed.",
    },
  ];

  const programmeFacts = [
    {
      label: "Programme starts",
      value: path.details.start,
      Icon: GraduationCap,
    },
    { label: "Duration", value: path.details.duration, Icon: Clock3 },
    { label: "Learning hours", value: path.details.hours, Icon: BookOpen },
    { label: "Programme fee", value: path.details.fee, Icon: Target },
    {
      label: "Courses",
      value: `${path.courses.length} courses`,
      Icon: Layers3,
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
            <Link
              href="/learning-paths"
              className="transition hover:text-slate-900"
            >
              Learning Paths
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="font-medium text-slate-900">{path.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero with background image */}
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <Image
          src={path.heroImage}
          alt=""
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover object-center"
          unoptimized
        />
        <div className="absolute inset-0 -z-10 bg-slate-950/80" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-4xl">
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate-200">
                <GraduationCap className="h-4 w-4" /> {path.category}
              </span>
              <span className="text-sm font-semibold text-slate-300">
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
              <Link
                href={path.details.registration}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Register Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={path.details.inquiry}
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Mail className="h-4 w-4" /> Make an Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Programme details */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg sm:grid-cols-2 lg:grid-cols-5">
          {programmeFacts.map(({ label, value, Icon }) => (
            <div
              key={label}
              className="flex items-start gap-3 border-b border-slate-200 p-5 last:border-b-0 sm:border-r sm:last:border-r-0 lg:border-b-0"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <p className="mt-1 text-sm font-bold text-slate-950">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About the programme */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
              About this learning path
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
              Develop professional engineering capabilities
            </h2>
            <p className="mt-6 text-base leading-6 text-slate-600">
              {path.description}
            </p>

            <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-5">
              <h3 className="font-semibold text-amber-950">
                Important: This Learning Path Requires Serious Commitment
              </h3>

              <p className="mt-2 text-sm leading-6 text-amber-900">
                This learning path, like all STACKGINEER professional learning
                paths, requires serious dedication, discipline, consistency and
                a genuine commitment to developing professional skills. It is
                rigorous and practical, and learners should be prepared to
                invest substantial time and effort in learning, practising and
                building real-world projects.
              </p>

              <p className="mt-3 text-sm font-semibold text-amber-950">
                This learning path is NOT suitable for individuals who:
              </p>

              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-amber-900">
                <li>
                  Are unwilling to dedicate sufficient time and effort to
                  learning.
                </li>
                <li className="font-semibold italic">
                  Are primarily interested in obtaining certificates rather
                  than acquiring practical skills.
                </li>
                <li>
                  Are unwilling to work through challenging concepts and
                  technical problems.
                </li>
                <li>
                  Expect shortcuts instead of engaging in hands-on exercises
                  and projects.
                </li>
                <li>
                  Are unwilling to take responsibility for their own learning
                  and professional development.
                </li>
              </ul>

              <p className="mt-3 text-sm leading-6 text-amber-950">
                At STACKGINEER Academy, the objective is not simply to complete
                courses or collect certificates. It is to develop the
                knowledge, technical competence and practical experience
                required to engineer real-world solutions.
              </p>
            </div>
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

      {/* Course curriculum */}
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
          <CourseCurriculum courses={curriculumCourses} />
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
                  Apply the knowledge and competencies developed throughout
                  the learning path to the capstone project described above.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Trainers */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
            Programme faculty
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
            Learn from experienced engineering professionals
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Meet the trainers assigned to the courses in this learning path
            and explore the subjects they handle.
          </p>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {path.trainers.map((trainer) => (
            <article
              key={trainer.slug}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="grid sm:grid-cols-[190px_minmax(0,1fr)]">
                <div className="relative min-h-57.5 bg-slate-100">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 190px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-950">
                    {trainer.name}
                  </h3>
                  <div className="mt-4 text-sm leading-7 text-slate-600">
                    {trainer.bio}
                  </div>
                  <Link
                    href={trainer.linkToFullProfile}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition hover:text-slate-600"
                  >
                    View Full Profile <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="border-t border-slate-200 bg-slate-50 p-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-600">
                  Courses handled
                </h4>
                <ul className="mt-4 space-y-3">
                  {trainer.courses.map((course) => (
                    <li
                      key={course}
                      className="flex items-start gap-2 text-sm leading-6 text-slate-700"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-slate-500" />
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Professional outcomes */}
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

      {/* Illustrative company logos */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
              Career destinations
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
              Where our learners work
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Illustrative organisations associated with technology and
              engineering careers.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {path.companies.map((company) => (
              <div
                key={company.name}
                className="flex min-h-24 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <span
                  className="text-lg font-bold tracking-tight"
                  style={{ color: company.foreground }}
                >
                  {company.initials}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">
            Demonstration company names only. These do not represent verified
            employers or alumni affiliations.
          </p>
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

      {/* Registration CTA */}
      <section className="border-t border-slate-200 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-6 py-16 lg:flex-row lg:items-center lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
              Begin your engineering journey
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to develop your professional engineering capabilities?
            </h2>
            <p className="mt-5 leading-7 text-slate-300">
              Explore the programme, review the curriculum and take the next
              step towards developing industry-relevant engineering
              competencies.
            </p>
            <div className="mt-6 space-y-2 text-sm text-slate-300">
              <p>
                <span className="font-semibold text-white">Starts:</span>{" "}
                {path.details.start}
              </p>
              <p>
                <span className="font-semibold text-white">Duration:</span>{" "}
                {path.details.duration}
              </p>
              <p>
                <span className="font-semibold text-white">Programme fee:</span>{" "}
                {path.details.fee}
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-64">
            <Link
              href={path.details.registration}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-4 text-sm font-bold text-slate-950 transition hover:bg-slate-200"
            >
              Register for Programme <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={path.details.inquiry}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Request Programme Information
            </Link>
            <Link
              href="/learning-paths"
              className="mt-2 inline-flex items-center justify-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Explore Other Learning Paths
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function LearningPathLoading() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Breadcrumb placeholder */}
      <div className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <div className="h-4 w-64 animate-pulse rounded bg-slate-200" />
        </div>
      </div>

      {/* Hero placeholder */}
      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-4xl animate-pulse space-y-6">
            <div className="h-8 w-40 rounded-full bg-white/10" />
            <div className="h-12 w-3/4 rounded bg-white/10" />
            <div className="h-5 w-2/3 rounded bg-white/10" />
            <div className="h-5 w-1/2 rounded bg-white/10" />
            <div className="flex gap-4 pt-4">
              <div className="h-12 w-36 rounded-lg bg-white/10" />
              <div className="h-12 w-36 rounded-lg bg-white/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Content placeholders */}
      <div className="mx-auto max-w-7xl space-y-12 px-6 py-12 lg:px-8">
        <div className="h-28 animate-pulse rounded-2xl bg-slate-100" />
        <div className="h-64 animate-pulse rounded-2xl bg-slate-100" />
        <div className="h-96 animate-pulse rounded-2xl bg-slate-100" />
        <div className="h-64 animate-pulse rounded-2xl bg-slate-100" />
      </div>
    </main>
  );
}