"use client";

import { GradientDivider } from "@/components/Includes/GradientDivider";
import {
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  FileBarChart,
  GraduationCap,
  GraduationCapIcon,
  Search,
  ShieldCheckIcon,
  Target,
  TrendingUp,
} from "lucide-react";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
  items?: string[];
}


const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Structured Professional Training",
    description:
      "Develop technical knowledge through carefully structured curricula aligned with modern software engineering practices and professional competencies.",
    icon: GraduationCapIcon,
    items: [
      "Industry-aligned curricula",
      "Progressive learning objectives",
      "Technical foundations",
      "Expert-led instruction",
    ],
  },
  {
    number: "02",
    title: "Practical Engineering Experience",
    description:
      "Apply technical concepts through hands-on coding exercises, guided assignments and progressively challenging software development projects.",
    icon: ClipboardCheck,
    items: [
      "Practical coding exercises",
      "Guided technical assignments",
      "Problem-solving challenges",
      "Real-world project work",
    ],
  },
  {
    number: "03",
    title: "Production-Ready Development",
    description:
      "Build the capabilities to design, develop, test, deploy and maintain reliable, secure and scalable software solutions.",
    icon: Target,
    items: [
      "Application architecture",
      "API integration",
      "Database engineering",
      "Automated testing",
      "CI/CD workflows",
      "Cloud infrastructure",
    ],
  },
  {
    number: "04",
    title: "Professional Engineering Standards",
    description:
      "Apply industry practices for software quality, clean architecture, security, performance, maintainability and scalability.",
    icon: ShieldCheckIcon,
    items: [
      "Clean code and design principles",
      "Version control and collaboration",
      "Code reviews and documentation",
      "Testing and quality assurance",
      "Security best practices",
      "Engineering accountability",
    ],
  },
];

function ProcessStepCard({
  step,
  isLast,
}: {
  step: ProcessStep;
  isLast: boolean;
}) {
  const Icon = step.icon;

  return (
    <div className="relative">
      {!isLast && (
        <div className="absolute left-7 top-14 hidden h-[calc(100%+1px)] w-px bg-linear-to-b from-sky-200 via-slate-200 to-transparent dark:from-sky-500/30 dark:via-white/10 dark:to-transparent md:block" />
      )}

      <div className="relative flex gap-5 md:gap-7">
        <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-sky-200 bg-white shadow-lg shadow-slate-900/5 dark:border-sky-400/20 dark:bg-slate-900 dark:shadow-black/20">
          <Icon className="h-6 w-6 text-sky-600 dark:text-sky-400" />
        </div>

        <div className="flex-1 pb-6 md:pb-8">
          <div className="mb-2 flex items-center gap-3">
            <span className="text-sm font-bold tracking-wider text-sky-600 dark:text-sky-400">
              STEP {step.number}
            </span>
          </div>

          <GradientDivider className="-mt-1 mb-5" />

          <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
            {step.title}
          </h3>

          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-slate-600 dark:text-slate-400">
            {step.description}
          </p>

          {step.items && (
            <div className="mt-5 grid max-w-2xl gap-2 sm:grid-cols-2">
              {step.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-700 dark:border-white/10 dark:bg-white/3 dark:text-slate-300"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function OrganizationsCapabilityProcess() {
  return (
    <section className="">
      <div className="relative mx-auto max-w-7xl px-0 lg:px-10">
        {/* Process */}
        <div className="mx-auto -mb-4 md:-mb-8 mt-8 md:mt-0 max-w-4xl">
          {processSteps.map((step, index) => (
            <ProcessStepCard
              key={step.number}
              step={step}
              isLast={index === processSteps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}