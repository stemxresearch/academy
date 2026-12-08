"use client";

import { FOUNDATIONS_ID, PROJECTS_ID } from "./data/curriculum";
import { useCurriculumFilters } from "./hooks/useCurriculumFilters";
import { CategoryCard } from "./ui/CategoryCard";
import { CurriculumFilters } from "./ui/CurriculumFilters";
import { EmptyState } from "./ui/EmptyState";
import { HeroSection } from "./ui/HeroSection";
import { ArrowDivider } from "./ui/ArrowDivider";
import { numberToWords } from "@/utils/numberToWords";

export default function ProfessionalTechnologyCurriculum() {
  const filters = useCurriculumFilters();

  const foundations = filters.filteredCategories.find(
    (item) => item.id === FOUNDATIONS_ID,
  );

  const projects = filters.filteredCategories.find(
    (item) => item.id === PROJECTS_ID,
  );

  const specialisations = filters.filteredCategories.filter(
    (item) => item.id !== FOUNDATIONS_ID && item.id !== PROJECTS_ID,
  );

  return (
    <section className="w-full">
      <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-700 dark:bg-gray-950 sm:p-5">
        {/* ================================================ */}
        {/* HEADER                                            */}
        {/* ================================================ */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white sm:text-2xl">
            Professional Engineering Education
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {numberToWords(filters.filteredCategories.length)} professional pathways covering the technology ecosystem.
          </p>

          <p className="mt-3 text-sm font-semibold text-sky-600 dark:text-sky-400">
            {filters.allCourses.length / 2} courses across 9 categories
          </p>
        </div>

        {/* ================================================ */}
        {/* FILTERS                                           */}
        {/* ================================================ */}
        <CurriculumFilters
          search={filters.search}
          setSearch={filters.setSearch}
          selectedCategory={filters.selectedCategory}
          setSelectedCategory={filters.setSelectedCategory}
          selectedSoftware={filters.selectedSoftware}
          setSelectedSoftware={filters.setSelectedSoftware}
          softwareOptions={filters.softwareOptions}
          visibleCount={filters.visibleCount}
          totalCount={filters.allCourses.length}
          hasFilters={filters.hasFilters}
          onClearFilters={filters.clearFilters}
          onExpandAll={filters.expandAll}
          onCollapseAll={filters.collapseAll}
        />

        {/* ================================================ */}
        {/* FOUNDATIONS                                       */}
        {/* ================================================ */}
        {foundations && (
          <>
            <HeroSection
              tone="blue"
              title="Foundations"
              subtitle="Python · NumPy · Pandas · R · Tidyverse · Power BI · SQL"
              countLabel="foundational courses"
              count={foundations.count}
              expanded={!!filters.expanded[FOUNDATIONS_ID]}
              onToggle={() => filters.toggleCategory(FOUNDATIONS_ID)}
              courses={foundations.data.courses ?? []}
              category="Foundations"
            />

            <ArrowDivider />
          </>
        )}

        {/* ================================================ */}
        {/* SPECIALISATIONS                                   */}
        {/* ================================================ */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 lg:gap-5">
          {specialisations.map((item) => (
            <CategoryCard
              key={item.id}
              category={item.data}
              expanded={!!filters.expanded[item.id]}
              onToggle={() => filters.toggleCategory(item.id)}
            />
          ))}
        </div>

        {/* ================================================ */}
        {/* PROFESSIONAL PROJECTS                             */}
        {/* ================================================ */}
        {projects && (
          <>
            <ArrowDivider />

            <HeroSection
              tone="emerald"
              title="Professional Projects"
              subtitle="Applied projects · Portfolios · Enterprise solutions · Capstones"
              countLabel="professional projects"
              count={projects.count}
              expanded={!!filters.expanded[PROJECTS_ID]}
              onToggle={() => filters.toggleCategory(PROJECTS_ID)}
              courses={projects.data.courses ?? []}
              category="Professional Projects"
            />
          </>
        )}

        {/* ================================================ */}
        {/* EMPTY STATE                                       */}
        {/* ================================================ */}
        {filters.filteredCategories.length === 0 && (
          <EmptyState onClear={filters.clearFilters} />
        )}
      </div>
    </section>
  );
}
