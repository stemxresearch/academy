"use client";

import { Search } from "lucide-react";

type EmptyStateProps = {
  onClear: () => void;
};

export function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-gray-300 px-5 py-12 text-center dark:border-gray-700">
      <Search size={28} className="mx-auto text-gray-400" />

      <h3 className="mt-3 text-sm font-semibold text-gray-900 dark:text-white">
        No courses found
      </h3>

      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Try another course name, software or category.
      </p>

      <button
        type="button"
        onClick={onClear}
        className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
      >
        Clear all filters
      </button>
    </div>
  );
}
