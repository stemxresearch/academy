import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Lightbulb,
  Network,
  ShieldCheck,
  Target,
  Telescope,
  Users,
  Laptop,
  Layers3,
  CodeXml,
} from "lucide-react";
import { CONST_COMPANY } from "@/config/company";
import { DelimitedText } from "@/components/ui/DelimitedText";

const disciplines = [
  {
    number: "01",
    icon: Code2,
    title: CONST_COMPANY.branding.brandNames.software,
    description:
      "Developing the knowledge and practical skills required to design, build, test, deploy and maintain professional software applications and systems.",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: CONST_COMPANY.branding.brandNames.ai,
    description:
      "Preparing professionals to understand, develop and integrate artificial intelligence capabilities into modern applications and technology solutions.",
  },
  {
    number: "03",
    icon: Database,
    title: CONST_COMPANY.branding.brandNames.data,
    description:
      "Building capabilities in data management, processing, analysis, visualisation and the development of reliable data-driven systems.",
  },
  {
    number: "04",
    icon: Cloud,
    title: CONST_COMPANY.branding.brandNames.cloud,
    description:
      "Developing the expertise required to deploy, operate, secure and scale modern applications and infrastructure in cloud environments.",
  },
];

const principles = [
  {
    icon: CodeXml,
    title: "Engineering Before Tools",
    description:
      "We emphasise engineering fundamentals, problem-solving and sound technical principles rather than simply teaching people how to use particular tools or frameworks.",
  },
  {
    icon: Laptop,
    title: "Learning Through Practice",
    description:
      "Practical exercises, technical assignments and projects are essential components of developing meaningful engineering competence.",
  },
  {
    icon: Layers3,
    title: "Structured Skill Development",
    description:
      "Our learning programmes are organised progressively, helping learners build foundational knowledge before advancing to more complex engineering concepts.",
  },
  {
    icon: Target,
    title: "Professional Application",
    description:
      "We focus on the skills, workflows and standards required to apply engineering knowledge in professional and production-oriented environments.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Innovation",
    description:
      "We recognise that technology evolves continuously and encourage curiosity, independent learning and the ability to adapt to emerging technologies.",
  },
  {
    icon: ShieldCheck,
    title: "Quality and Responsibility",
    description:
      "We promote responsible engineering practices, including maintainability, security, reliability, performance and technical integrity.",
  },
];

const audiences = [
  {
    icon: GraduationCap,
    title: "Aspiring Engineers",
    description:
      "Individuals seeking to establish strong foundations and develop the skills required to enter professional engineering careers.",
  },
  {
    icon: Users,
    title: "Working Professionals",
    description:
      "Developers, analysts, engineers and other professionals seeking to strengthen their technical capabilities and advance their careers.",
  },
  {
    icon: Building2,
    title: "Organisations",
    description:
      "Corporations, public institutions and development organisations seeking to strengthen their workforce through professional technical training.",
  },
  {
    icon: Network,
    title: "Universities & Institutions",
    description:
      "Academic and training institutions seeking practical, industry-oriented engineering education and capacity-development partnerships.",
  },
];

const commitments = [
  "Comprehensive and structured learning programmes",
  "Strong emphasis on practical engineering",
  "Progressive development of technical competence",
  "Professional tools, technologies and workflows",
  "Problem-solving and independent thinking",
  "Responsible and maintainable engineering practices",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-200">
      {/* HERO */}

      <section className="relative isolate overflow-hidden bg-[#061a38]">
        {/* Background image */}
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2400&q=85')",
              backgroundPosition: "center 45%",
            }}
          />

          {/* Gradient overlays: darker on the left, clearer on the right */}
          <div className="absolute inset-0 bg-linear-to-r from-[#061a38]/95 via-[#061a38]/65 to-[#061a38]/15" />

          <div className="absolute inset-0 bg-linear-to-t from-[#061a38]/65 via-transparent to-[#061a38]/20" />

          {/* Decorative accents */}
          <div className="absolute -right-40 -top-40 h-162.5 w-162.5 rounded-full bg-[#1262ad]/15 blur-3xl" />
          <div className="absolute -bottom-48 -left-40 h-137.5 w-137.5 rounded-full bg-[#ed791c]/10 blur-3xl" />

          {/* Subtle grid texture */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] opacity-[0.05]" />
        </div>

        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
              <GraduationCap className="h-4 w-4" />
              About STACKGINEER Academy
            </div>

            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Engineering knowledge.
              <span className="block text-blue-300">
                Professional capability.
              </span>
              <span className="block">Real-world impact.</span>
            </h1>

            <p className="mt-8 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              STACKGINEER Academy is a professional engineering education
              initiative dedicated to developing the technical knowledge,
              practical skills and engineering mindset required to design, build
              and deliver modern technology solutions.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#ed791c] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#d96910]"
              >
                Explore Our Courses
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>

              <Link
                href="/corporate"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Work With Us
                <ArrowUpRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-5 border-t border-white/15 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
                Our Focus
              </p>
              <p className="mt-3 text-sm tracking-wider font-semibold text-white">
                Professional Engineering Education
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
                Our Approach
              </p>
              <p className="mt-3 text-sm tracking-wider font-semibold text-white">
                Structured, Practical & Progressive Learning
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
                Our Ambition
              </p>
              <p className="mt-3 text-sm tracking-wider font-semibold text-white">
                Developing the Next Generation of Engineers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="px-6 py-20 transition-colors duration-300 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
              Who We Are
            </p>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#09234b] dark:text-white sm:text-4xl">
              Education for people who want to engineer technology, not just use
              it.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-8 text-slate-600 dark:text-slate-400">
              <p>
                STACKGINEER Academy is a professional engineering education
                initiative of STACKGINEER LTD. It focuses on developing
                professional capabilities across software engineering,
                artificial intelligence, data engineering and cloud engineering.
              </p>

              <p>
                We believe that meaningful technical education goes beyond
                introducing programming languages, software tools and technology
                platforms. It requires a deeper understanding of how systems are
                designed, how problems are approached, how software is developed
                and how technology is applied to solve real-world challenges.
              </p>

              <p>
                Our programmes are designed to take learners through structured
                learning experiences that combine conceptual understanding,
                technical implementation and practical engineering work.
              </p>
            </div>

            <div className="mt-9">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#1262ad] transition hover:text-[#ed791c] dark:text-blue-400 dark:hover:text-orange-400"
              >
                Discover our learning programmes
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-tl-2xl border-l-2 border-t-2 border-[#ed791c]" />

            <div className="relative overflow-hidden rounded-2xl bg-[#09234b] p-8 sm:p-10">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#1262ad]/20 blur-3xl" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                  <GraduationCap className="h-8 w-8" />
                </div>

                <p className="mt-10 text-sm font-semibold uppercase tracking-[0.18em] text-blue-300">
                  Our Educational Philosophy
                </p>

                <h3 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Learn deeply.
                  <span className="block text-blue-300">
                    Build confidently.
                  </span>
                  <span className="block">Engineer responsibly.</span>
                </h3>

                <p className="mt-7 text-base leading-8 text-slate-300">
                  We want learners to leave our programmes with more than
                  familiarity with technology. We want them to understand what
                  they are building, why they are building it and how to
                  engineer solutions that work.
                </p>

                <div className="mt-10 flex items-center gap-3 border-t border-white/15 pt-7">
                  <div className="h-1 w-10 rounded-full bg-[#ed791c]" />
                  <span className="flex text-sm font-semibold text-white tracking-wider">
                    <DelimitedText items={["Learn", "Build", "Innovate."]} />
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-5 h-24 w-24 rounded-br-2xl border-b-2 border-r-2 border-[#1262ad]" />
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="bg-slate-50 px-6 py-20 transition-colors duration-300 dark:bg-slate-900/50 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
              Our Direction
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#09234b] dark:text-white sm:text-4xl">
              What Drives Us
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-400">
              Our vision and mission define the purpose behind our educational
              programmes and the capabilities we seek to develop.
            </p>
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-2">
            <div className="rounded-2xl bg-[#09234b] p-8 text-white sm:p-11">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                <Telescope className="h-7 w-7" />
              </div>

              <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-blue-300">
                Our Vision
              </p>

              <h3 className="mt-5 text-lg leading-relaxed text-white">
                {CONST_COMPANY.purpose.vision}
              </h3>

              <p className="mt-6 text-sm leading-7 text-slate-300">
                We aspire to contribute to a world where individuals and
                organisations have access to high-quality technical education
                and the capabilities to participate meaningfully in the
                development of technology.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 sm:p-11">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#1262ad] dark:bg-blue-950/60 dark:text-blue-400">
                <Target className="h-7 w-7" />
              </div>

              <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
                Our Mission
              </p>

              <h3 className="mt-5 text-lg leading-relaxed text-[#09234b] dark:text-white">
                {CONST_COMPANY.purpose.mission}
              </h3>

              <p className="mt-6 text-sm leading-7 text-slate-600 dark:text-slate-400">
                We achieve this by delivering comprehensive learning programmes
                that strengthen technical foundations, develop practical
                engineering skills and prepare individuals to design, build and
                maintain modern technology systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DISCIPLINES */}
      <section className="px-6 py-20 transition-colors duration-300 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
              What We Teach
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#09234b] dark:text-white sm:text-4xl">
              Four engineering disciplines. One commitment to excellence.
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-400">
              Our educational focus encompasses four interconnected areas of
              modern technology engineering. Together, they provide a foundation
              for developing and operating contemporary digital systems and
              solutions.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {disciplines.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group rounded-xl border border-slate-200 p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl dark:border-slate-800 dark:hover:border-blue-900 dark:hover:shadow-black/20 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#1262ad] transition group-hover:bg-[#1262ad] group-hover:text-white dark:bg-blue-950/60 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white">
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
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#061a38] px-6 py-20 text-white transition-colors duration-300 dark:bg-[#041329] sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-300">
              How We Approach Education
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Developing engineers through meaningful learning.
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-300">
              We believe that becoming a competent engineer requires more than
              completing lessons. It requires discipline, curiosity, technical
              depth, consistent practice and the ability to solve increasingly
              complex problems.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/4 p-7 transition duration-300 hover:bg-white/8"
                >
                  <Icon className="h-8 w-8 text-blue-300" />

                  <h3 className="mt-6 text-lg font-bold text-white">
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

      {/* WHO WE SERVE */}
      <section className="px-6 py-20 transition-colors duration-300 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
              Who We Serve
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#09234b] dark:text-white sm:text-4xl">
              Engineering education for individuals and institutions.
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-400">
              We support technical development at different stages of
              professional and institutional growth.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 p-7 transition-colors duration-300 dark:border-slate-800"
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
        </div>
      </section>

      {/* OUR COMMITMENT */}
      <section className="bg-slate-50 px-6 py-20 transition-colors duration-300 dark:bg-slate-900/50 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
              Our Commitment
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#09234b] dark:text-white sm:text-4xl">
              Building competence that goes beyond the classroom.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-400">
              Our commitment is to provide learning experiences that encourage
              technical depth, practical competence and professional growth. We
              want learners to develop the confidence and ability to approach
              engineering challenges independently and responsibly.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-400">
              We continuously seek to strengthen the relevance of our programmes
              through evolving technologies, professional engineering practices
              and the changing needs of the technology industry.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {commitments.map((item) => (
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

      {/* PARENT ORGANISATION */}
      <section className="px-6 py-20 transition-colors duration-300 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-2xl border border-slate-200 transition-colors duration-300 dark:border-slate-800">
            <div className="grid lg:grid-cols-[1fr_1.2fr]">
              <div className="bg-[#09234b] p-8 text-white sm:p-11">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                  <Building2 className="h-7 w-7" />
                </div>

                <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-blue-300">
                  Our Parent Organisation
                </p>

                <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                  STACKGINEER LTD
                </h2>

                <p className="mt-6 text-base leading-8 text-slate-300">
                  A technology engineering company focused on developing and
                  delivering modern software, data, AI and cloud engineering
                  capabilities and solutions.
                </p>

                <Link
                  href="/"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-blue-300"
                >
                  Explore STACKGINEER
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="bg-white p-8 transition-colors duration-300 dark:bg-slate-900 sm:p-11">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
                  Education & Engineering
                </p>

                <h3 className="mt-5 text-2xl font-bold leading-tight text-[#09234b] dark:text-white sm:text-3xl">
                  Advancing engineering through technology and education.
                </h3>

                <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-400">
                  STACKGINEER Academy is the professional engineering education
                  initiative of STACKGINEER LTD. It focuses specifically on
                  developing people and strengthening technical capabilities
                  through structured education and professional training.
                </p>

                <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-400">
                  This relationship connects professional engineering education
                  with the broader technology engineering environment, creating
                  a shared commitment to technical excellence, practical
                  knowledge and innovation.
                </p>

                <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
                  <p className="text-sm font-semibold text-[#09234b] dark:text-white">
                    STACKGINEER Academy
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    A Professional Engineering Education Initiative of
                    STACKGINEER LTD.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-20 transition-colors duration-300 sm:px-8 lg:px-12 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#061a38] px-7 py-16 sm:px-12 lg:px-16">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#1262ad]/20 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-300">
                Your Engineering Journey Starts Here
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Develop the knowledge. Build the skills. Become an engineer.
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                Explore our professional learning programmes or connect with us
                to discuss how STACKGINEER Academy can support your personal,
                professional or institutional development.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-3 rounded-md bg-[#ed791c] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#d96910]"
              >
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-md border border-white/25 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contact Us
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
