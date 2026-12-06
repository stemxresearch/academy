import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONST_COMPANY } from "@/config/company";

export default function IntroductionSection() {
  return (
    <section className="border-b border-slate-200 bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            About {CONST_COMPANY.company.brandName} Academy
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            Engineering education for a technology-driven world.
          </h2>
        </div>

        <div className="max-w-2xl">
          <p className="text-base leading-7 text-slate-600">
            {CONST_COMPANY.company.brandName} Academy provides professional
            software engineering education focused on modern software
            development, engineering practices, and production-ready application
            development.
          </p>

          <p className="mt-5 text-base leading-7 text-slate-600">
            Our programmes emphasize technical depth, structured learning, and
            practical engineering. Learners develop the knowledge and
            capabilities to{" "}
            <span className="font-semibold italic">
              design, build, test, deploy, scale
            </span>{" "}
            and <span className="font-semibold italic">maintain</span> modern
            software systems, incorporating cloud technologies and artificial
            intelligence where appropriate.
          </p>

          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
          >
            Discover {CONST_COMPANY.company.brandName} Academy
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
