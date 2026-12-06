import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BookOpen,
  Boxes,
  Cloud,
  Code2,
  Database,
  Layers3,
  Server,
  Smartphone,
  Terminal,
  Workflow,
} from "lucide-react";

const learningPaths = [
  {
    number: "01",
    slug: "python-software-engineering",
    title: "Python Software Engineering",
    description:
      "Build professional Python engineering capabilities, from programming foundations and development workflows to reusable software libraries and production-ready applications.",
    icon: Code2,
    level: "Beginner to Advanced",
    duration: "Progressive programme",
    technologies: ["Python", "Linux", "Git", "PostgreSQL", "NumPy"],
    outcomes: [
      "Professional Python development",
      "Software package engineering",
      "Testing and development workflows",
    ],
  },
  {
    number: "02",
    slug: "frontend-engineering",
    title: "Frontend Engineering",
    description:
      "Develop modern frontend engineering skills through web technologies, type-safe programming, component-based architecture and production-grade application development.",
    icon: Layers3,
    level: "Beginner to Advanced",
    duration: "Progressive programme",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
    ],
    outcomes: [
      "Modern web development",
      "Component-based application engineering",
      "Production-ready frontend applications",
    ],
  },
  {
    number: "03",
    slug: "backend-engineering",
    title: "Backend Engineering",
    description:
      "Engineer robust backend systems, high-performance APIs and data-driven applications using modern backend frameworks, databases and software architecture principles.",
    icon: Server,
    level: "Beginner to Advanced",
    duration: "Progressive programme",
    technologies: [
      "Python",
      "FastAPI",
      "Django",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
    ],
    outcomes: [
      "Backend application development",
      "REST API engineering",
      "Database integration and system architecture",
    ],
  },
  {
    number: "04",
    slug: "full-stack-product-engineering",
    title: "Full-Stack Product Engineering",
    description:
      "Acquire end-to-end engineering capabilities to design, build, integrate and deploy complete software products combining modern frontend and backend technologies.",
    icon: Workflow,
    level: "Intermediate to Advanced",
    duration: "Progressive programme",
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Docker",
    ],
    outcomes: [
      "Integrated full-stack applications",
      "Frontend and backend architecture",
      "Production deployment and delivery",
    ],
  },
  {
    number: "05",
    slug: "cloud-devops-infrastructure-engineering",
    title: "Cloud, DevOps & Infrastructure Engineering",
    description:
      "Develop the technical capabilities to provision, automate, secure, deploy and operate reliable software infrastructure across modern cloud environments.",
    icon: Cloud,
    level: "Intermediate to Advanced",
    duration: "Progressive programme",
    technologies: [
      "Linux",
      "Docker",
      "Kubernetes",
      "AWS",
      "Terraform",
      "GitHub Actions",
    ],
    outcomes: [
      "Cloud infrastructure engineering",
      "Infrastructure automation and orchestration",
      "Production operations and reliability",
    ],
  },
  {
    number: "06",
    slug: "product-platform-engineering",
    title: "Product & Platform Engineering",
    description:
      "Progress beyond application development into engineering scalable enterprise products, SaaS platforms and multi-tenant systems through sound technical and architectural decisions.",
    icon: Boxes,
    level: "Advanced",
    duration: "Specialist programme",
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "AWS",
      "SaaS",
      "Multi-Tenancy",
    ],
    outcomes: [
      "Enterprise SaaS architecture",
      "Multi-tenant application engineering",
      "Scalable product and platform development",
    ],
  },
  {
    number: "07",
    slug: "mobile-application-engineering",
    title: "Mobile Application Engineering",
    description:
      "Build cross-platform mobile applications using modern mobile development frameworks, with an emphasis on application architecture, integration and deployment.",
    icon: Smartphone,
    level: "Beginner to Advanced",
    duration: "Framework specialization",
    technologies: ["Dart", "Flutter", "React Native", "Expo", "TypeScript"],
    outcomes: [
      "Cross-platform mobile development",
      "Mobile application architecture",
      "Application integration and deployment",
    ],
  },
  {
    number: "08",
    slug: "software-libraries-sdks-developer-tools-engineering",
    title: "Software Libraries, SDKs & Developer Tools Engineering",
    description:
      "Develop advanced capabilities in designing, engineering, testing, documenting and distributing reusable software libraries, SDKs and developer-facing tools.",
    icon: Terminal,
    level: "Advanced",
    duration: "Specialist programme",
    technologies: [
      "Python",
      "PyPI",
      "SDKs",
      "API Design",
      "Testing",
      "Documentation",
    ],
    outcomes: [
      "Python package engineering",
      "Developer-facing SDK design",
      "Software distribution and maintenance",
    ],
  },
];

const learningPrinciples = [
  {
    number: "01",
    title: "Structured progression",
    description:
      "Follow a carefully organized sequence of courses, progressing from foundational knowledge to specialized engineering capabilities.",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Practical engineering",
    description:
      "Apply technical concepts through practical assignments, engineering exercises and realistic software development projects.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Production-oriented skills",
    description:
      "Develop the ability to engineer, test, integrate, deploy and maintain software systems using professional development practices.",
    icon: Database,
  },
];

export default function LearningPathsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-950">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.20),transparent_50%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)]"
        />

        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="max-w-4xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              <GraduationMark />
              RHESTACK Academy
            </div>

            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
              Professional Engineering Education
            </p>

            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Structured learning paths for{" "}
              <span className="text-blue-400">
                professional software engineers.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Develop the technical knowledge and practical engineering
              capabilities required to design, build, deploy and maintain modern
              software solutions.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#learning-paths"
                className="inline-flex items-center gap-3 rounded-md bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Explore Learning Paths
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/courses"
                className="inline-flex items-center gap-3 rounded-md border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
              >
                Browse Course Catalogue
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="mt-20 grid max-w-3xl grid-cols-3 border-t border-white/15 pt-8">
            {[
              { value: "08", label: "Learning Paths" },
              { value: "09", label: "Course Categories" },
              { value: "33", label: "Professional Courses" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-medium text-slate-400 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              Professional Development
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Build expertise through structured engineering programmes.
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-slate-600 lg:justify-self-end">
            Each learning path brings together carefully selected courses
            organized around a professional engineering discipline. Follow a
            structured progression, develop practical skills and apply your
            knowledge to real-world software engineering challenges.
          </p>
        </div>
      </section>

      {/* Learning Paths */}
      <section
        id="learning-paths"
        className="scroll-mt-20 border-y border-slate-200 bg-slate-50 py-20"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                Programme Catalogue
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Explore Learning Paths
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
                Choose an engineering discipline and develop the capabilities
                needed to advance your technical career.
              </p>
            </div>

            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
            >
              View all courses
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {learningPaths.map((path) => {
              const Icon = path.icon;

              return (
                <article
                  key={path.slug}
                  className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-200/60"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex size-12 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>

                    <span className="text-sm font-semibold tabular-nums text-slate-400">
                      {path.number}
                    </span>
                  </div>

                  <div className="mt-7">
                    <h3 className="text-xl font-semibold leading-snug tracking-tight text-slate-900">
                      {path.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {path.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {path.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 space-y-3 border-t border-slate-100 pt-5">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="text-slate-500">Programme level</span>
                      <span className="font-semibold text-slate-700">
                        {path.level}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="text-slate-500">Programme format</span>
                      <span className="font-semibold text-slate-700">
                        {path.duration}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto pt-7">
                    <Link
                      href={`/learning-paths/${path.slug}`}
                      className="inline-flex w-full items-center justify-between border-t border-slate-200 pt-5 text-sm font-semibold text-blue-700 transition group-hover:text-blue-900"
                    >
                      Explore Learning Path
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Philosophy */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
            Our Approach
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Engineering knowledge. Practical capability. Professional growth.
          </h2>
          <p className="mt-5 text-sm leading-7 text-slate-600">
            Our learning programmes emphasize the technical foundations,
            engineering practices and practical experience required to develop
            and deliver modern technology solutions.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {learningPrinciples.map((principle) => {
            const Icon = principle.icon;

            return (
              <div
                key={principle.number}
                className="border-t border-slate-200 pt-6"
              >
                <div className="flex items-center justify-between">
                  <Icon size={25} className="text-blue-700" strokeWidth={1.7} />
                  <span className="text-xs font-semibold text-slate-400">
                    {principle.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold text-slate-900">
                  {principle.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {principle.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                Take the Next Step
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Advance your engineering capabilities.
              </h2>
              <p className="mt-5 text-sm leading-7 text-slate-400">
                Explore our professional courses and identify the learning path
                that aligns with your technical development goals.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-4">
              <Link
                href="/courses"
                className="inline-flex items-center gap-3 rounded-md bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Explore Courses
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-md border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5"
              >
                Contact Us
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function GraduationMark() {
  return <Blocks size={15} strokeWidth={2} />;
}
