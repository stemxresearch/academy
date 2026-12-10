import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  GraduationCap,
  Landmark,
  HeartHandshake,
  Users,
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
} from "lucide-react";
import HeroSection from "@/components/Sections/AcademyHeroSection";
import { CONST_COMPANY } from "@/config/company";

const audiences = [
  {
    number: "01",
    icon: Building2,
    title: "Corporates & Enterprises",
    description:
      "Strengthen your organisation's technical capabilities through structured professional development programmes for employees, software development teams and technical departments.",
    services: [
      "Employee technical upskilling",
      "Software engineering team development",
      "Cloud and infrastructure training",
      "Data and AI skills development",
      "Customised corporate workshops",
    ],
  },
  {
    number: "02",
    icon: GraduationCap,
    title: "Universities & TVETs",
    description:
      "Bridge the gap between academic learning and professional engineering practice through practical, industry-oriented training for students, graduates, lecturers and technical staff.",
    services: [
      "Student professional development",
      "Industry-oriented technical workshops",
      "Practical software engineering programmes",
      "Graduate employability training",
      "Faculty and technical staff development",
    ],
  },
  {
    number: "03",
    icon: Landmark,
    title: "Government & Public Institutions",
    description:
      "Develop institutional technical capacity through professional training in software development, digital technologies, data management and modern infrastructure.",
    services: [
      "Technical workforce development",
      "Digital transformation skills",
      "Data management and analytics",
      "Software and systems development",
      "ICT professional development",
    ],
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "NGOs & Development Organisations",
    description:
      "Support the technical development of programme teams, researchers, analysts and technology professionals through practical and relevant training.",
    services: [
      "Data analysis and visualisation",
      "Research and statistical computing",
      "Software and application development",
      "Data management and reporting",
      "Technical capacity development",
    ],
  },
];

const disciplines = [
  {
    icon: Code2,
    title: "Software Engineering",
    description:
      "Programming, frontend and backend development, full-stack engineering, software architecture, testing and application development.",
  },
  {
    icon: Cloud,
    title: "Cloud Engineering",
    description:
      "Cloud platforms, Linux administration, DevOps, containerisation, infrastructure automation and deployment.",
  },
  {
    icon: Database,
    title: "Data Engineering & Analytics",
    description:
      "Database engineering, data processing, data analysis, statistical computing, visualisation and business intelligence.",
  },
  {
    icon: BrainCircuit,
    title: "AI Engineering",
    description:
      "Artificial intelligence foundations, machine learning, generative AI, intelligent applications and AI integration.",
  },
];

const engagementTypes = [
  {
    icon: Presentation,
    title: "Institutional Workshops",
    description:
      "Focused, instructor-led workshops designed to address specific technical skills, tools or organisational learning requirements.",
  },
  {
    icon: Users,
    title: "Professional Training Programmes",
    description:
      "Structured programmes delivered over an agreed period to develop practical capabilities in selected engineering disciplines.",
  },
  {
    icon: GraduationCap,
    title: "University & Graduate Programmes",
    description:
      "Industry-oriented training initiatives designed for university students, graduates and early-career professionals.",
  },
  {
    icon: Layers3,
    title: "Customised Training Engagements",
    description:
      "Bespoke training programmes developed around your institution's objectives, technical environment and target participants.",
  },
];

const deliveryOptions = [
  {
    icon: Building2,
    title: "On-Site Training",
    description:
      "Training delivered at our offices, your organisation's premises or an agreed physical training venue.",
  },
  {
    icon: Laptop,
    title: "Live Online Training",
    description:
      "Instructor-led remote sessions with demonstrations, practical exercises and interactive engagement.",
  },
  {
    icon: Network,
    title: "Blended Training",
    description:
      "A combination of in-person or online instruction, guided practical work and independent learning.",
  },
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

const advantages = [
  "Programmes aligned with institutional objectives",
  "Practical and industry-oriented instruction",
  "Customised course content and learning outcomes",
  "Flexible training schedules and delivery models",
  "Training for different professional experience levels",
  "Experienced technical instructors",
  "Structured practical exercises and assessments",
  "Certificates of completion where applicable",
];

export default function CorporatePage() {
  return (
    <main className="min-h-screen bg-white text-slate-800 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-200">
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
                href="/register/organizations"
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
      <section className="px-6 py-20 transition-colors duration-300 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
              Working With Institutions
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#09234b] dark:text-white sm:text-4xl">
              Developing technical capabilities that strengthen institutions.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600 dark:text-slate-400">
            <p>
              Technology continues to transform how organisations operate,
              deliver services and create value. Building the right technical
              capabilities within the workforce is therefore essential for
              institutional growth, innovation and long-term competitiveness.
            </p>
            <p>
              {CONST_COMPANY.company.brandName} Academy works with organisations
              and institutions to design and deliver professional training
              programmes that address real technical skills requirements. Our
              approach emphasises practical knowledge, structured learning and
              the application of engineering principles to real-world
              challenges.
            </p>
            <p>
              Whether you are developing an existing workforce, preparing
              university students for professional practice or strengthening
              institutional technical capacity, we can work with you to develop
              an appropriate training engagement.
            </p>
          </div>
        </div>
      </section>

      {/* WHO WE WORK WITH */}
      <section className="bg-slate-50 px-6 py-20 transition-colors duration-300 dark:bg-slate-900/50 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
              Our Institutional Partners
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#09234b] dark:text-white sm:text-4xl">
              Who We Work With
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-400">
              We support different types of organisations through professional
              training and customised technical capacity-development
              initiatives.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {audiences.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group rounded-xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-900 sm:p-9"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-blue-50 text-[#1262ad] dark:bg-blue-950/60 dark:text-blue-400">
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="text-sm font-bold tracking-widest text-slate-300 dark:text-slate-600">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-[#09234b] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6 dark:border-slate-800">
                    {item.services.map((service) => (
                      <li
                        key={service}
                        className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1262ad] dark:text-blue-400" />
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRAINING DISCIPLINES */}
      <section className="px-6 py-20 transition-colors duration-300 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
              Areas of Professional Training
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#09234b] dark:text-white sm:text-4xl">
              Engineering disciplines for modern organisations.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-400">
              Our institutional training engagements draw from four core
              professional engineering disciplines.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {disciplines.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 p-7 transition duration-300 hover:border-blue-200 hover:shadow-lg dark:border-slate-800 dark:hover:border-blue-900 dark:hover:shadow-black/20"
                >
                  <Icon className="h-8 w-8 text-[#1262ad] dark:text-blue-400" />
                  <h3 className="mt-6 text-lg font-bold text-[#09234b] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1262ad] transition hover:text-[#ed791c] dark:text-blue-400 dark:hover:text-orange-400"
            >
              Explore the course catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT TYPES */}
      <section className="bg-[#09234b] px-6 py-20 text-white transition-colors duration-300 dark:bg-[#06152e] sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-300">
              Institutional Training Solutions
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Training engagements designed around your institution.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-300">
              We offer different engagement models depending on your
              organisation's objectives, participants and preferred training
              arrangements.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {engagementTypes.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/15 bg-white/5 p-7 transition duration-300 hover:bg-white/10 sm:p-8"
                >
                  <Icon className="h-8 w-8 text-blue-300" />
                  <h3 className="mt-6 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DELIVERY MODELS */}
      <section className="px-6 py-20 transition-colors duration-300 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
              Flexible Delivery
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#09234b] dark:text-white sm:text-4xl">
              Training that works with your organisation.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-400">
              We work with institutions to agree on suitable training
              arrangements, schedules and delivery formats.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {deliveryOptions.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 p-7 transition-colors duration-300 dark:border-slate-800"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-[#1262ad] dark:bg-blue-950/60 dark:text-blue-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-[#09234b] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY STACKGINEER */}
      <section className="bg-slate-50 px-6 py-20 transition-colors duration-300 dark:bg-slate-900/50 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
              The STACKGINEER Academy Approach
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#09234b] dark:text-white sm:text-4xl">
              More than training. Practical engineering capability.
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-400">
              Our focus is on helping individuals and teams develop skills they
              can apply in professional environments. We emphasise practical
              instruction, sound engineering principles and meaningful learning
              outcomes rather than theoretical coverage alone.
            </p>

            <div className="mt-9 flex items-start gap-4 rounded-xl border border-blue-100 bg-blue-50 p-6 transition-colors duration-300 dark:border-blue-900/50 dark:bg-blue-950/30">
              <Target className="mt-1 h-6 w-6 shrink-0 text-[#1262ad] dark:text-blue-400" />
              <div>
                <h3 className="font-bold text-[#09234b] dark:text-white">
                  Training aligned with your objectives
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  Each institutional engagement begins with understanding the
                  organisation's requirements and identifying the appropriate
                  learning objectives.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {advantages.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-5 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1262ad] dark:text-blue-400" />
                <span className="text-sm font-medium leading-6 text-slate-700 dark:text-slate-300">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT PROCESS */}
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

      {/* CTA */}
      <section className="px-6 pb-20 transition-colors duration-300 sm:px-8 lg:px-12 lg:pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#061a38] px-7 py-16 sm:px-12 lg:px-16">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#1262ad]/20 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-300">
                Institutional & Corporate Enquiries
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Let us develop the technical capabilities your institution
                needs.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                Whether you represent a corporation, university, government
                institution or development organisation, we welcome the
                opportunity to discuss your professional training requirements.
              </p>
            </div>

            <Link
              href="/contact?type=institutional-partnership"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#ed791c] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#d96910]"
            >
              Make an Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}