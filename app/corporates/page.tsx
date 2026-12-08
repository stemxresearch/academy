import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  GraduationCap,
  Landmark,
  HeartHandshake,
  Code2,
  Cloud,
  Database,
  BrainCircuit,
  CheckCircle2,
  Presentation,
  Laptop,
  Network,
  Target,
  Handshake,
  Layers3,
  CalendarDays,
  BookOpen,
  ShieldCheck,
  BriefcaseBusiness,
} from "lucide-react";

import HeroSection from "@/components/Sections/AcademyHeroSection";

const audiences = [
  {
    number: "01",
    title: "Corporates & Enterprises",
    description:
      "Strengthen technical teams, modernise engineering capabilities and develop the skills required to deliver reliable digital products.",
    examples: [
      "Software and technology teams",
      "Machine learning and AI initiatives",
      "Data and analytics departments",
      "Cloud and infrastructure teams",
    ],
    icon: Building2,
    featured: true,
  },
  {
    number: "02",
    title: "Universities & TVETs",
    description:
      "Empower lecturers with modern computational, analytical and modelling skills to enhance teaching, strengthen practical instruction and equip students with competencies relevant to contemporary scientific, and engineering disciplines.",
    examples: [
      "Statistical Analysis and Modelling",
      "Machine Learning and AI",
      "Numerical and Scientific Computing",
      "Modelling and Simulation",
    ],
    icon: GraduationCap,
  },
  {
    number: "03",
    title: "Government & Public Institutions",
    description:
      "Strengthen public-sector technical capabilities through professional training in software engineering, data analysis, business intelligence and artificial intelligence. Equip personnel with practical skills to develop software systems, analyse data, generate insights and support digital government initiatives.",
    examples: [
      "Software Development and Systems Engineering",
      "Data Analysis and Statistical Modelling",
      "Business Intelligence and Dashboard Development",
      "Artificial Intelligence and Machine Learning",
    ],
    icon: Landmark,
  },
  {
    number: "04",
    title: "NGOs & Development Organisations",
    description:
      "Develop organisational capabilities in data management, statistical analysis, monitoring and evaluation, impact assessment and digital systems to strengthen programme implementation, research and evidence-based decision-making.",
    examples: [
      "Digital Data Collection and Management Systems",
      "Monitoring, Evaluation and Impact Assessment",
      "Business Intelligence and Dashboard Development",
      "Quantitative Research and Predictive Analytics",
    ],
    icon: HeartHandshake,
  },
];

const disciplines = [
  {
    number: "01",
    title: "Software Engineering",
    description:
      "Design, build, test and maintain production-ready software applications, APIs and digital platforms.",
    icon: Code2,
    topics: ["Frontend & backend", "API engineering", "Software architecture"],
  },
  {
    number: "02",
    title: "Cloud Engineering",
    description:
      "Develop the capabilities to deploy, operate, secure and scale modern applications and cloud infrastructure.",
    icon: Cloud,
    topics: [
      "Cloud infrastructure",
      "DevOps & automation",
      "Platform engineering",
    ],
  },
  {
    number: "03",
    title: "Data Engineering & Analytics",
    description:
      "Build practical capabilities in data management, analytical modelling, business intelligence and data platforms.",
    icon: Database,
    topics: ["Data engineering", "Statistical computing", "BI & dashboards"],
  },
  {
    number: "04",
    title: "AI Engineering",
    description:
      "Develop and integrate intelligent applications using modern artificial intelligence and machine learning technologies.",
    icon: BrainCircuit,
    topics: [
      "Machine learning",
      "AI application development",
      "AI integration",
    ],
  },
];

const corporateCourses = [
  {
    ...disciplines[0],
    courses: [
      "HTML5 and CSS3 for Modern Web Development",
      "JavaScript Programming for Modern Web Development",
      "Building Type-Safe Applications with TypeScript",
      "React Application Engineering",
      "Next.js Application Engineering",
      "Python Programming for Software Engineering",
      "High-Performance API Engineering with Python and FastAPI",
      "Professional SQL Programming with PostgreSQL",
    ],
  },
  {
    ...disciplines[1],
    courses: [
      "Containerisation with Docker",
      "Cloud Infrastructure and Deployment",
      "CI/CD and DevOps Engineering",
      "Kubernetes and Container Orchestration",
    ],
  },
  {
    ...disciplines[2],
    courses: [
      "Python Programming for Data Analytics",
      "R Programming for Data Analytics",
      "Data Preparation and Analysis with Pandas",
      "Exploratory Data Analysis and Statistical Computing with R",
      "Applied Statistical Analysis and Predictive Modelling",
      "Business Intelligence and Dashboard Engineering with Power BI",
      "Automated Reporting with Python and Quarto",
      "Reproducible Research and Automated Reporting with R and Quarto",
    ],
  },
  {
    ...disciplines[3],
    courses: [
      "Python Programming for Machine Learning",
      "Machine Learning Fundamentals",
      "Applied Machine Learning and Predictive Modelling",
      "Deep Learning Fundamentals",
      "Building AI-Powered Applications",
      "Integrating AI Models into Software Applications",
    ],
  },
];

const engagementTypes = [
  {
    number: "01",
    title: "Institutional Workshops",
    description:
      "Focused instructor-led workshops designed to address specific technical subjects, tools and organisational skills gaps.",
    icon: Presentation,
  },
  {
    number: "02",
    title: "Professional Training Programmes",
    description:
      "Structured programmes that develop practical engineering capabilities across teams and professional levels.",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "University & Graduate Programmes",
    description:
      "Programmes equipping university and TVET lecturers with modern computational, analytical and tech skills for practical, industry-relevant teaching.",
    icon: GraduationCap,
  },
  {
    number: "04",
    title: "Customised Training Engagements",
    description:
      "Tailored training designed around your organisation's technology stack, strategic objectives, operational needs and technical capability requirements.",
    icon: Target,
  },
];

const deliveryOptions = [
  {
    title: "On-Site",
    description:
      "Instructor-led training delivered at your organisation's premises, our training facilities or an agreed venue.",
    icon: Building2,
  },
  {
    title: "Live Online",
    description:
      "Interactive instructor-led sessions delivered remotely to distributed teams.",
    icon: Laptop,
  },
  {
    title: "Blended",
    description:
      "A combination of classroom or online instruction, guided exercises and independent learning.",
    icon: Network,
  },
];

const advantages = [
  "Training aligned with organisational objectives and technical requirements",
  "Practical instruction built around real engineering workflows",
  "Customised content, technologies and programme structures",
  "Flexible schedules and delivery arrangements",
  "Programmes suitable for different professional experience levels",
  "Experienced instructors with practical technical expertise",
  "Hands-on exercises, projects and competency assessments",
  "Certificates of completion where applicable",
];

const process = [
  {
    number: "01",
    title: "Initial Consultation",
    description:
      "We discuss your objectives, target participants, existing capabilities and desired training outcomes.",
    icon: Handshake,
  },
  {
    number: "02",
    title: "Programme Development",
    description:
      "We define the curriculum, learning outcomes, delivery model, schedule and engagement structure.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Training Delivery",
    description:
      "Our instructors deliver structured, practical training supported by exercises and applied learning.",
    icon: Presentation,
  },
  {
    number: "04",
    title: "Evaluation & Completion",
    description:
      "We assess learning outcomes, review programme delivery and complete the engagement.",
    icon: CheckCircle2,
  },
];

export default function CorporatePage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900 dark:bg-[#080d18] dark:text-white">
      {/* HERO */}
      <HeroSection
        image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2200&q=90"
        imagePosition="center 25%"
        variant="right"
      >
        <div>
          <div className="max-w-4xl">
            {/* Hero badge */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 shadow-sm backdrop-blur-md dark:border-blue-400/20 dark:bg-slate-900/70 dark:text-blue-300">
              <Handshake className="h-4 w-4" />
              Institutional Partnerships
            </div>

            {/* Hero heading */}
            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
              Professional Engineering Training for Corporates{" "}
              <span className="block text-blue-600 dark:text-blue-300">
                Organisations & Institutions.
              </span>
            </h1>

            {/* Hero description */}
            <p className="mt-7 max-w-3xl text-base leading-8 text-slate-700 dark:text-slate-300 sm:text-lg">
              Develop the technical capabilities your organisation needs to
              design, build, deploy and manage modern technology solutions.
              Practical, instructor-led training across software, cloud, data
              and artificial intelligence engineering.
            </p>

            {/* Hero actions */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact?type=institutional-partnership"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#ed791c] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#d96910]"
              >
                Discuss an Institutional Partnership
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-slate-300 bg-white/60 px-7 py-3 text-sm font-semibold text-slate-800 backdrop-blur-sm transition hover:border-blue-300 hover:bg-white/80 dark:border-white/25 dark:bg-slate-900/40 dark:text-white dark:hover:border-white/40 dark:hover:bg-white/10"
              >
                Explore Our Courses
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Hero audience highlights */}
          <div className="mt-16 grid gap-4 border-t border-slate-300/80 pt-8 dark:border-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Corporates & Enterprises",
              "Universities & TVETs",
              "Government Institutions",
              "NGOs & Development Organisations",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-300" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </HeroSection>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
              Corporate learning
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Engineering skills that translate into organisational capability.
            </h2>
          </div>

          <div className="lg:pt-2">
            <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
              STACKGINEER Academy partners with organisations and institutions
              to develop practical technology skills through structured
              professional training. Our programmes are designed to help
              participants apply what they learn to real projects, systems and
              organisational challenges.
            </p>
            <p className="mt-5 leading-8 text-slate-600 dark:text-slate-400">
              We work with organisations to strengthen technical teams, prepare
              graduates for professional practice and build institutional
              capabilities through tailored training programmes aligned with
              their strategic objectives, skills requirements and operational
              needs.
            </p>
          </div>
        </div>
      </section>

      {/* AUDIENCES */}
      <section className="bg-slate-50 py-20 dark:bg-[#0d1625] lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                Who we work with
              </p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                Training designed for different organisational needs.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-slate-600 dark:text-slate-400">
              We work with organisations at different stages of technology
              adoption, helping them strengthen the people and capabilities
              behind their digital initiatives.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {audiences.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className={`group relative overflow-hidden rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 sm:p-9 ${
                    item.featured
                      ? "border-blue-900 bg-[#0c1d35] text-white shadow-xl shadow-blue-950/10"
                      : "border-slate-200 bg-white dark:border-white/10 dark:bg-[#111e30]"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`rounded-xl p-3 ${
                        item.featured
                          ? "bg-blue-400/15 text-blue-300"
                          : "bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`text-sm font-semibold ${
                        item.featured
                          ? "text-blue-300"
                          : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>

                  <p
                    className={`mt-3 max-w-xl text-sm leading-7 ${
                      item.featured
                        ? "text-slate-300"
                        : "text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {item.description}
                  </p>

                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {item.examples.map((example) => (
                      <div
                        key={example}
                        className={`flex items-start gap-2 text-sm ${
                          item.featured
                            ? "text-slate-300"
                            : "text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                        {example}
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CORPORATE TRAINING COURSES */}
      <section className="bg-white py-20 dark:bg-[#080d18] lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                Corporate training courses
              </p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                Professional courses across four engineering disciplines.
              </h2>
            </div>

            <div className="max-w-md">
              <p className="leading-7 text-slate-600 dark:text-slate-400">
                Explore our technical training areas and selected courses.
                Programmes can be combined or customised to meet your
                organisation's technical requirements and learning objectives.
              </p>

              <Link
                href="/courses"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-300 dark:hover:text-blue-200"
              >
                Explore the full course catalogue
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {corporateCourses.map((discipline) => {
              const Icon = discipline.icon;

              return (
                <article
                  key={discipline.number}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/10 dark:bg-[#111e30] dark:hover:border-blue-400/30 sm:p-9"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300">
                      <Icon className="h-6 w-6" />
                    </div>

                    <span className="text-sm font-semibold text-slate-400 dark:text-slate-500">
                      {discipline.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight">
                    {discipline.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {discipline.description}
                  </p>

                  <div className="mt-7 border-t border-slate-200 pt-6 dark:border-white/10">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      Selected courses
                    </p>

                    <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                      {discipline.courses.map((course) => (
                        <li
                          key={course}
                          className="flex items-start gap-2.5 text-sm leading-6 text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-500 dark:text-blue-400" />
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/courses"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition group-hover:gap-3 dark:text-blue-300"
                  >
                    View courses
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT TYPES */}
      <section className="relative overflow-hidden bg-[#071426] py-20 text-white lg:py-28">
        <div className="absolute -right-48 top-0 h-137.5 w-137.5 rounded-full border border-white/5" />
        <div className="absolute -right-24 top-24 h-87.5 w-87.5 rounded-full border border-white/5" />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
                Institutional training solutions
              </p>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                The right training structure for your objectives.
              </h2>
              <p className="mt-6 leading-8 text-slate-300">
                Organisations have different learning needs, timelines and
                resource requirements. We provide several engagement structures
                that can be adapted to your objectives and participants.
              </p>

              <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-center gap-3">
                  <BriefcaseBusiness className="h-5 w-5 text-orange-400" />
                  <p className="font-semibold">Need a tailored programme?</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  We can work with your team to define the scope, content and
                  delivery structure for a customised engagement.
                </p>
                <Link
                  href="/contact?type=institutional-partnership"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-white"
                >
                  Discuss your requirements
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {engagementTypes.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.number}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-blue-300/40 hover:bg-white/8 sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-6 w-6 text-blue-300" />
                      <span className="text-xs font-semibold tracking-widest text-slate-500">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY MODELS */}
      <section className="border-b border-slate-200 bg-white py-16 dark:border-white/10 dark:bg-[#0b1422] lg:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                Flexible delivery
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                Training that works with your organisation.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-7 text-slate-600 dark:text-slate-400">
              Choose a delivery model that suits your teams, location, schedules
              and training objectives.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {deliveryOptions.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-xl border border-slate-200 p-6 dark:border-white/10"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY STACKGINEER */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:px-12">
          <div className="relative min-h-105 overflow-hidden rounded-2xl bg-[#0b1d34] p-8 text-white sm:p-10">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85')",
              }}
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#071426] via-[#071426]/70 to-[#071426]/20" />

            <div className="relative flex h-full min-h-85 flex-col justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white">
                <ShieldCheck className="h-7 w-7" />
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
                  STACKGINEER Academy
                </p>
                <h2 className="mt-5 max-w-md text-3xl font-semibold leading-tight sm:text-4xl">
                  Professional development grounded in engineering practice.
                </h2>
                <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
                  Our approach prioritises practical understanding, technical
                  competence and the ability to apply engineering knowledge
                  beyond the classroom.
                </p>
              </div>

              <div className="mt-10 flex items-center gap-3 border-t border-white/15 pt-6 text-sm text-slate-300">
                <CalendarDays className="h-4 w-4 text-orange-400" />
                Structured around your training objectives
              </div>
            </div>
          </div>

          <div className="lg:py-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
              Why STACKGINEER Academy
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              More than training. Practical capability development.
            </h2>
            <p className="mt-6 leading-8 text-slate-600 dark:text-slate-400">
              We focus on helping participants develop skills they can apply in
              professional environments. Our programmes combine structured
              instruction with practical exercises, relevant tools and
              real-world engineering concepts.
            </p>

            <div className="mt-9 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {advantages.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
                  <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-slate-50 py-20 dark:bg-[#0d1625] lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
              How we work
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              From training requirements to measurable learning outcomes.
            </h2>
            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-400">
              A structured engagement process helps ensure that every programme
              is aligned with your organisation's objectives.
            </p>
          </div>

          <div className="relative mt-16 grid gap-8 md:grid-cols-4 md:gap-5">
            <div className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-slate-300 dark:bg-white/15 md:block" />

            {process.map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.number} className="relative">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200 bg-white text-blue-700 shadow-sm dark:border-blue-400/20 dark:bg-[#14243a] dark:text-blue-300">
                    <Icon className="h-6 w-6" />
                  </div>

                  <p className="mt-7 text-xs font-semibold tracking-[0.2em] text-blue-600 dark:text-blue-400">
                    STEP {item.number}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#071426] py-20 text-white lg:py-28">
        <div className="absolute -right-32 -top-40 h-137.5 w-137.5 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-48 -left-32 h-125 w-125 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-10 px-6 sm:px-10 lg:flex-row lg:items-center lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Start a conversation
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Let's develop your organisation's engineering capabilities.
            </h2>
            <p className="mt-6 max-w-2xl leading-8 text-slate-300">
              Tell us about your team, training objectives and technical
              requirements. We will work with you to develop an appropriate
              training programme.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/contact?type=institutional-partnership"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-orange-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-950/20 transition hover:bg-orange-600"
            >
              Discuss Your Requirements
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-4 text-center text-xs text-slate-400">
              Corporate & institutional enquiries
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}