
import { Code2, GraduationCap, Rocket, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Structured Professional Training",
    description:
      "Follow carefully structured curricula designed around practical engineering competencies.",
  },
  {
    icon: Code2,
    title: "Hands-On Engineering",
    description:
      "Apply concepts through coding exercises, technical assignments and realistic projects.",
  },
  {
    icon: Rocket,
    title: "Production-Oriented Learning",
    description:
      "Learn engineering practices used to design, build, test, deploy and maintain real software.",
  },
  {
    icon: ShieldCheck,
    title: "Professional Standards",
    description:
      "Develop an understanding of software quality, security, maintainability and scalability.",
  },
];

export default function LearningApproachSection() {
  return (
    <section className="bg-white py-24 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
            Our Approach
          </p>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            More than learning technology. Learn to engineer with it.
          </h2>

          <p className="mt-5 leading-8 text-slate-600 dark:text-slate-400">
            Our training approach connects technical foundations with practical
            implementation, engineering discipline and production-oriented
            problem solving.
          </p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div key={feature.title}>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-400">
                  <Icon size={27} />
                </div>

                <p className="mt-7 text-xs font-bold tracking-widest text-blue-700 dark:text-blue-400">
                  0{index + 1}
                </p>

                <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}