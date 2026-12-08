import Link from "next/link";
import {
  ArrowRight,
  Users,
  Building2,
  GraduationCap,
  Sparkles,
  MoveUpRight,
  UniversityIcon,
  Code2Icon,
} from "lucide-react";
import { CONST_COMPANY } from "@/config/company";

const learningOptions = [
  {
    number: "01",
    title: "Software Engineering Bootcamps",
    subtitle: "Build production-ready engineering skills.",
    description:
      "Develop comprehensive software engineering capabilities through intensive, instructor-led online bootcamps. Progress from programming and frontend development to backend engineering, database systems, enterprise application architecture, API development, cloud infrastructure and production deployment. Designed for aspiring engineers, young professionals and technology startup teams seeking practical, industry-relevant engineering expertise.",
    audience: "Young professionals and tech startups",
    href: "/academy/bootcamps",
    image: "/images/general/training/academy-bootcamps.jpg",
    icon: Code2Icon,
    action: "Explore engineering bootcamps",
  },
  {
    number: "02",
    title: "Workshops",
    subtitle: "Learn together. Grow together.",
    description:
      "Participate in open-enrolment, instructor-led workshops delivered as intensive two-week programmes on fixed scheduled dates, designed to develop practical skills, deepen technical knowledge and encourage collaborative learning among professionals from diverse organizations.",
    audience: "Individuals and professionals",
    href: "/academy/workshops",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=85",
    icon: Users,
    action: "Explore workshops",
  },
  {
    number: "03",
    title: "Institutional Training",
    subtitle: "Develop organisational capabilities.",
    description:
      "Access customised technical training and professional development programmes tailored to the needs of your staff. We agree on course content, delivery schedules and programme duration, ensuring relevant skills development while minimising disruption to normal operations.",
    audience: "Organisations and institutions",
    href: "/academy/institutions",
    image: "/images/general/training/academy-organizations.jpg",
    icon: Building2,
    action: "Explore institutional training",
  },
  {
    number: "04",
    title: "University & TVET Training",
    subtitle: "Advance academic and research capabilities.",
    description:
      "Develop advanced technical and computational skills through structured professional courses in Python, scientific computing, mathematical modelling, statistical computing, econometrics, research automation and scientific publishing.",
    audience: "Universities and TVET institutions",
    href: "/academy/tvet-university",
    image: "/images/general/training/stackfard-academy.png",
    icon: UniversityIcon,
    action: "Explore university & TVET courses",
  },
  // {
  //   number: "04",
  //   title: "Professional Packages",
  //   subtitle: "Build complete professional skill sets.",
  //   description:
  //     "Follow structured learning pathways that combine complementary courses into comprehensive professional development programmes, building practical capabilities from foundational to advanced levels.",
  //   audience: "Aspiring and advancing professionals",
  //   href: "/academy/packages",
  //   image: "/images/general/training/academy-package.jpg",
  //   icon: Layers3,
  //   action: "Explore learning packages",
  // },
];

export default function AcademyPage() {
  return (
    <main className="-m-5 md:-m-10 overflow-hidden bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      {/* ================================================== */}
      {/* HERO */}
      {/* ================================================== */}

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
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-white via-white/95 to-white/55 dark:from-slate-950 dark:via-slate-950/90 dark:to-slate-950/55" />

        {/* Bottom fade */}
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-white/90 via-transparent to-white/20 dark:from-slate-950/90 dark:via-transparent dark:to-slate-950/20" />

        {/* Decorative accents */}
        <div className="absolute -right-40 top-10 -z-10 h-96 w-96 rounded-full border border-blue-500/20 dark:border-blue-400/15" />
        <div className="absolute -right-20 top-28 -z-10 h-64 w-64 rounded-full border border-blue-500/20 dark:border-blue-400/15" />

        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-12">
          <div>
            <div className="max-w-4xl">
              {/* Academy badge */}
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 shadow-sm backdrop-blur-md dark:border-blue-400/20 dark:bg-slate-900/70 dark:text-blue-300">
                <Sparkles size={15} />
                {CONST_COMPANY.company.brandName} Academy
              </div>

              {/* Heading */}
              <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-slate-950 sm:text-6xl lg:text-[72px] dark:text-white">
                Learning that builds
                <span className="block text-blue-600 dark:text-blue-400">
                  professional capability.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-8 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg dark:text-slate-300">
                Develop practical expertise in programming, software
                engineering, data, artificial intelligence and cloud
                technologies through structured learning experiences designed
                for individuals, professionals and organisations.
              </p>

              {/* Key highlights */}
              <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-slate-300/80 pt-7 text-sm font-medium text-slate-700 dark:border-white/20 dark:text-slate-300">
                <span className="flex items-center gap-2.5">
                  <GraduationCap
                    size={18}
                    className="shrink-0 text-blue-600 dark:text-blue-400"
                  />
                  Professional skills development
                </span>

                <span className="flex items-center gap-2.5">
                  <Users
                    size={18}
                    className="shrink-0 text-blue-600 dark:text-blue-400"
                  />
                  Practical, collaborative learning
                </span>

                <span className="flex items-center gap-2.5">
                  <Building2
                    size={18}
                    className="shrink-0 text-blue-600 dark:text-blue-400"
                  />
                  Institutional capacity development
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================== */}
      {/* LEARNING PATHWAYS */}
      {/* ================================================== */}

      <section className="bg-white py-12 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Section heading */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
              <span className="h-px w-7 bg-current" />
              Learning pathways
              <span className="h-px w-7 bg-current" />
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
              Choose how you want to learn.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-400">
              Explore learning opportunities designed to develop individual
              expertise, advance professional careers and strengthen
              organisational capabilities.
            </p>
          </div>

          {/* Learning pathway cards */}
          <div className="mt-16 grid gap-7 sm:grid-cols-2 xl:grid-cols-2">
            {learningOptions.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.number}
                  href={item.href}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-2xl hover:shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900 dark:hover:border-blue-500/50 dark:hover:shadow-black/30"
                >
                  {/* IMAGE */}
                  <div className="relative h-72 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{
                        backgroundImage: `url('${item.image}')`,
                      }}
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/10 to-transparent" />

                    {/* Pathway icon */}
                    <div className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-white/15 text-white backdrop-blur-md">
                      <Icon size={22} />
                    </div>

                    {/* Pathway number */}
                    <div className="absolute bottom-4 left-4 text-base uppercase font-bold tracking-wider text-white/85">
                      {item.audience}
                    </div>

                    {/* Arrow */}
                    <div className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-gray/30 bg-gray/50 text-white backdrop-blur-md transition group-hover:border-blue-500 group-hover:bg-blue-600">
                      <MoveUpRight size={19} />
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    {/* Subtitle */}
                    <p className="-mt-2 text-[18px] font-medium text-slate-500 dark:text-slate-400">
                      {item.subtitle}
                    </p>

                    {/* Description */}
                    <p className="mt-5 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>

                    {/* Action */}
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-white/10">
                      <span className="text-sm font-semibold text-slate-900 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                        {item.action}
                      </span>

                      <ArrowRight
                        size={19}
                        className="text-blue-600 transition-transform group-hover:translate-x-2 dark:text-blue-400"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}