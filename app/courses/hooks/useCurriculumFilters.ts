"use client";

import { useMemo, useState } from "react";
import { ALL_CATEGORIES, ALL_SOFTWARE, categories } from "../data/curriculum";
import {
  buildCourseIndex,
  filterCategory,
  getCourseCount,
} from "../utils/curriculumHelpers";

export function useCurriculumFilters() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<string>(ALL_CATEGORIES);
  const [selectedSoftware, setSelectedSoftware] =
    useState<string>(ALL_SOFTWARE);
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    Object.fromEntries(categories.map(({ id }) => [id, false])),
  );

  // Every course (for total count + software options).
  const allCourses = useMemo(() => buildCourseIndex(categories), []);

  // Unique software options.
  const softwareOptions = useMemo(
    () =>
      Array.from(new Set(allCourses.flatMap((item) => item.software))).sort(),
    [allCourses],
  );

  // Filtered categories with counts.
  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    return categories
      .filter(
        ({ title }) =>
          selectedCategory === ALL_CATEGORIES || selectedCategory === title,
      )
      .map(({ id, title, data }) => {
        const filteredData = filterCategory(
          data,
          title,
          query,
          selectedSoftware,
          ALL_SOFTWARE,
        );

        return {
          id,
          title,
          data: filteredData,
          count: getCourseCount(filteredData),
        };
      })
      .filter(({ count }) => count > 0);
  }, [search, selectedCategory, selectedSoftware]);

  const visibleCount = filteredCategories.reduce(
    (total, category) => total + category.count,
    0,
  );

  const hasFilters =
    search.trim() !== "" ||
    selectedCategory !== ALL_CATEGORIES ||
    selectedSoftware !== ALL_SOFTWARE;

  // ----------------------------------------------------------
  // Actions
  // ----------------------------------------------------------

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory(ALL_CATEGORIES);
    setSelectedSoftware(ALL_SOFTWARE);
  };

  const toggleCategory = (id: string) => {
    setExpanded((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  };

  const setAllExpanded = (value: boolean) => {
    setExpanded(Object.fromEntries(categories.map(({ id }) => [id, value])));
  };

  return {
    // state
    search,
    setSearch,
    selectedCategory,
    setSelectedCategory,
    selectedSoftware,
    setSelectedSoftware,
    expanded,

    // actions
    toggleCategory,
    expandAll: () => setAllExpanded(true),
    collapseAll: () => setAllExpanded(false),
    clearFilters,

    // derived
    allCourses,
    softwareOptions,
    filteredCategories,
    visibleCount,
    hasFilters,
  };
}
