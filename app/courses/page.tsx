import { generateMetadata } from "@/utils/metadata";
import type { Metadata } from "next";
import ProfessionalTechnologyCurriculum from "./ProfessionalTechnologyCurriculum";

export const metadata: Metadata = generateMetadata({
  pageTitle: "Professional Upskilling",
  pageDescription:
    "Master Programming (Python, R, SQL, PowerQuery), data science, AI, engineering and cloud through nine professional technology pathways with hands-on capstone projects.",
});

export default function ProfessionalUpskilling() {
  return (
    <main className="bg-gray-50 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl py-12">
        <ProfessionalTechnologyCurriculum />
      </div>
    </main>
  );
}