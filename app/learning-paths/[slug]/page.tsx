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
import HeroSection from "@/components/Sections/AcademyHeroSection";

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
    <main className="min-h-screen w-full overflow-x-clip bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
          >
            <Link
              href="/"
              className="transition hover:text-slate-900 dark:hover:text-white"
            >
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link
              href="/learning-paths"
              className="transition hover:text-slate-900 dark:hover:text-white"
            >
              Learning Paths
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="font-medium text-slate-900 dark:text-white">
              {path.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Hero with background image */}
      <HeroSection
        image={path.heroImage}
        imagePosition="center 25%"
        variant="right"
      >
        <div>
          <div className="max-w-4xl">
            {/* Category badge */}
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate-700 dark:border-white/20 dark:bg-white/10 dark:text-slate-200">
                <GraduationCap className="h-4 w-4" /> {path.category}
              </span>
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                Learning Path {path.number}
              </span>
            </div>

            {/* Title */}
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {path.title}
            </h1>

            {/* Caption */}
            {path.caption && (
              <p className="mt-6 max-w-3xl text-xl font-medium leading-8 text-slate-700 dark:text-slate-200">
                {path.caption}
              </p>
            )}

            {/* Description */}
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300">
              {path.description}
            </p>

            {/* Actions */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href={path.details.registration}
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                Register Now <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href={path.details.inquiry}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-8 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-white/40 dark:text-white dark:hover:bg-white/10"
              >
                <Mail className="h-4 w-4" /> Make an Inquiry
              </Link>
            </div>
          </div>
        </div>
      </HeroSection>

      {/* Programme details - FULL VIEWPORT WIDTH */}
      <section className="relative left-1/2 z-10 w-screen max-w-none -translate-x-1/2 bg-linear-to-r from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-950 dark:to-blue-950/40">
        <div className="grid w-full grid-cols-2 overflow-hidden border-y border-slate-200/80 bg-linear-to-r from-white via-slate-50 to-blue-50 shadow-lg dark:border-slate-700/80 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950/40 sm:grid-cols-2 lg:grid-cols-5">
          {programmeFacts.map(({ label, value, Icon }, index) => (
            <div
              key={label}
              className={`flex items-center gap-4 p-5 sm:p-6 ${
                index !== programmeFacts.length - 1
                  ? "border-0 border-slate-200 dark:border-slate-700 sm:border-r"
                  : ""
              } ${index === programmeFacts.length - 1 ? "border-b-0" : ""} ${
                index === 1 ? "sm:border-r-0 lg:border-r" : ""
              } ${index === 3 ? "sm:border-r-0 lg:border-r" : ""} ${
                index === 4 ? "lg:border-r-0" : ""
              }`}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
                <Icon className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {label}
                </p>
                <p className="mt-1 text-sm font-bold text-slate-950 dark:text-white">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About the programme */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              About this learning path
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Develop professional engineering capabilities
            </h2>

            <p className="mt-6 text-base leading-7 text-slate-600 dark:text-slate-300">
              {path.description}
            </p>

            <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
              <h3 className="font-semibold text-amber-950 dark:text-amber-200">
                Important: This Learning Path Requires Serious Commitment
              </h3>

              <p className="mt-2 text-sm leading-6 text-amber-900 dark:text-amber-100/80">
                This learning path, like all STACKGINEER professional learning
                paths, requires serious dedication, discipline, consistency and
                a genuine commitment to developing professional skills. It is
                rigorous and practical, and learners should be prepared to
                invest substantial time and effort in learning, practising and
                building real-world projects.
              </p>

              <p className="mt-3 text-sm font-semibold text-amber-950 dark:text-amber-200">
                This learning path is NOT suitable for individuals who:
              </p>

              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-amber-900 dark:text-amber-100/80">
                <li>
                  Are unwilling to dedicate sufficient time and effort to
                  learning.
                </li>
                <li className="font-semibold italic">
                  Are primarily interested in obtaining certificates rather than
                  acquiring practical skills.
                </li>
                <li>
                  Are unwilling to work through challenging concepts and
                  technical problems.
                </li>
                <li>
                  Expect shortcuts instead of engaging in hands-on exercises and
                  projects.
                </li>
                <li>
                  Are unwilling to take responsibility for their own learning
                  and professional development.
                </li>
              </ul>

              <p className="mt-3 text-sm leading-6 text-amber-950 dark:text-amber-100/90">
                At STACKGINEER Academy, the objective is not simply to complete
                courses or collect certificates. It is to develop the knowledge,
                technical competence and practical experience required to
                engineer real-world solutions.
              </p>
            </div>
          </div>

          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
              <GraduationCap className="h-5 w-5" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-950 dark:text-white">
              Structured professional training
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              Follow the course sequence to develop the knowledge and
              competencies associated with this professional learning path.
            </p>

            <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-700">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                Curriculum structure
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {path.courses.length} courses arranged in sequence
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Prerequisite Courses */}
      {path.prerequisites?.length > 0 && (
        <section className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-20">
              {/* Introduction - Left */}
              <div className="max-w-xl">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Entry requirement{path.prerequisites?.length == 1 ? "" : "s"}
                </p>

                <div>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {path.title === "Software Development Tools"
                      ? `Entry Requirement${path.prerequisites?.length == 1 ? "" : "s"}`
                      : `Prerequisite Course${path.prerequisites?.length == 1 ? "" : "s"}`}
                  </h2>

                  <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                    {path.title === "Software Development Tools"
                      ? `Learners should possess the following foundational technical knowledge, personal attributes and professional skills before beginning this learning path.`
                      : `Learners are expected to have completed the following course${path.prerequisites?.length == 1 ? "" : "s"} or possess equivalent knowledge and skills before beginning this learning path.`}
                  </p>

                  <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
                    <p className="text-sm font-bold text-amber-900 dark:text-amber-300">
                      Mandatory Requirement
                    </p>
                    <p className="mt-2 text-sm leading-6 text-amber-800 dark:text-amber-200">
                      {path.title === "Software Development Tools"
                        ? `Learners must satisfy these entry requirement${path.prerequisites?.length == 1 ? "" : "s"} before enrolling in this learning path.`
                        : `Learners must complete these prerequisite course${path.prerequisites?.length == 1 ? "" : "s"} or demonstrate equivalent knowledge and competence before enrolling in this learning path.`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Prerequisite Courses - Right */}
              <div className="space-y-3">
                {path.prerequisites.map((course, index) => (
                  <div
                    key={course}
                    className="flex items-start gap-4 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-700 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <p className="pt-1 leading-6 text-slate-900 dark:text-white">
                      {course}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Course curriculum */}
      <section
        id="curriculum"
        className="scroll-mt-8 border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Learning curriculum
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Course sequence
            </h2>

            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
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
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="grid lg:grid-cols-[280px_minmax(0,1fr)]">
              <div className="flex flex-col justify-center bg-slate-950 p-8 text-white lg:p-10">
                <Trophy className="h-8 w-8 text-slate-300" />
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Applied engineering
                </p>
                <h2 className="mt-3 text-2xl font-bold">Capstone Project</h2>
              </div>

              <div className="p-8 lg:p-12">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                  Final practical project
                </p>

                <h3 className="mt-4 text-xl leading-snug text-slate-950 dark:text-white">
                  {path.capstone}
                </h3>

                <p className="mt-4 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
                  Apply the knowledge and competencies developed throughout the
                  learning path to the capstone project described above.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Trainers */}
      <section className="mx-auto max-w-7xl border-t border-t-slate-200 dark:border-t dark:border-t-slate-800 px-6 py-16 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
            Programme faculty
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
            Learn from experienced engineering professionals
          </h2>

          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            Meet the trainers assigned to the courses in this learning path and
            explore the subjects they handle.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {path.trainers.map((trainer) => (
            <article
              key={trainer.slug}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="grid sm:grid-cols-[190px_minmax(0,1fr)]">
                <div className="relative min-h-57.5 bg-slate-100 dark:bg-slate-800">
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
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                    {trainer.name}
                  </h3>

                  <div className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {trainer.bio}
                  </div>

                  <Link
                    href={trainer.linkToFullProfile}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition hover:text-slate-600 dark:text-slate-100 dark:hover:text-slate-300"
                  >
                    View Full Profile <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="border-t border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950/50">
                <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400">
                  Courses handled
                </h4>

                <ul className="mt-4 space-y-3">
                  {trainer.courses.map((course) => (
                    <li
                      key={course}
                      className="flex items-start gap-2 text-sm leading-6 text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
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
      <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Professional outcome
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              What you will be equipped to do
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-300">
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
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-700 dark:text-green-300" />
                <p className="text-sm font-medium leading-6 text-slate-700 dark:text-slate-300">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Illustrative company logos */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Career destinations
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Where our learners work
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {path.companies.map((company) => (
              <div
                key={company.name}
                className="flex items-center justify-center rounded-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <Image
                  src={company.image}
                  alt={`${company.name} logo`}
                  width={140}
                  height={48}
                  className="w-auto max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
            Frequently asked questions
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
            Learning path FAQs
          </h2>
        </div>

        <div className="mt-10 max-w-4xl divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold text-slate-900 marker:content-none dark:text-slate-100">
                {faq.question}

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition group-open:rotate-180 dark:border-slate-700 dark:text-slate-400">
                  <ChevronRight className="h-4 w-4 rotate-90" />
                </span>
              </summary>

              <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Registration CTA */}
      <section className="border-t border-slate-200 bg-slate-950 dark:border-slate-800 dark:bg-black">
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
    <main className="min-h-screen w-full overflow-x-clip bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Breadcrumb placeholder */}
      <div className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <div className="h-4 w-64 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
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
        <div className="h-28 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-900" />
        <div className="h-64 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-900" />
        <div className="h-96 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-900" />
        <div className="h-64 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-900" />
      </div>
    </main>
  );
}
