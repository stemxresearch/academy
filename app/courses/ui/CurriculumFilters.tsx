"use client";

import { Search, Expand, Shrink, X } from "lucide-react";
import { ALL_CATEGORIES, ALL_SOFTWARE, categories } from "../data/curriculum";

type CurriculumFiltersProps = {
  search: string;
  setSearch: (value: string) => void;

  selectedCategory: string;
  setSelectedCategory: (value: string) => void;

  selectedSoftware: string;
  setSelectedSoftware: (value: string) => void;

  softwareOptions: string[];

  visibleCount: number;
  totalCount: number;

  hasFilters: boolean;
  onClearFilters: () => void;

  onExpandAll: () => void;
  onCollapseAll: () => void;
};

export function CurriculumFilters({
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
  selectedSoftware,
  setSelectedSoftware,
  softwareOptions,
  visibleCount,
  totalCount,
  hasFilters,
  onClearFilters,
  onExpandAll,
  onCollapseAll,
}: CurriculumFiltersProps) {
  return (
    <div className="mb-5 space-y-3">
      {/* ============================================== */}
      {/* SINGLE ROW: Category · Software · Search       */}
      {/* ============================================== */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.5fr)]">
        {/* Category */}
        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
          className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
        >
          <option value={ALL_CATEGORIES}>{ALL_CATEGORIES}</option>

          {categories.map(({ title }) => (
            <option key={title} value={title}>
              {title}
            </option>
          ))}
        </select>

        {/* Software */}
        <select
          value={selectedSoftware}
          onChange={(event) => setSelectedSoftware(event.target.value)}
          className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
        >
          <option value={ALL_SOFTWARE}>{ALL_SOFTWARE}</option>

          {softwareOptions.map((software) => (
            <option key={software} value={software}>
              {software}
            </option>
          ))}
        </select>

        {/* Search */}
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by course name, software or category..."
            className="w-full rounded-md border border-gray-200 bg-white py-2 pl-10 pr-4 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* ============================================== */}
      {/* RESULT COUNT + GLOBAL CONTROLS                 */}
      {/* ============================================== */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-sky-600 dark:text-sky-400">
          Showing {visibleCount >= totalCount ? totalCount / 2 : visibleCount}{" "}
          of {totalCount / 2} courses
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {hasFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300"
            >
              <X size={15} />
              Clear filters
            </button>
          )}

          <button
            type="button"
            onClick={onExpandAll}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            <Expand size={14} />
            Expand All
          </button>

          <button
            type="button"
            onClick={onCollapseAll}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            <Shrink size={14} />
            Collapse All
          </button>
        </div>
      </div>
    </div>
  );
}
