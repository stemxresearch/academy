import {
  CurriculumCategory,
  CurriculumCategoryEntry,
} from "../data/curriculum";
import { getCourseSoftware } from "./courseSoftware";

export type CourseEntry = {
  course: string;
  category: string;
  software: string[];
};

export type FilteredCategoryEntry = CurriculumCategoryEntry & {
  data: CurriculumCategory;
  count: number;
};

// ------------------------------------------------------------
// Counts & flattening
// ------------------------------------------------------------

export function getCourseCount(category: CurriculumCategory): number {
  return (
    category.courses?.length ??
    category.groups?.reduce(
      (total, group) => total + group.courses.length,
      0,
    ) ??
    0
  );
}

export function flattenCategoryCourses(category: CurriculumCategory): string[] {
  return (
    category.courses ?? category.groups?.flatMap((group) => group.courses) ?? []
  );
}

// ------------------------------------------------------------
// Course index (used for software options and totals)
// ------------------------------------------------------------

export function buildCourseIndex(
  categories: CurriculumCategoryEntry[],
): CourseEntry[] {
  return categories.flatMap(({ title, data }) =>
    flattenCategoryCourses(data).map((course) => ({
      course,
      category: title,
      software: getCourseSoftware(course, title),
    })),
  );
}

// ------------------------------------------------------------
// Filtering
// ------------------------------------------------------------

export function filterCategory(
  category: CurriculumCategory,
  categoryTitle: string,
  query: string,
  selectedSoftware: string,
  allSoftware: string,
): CurriculumCategory {
  const matches = (course: string) => {
    const software = getCourseSoftware(course, categoryTitle);

    const matchesSearch =
      !query ||
      course.toLowerCase().includes(query) ||
      categoryTitle.toLowerCase().includes(query) ||
      software.some((item) => item.toLowerCase().includes(query));

    const matchesSoftware =
      selectedSoftware === allSoftware || software.includes(selectedSoftware);

    return matchesSearch && matchesSoftware;
  };

  return {
    ...category,
    courses: category.courses?.filter(matches),
    groups: category.groups
      ?.map((group) => ({
        ...group,
        courses: group.courses.filter(matches),
      }))
      .filter((group) => group.courses.length > 0),
  };
}
