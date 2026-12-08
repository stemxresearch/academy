import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { pathUrl } from "@/utils/stringUtils";
import { getCourseSoftware } from "../utils/courseSoftware";
import { courseCapstones } from "../data/capstone";

type CourseListProps = {
  courses: string[];
  category: string;
  start?: number;
};

export function CourseList({
  courses,
  category,
  start = 1,
}: CourseListProps) {
  const isProjects = category.toLowerCase().includes("projects");

  return (
    <ol
      className={
        isProjects
          ? "grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2"
          : "space-y-2"
      }
    >
      {courses.map((course, index) => {
        const software = getCourseSoftware(course, category);
        const capstone = courseCapstones[course];

        return (
          <li key={course} className="flex items-start gap-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-gray-100 text-[11px] font-semibold tabular-nums text-gray-500 dark:bg-gray-800 dark:text-gray-400">
              {start + index}
            </span>

            <div className="min-w-0 flex-1">
              <Link
                href={pathUrl(course)}
                className="group inline-flex items-center gap-2 text-sm leading-6 text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
              >
                {course}
                <ArrowRightIcon
                  size={16}
                  className="shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </Link>

              {capstone && (
                <p className="mt-0.5 text-xs italic leading-4 text-gray-400 dark:text-gray-500">
                  <span className="font-semibold">CAPTSONE :</span> {capstone.title}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}