"use client";

import {
  CircleDot,
  AlertTriangle,
  Info,
  CheckCircle2,
  PlusCircle,
  Clock,
} from "lucide-react";

interface Version {
  date: string;
  version: string;
  summary: string;
  features: string[];
  breakingChanges?: string[];
  deprecations?: string[];
}

interface VersionListProps {
  versions: Version[];
}

// Helper function to highlight text within backticks
const highlightCodeInText = (text: string) => {
  const parts = text.split(/(`[^`]+`)/g);
  
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      const codeContent = part.slice(1, -1);
      return (
        <code
          key={index}
          className="bg-gray-200 dark:bg-gray-800 px-1.5 py-0.5 rounded font-mono text-[15px] text-gray-800 dark:text-gray-200"
        >
          {codeContent}
        </code>
      );
    }
    return part;
  });
};

const VersionList = ({ versions }: VersionListProps) => {
  return (
    <div className="space-y-8">
      {versions.map((version, idx) => (
        <div
          key={idx}
          className="relative border-l-2 border-gray-200 dark:border-gray-800 pl-4 md:pl-8 pb-4"
        >
          {/* Timeline dot */}
          <div className="absolute -left-3 top-0">
            <div className="w-5 h-5 rounded-full bg-blue-500 ring-4 ring-white dark:ring-gray-900 transition-all duration-200 hover:scale-125 hover:bg-blue-600 flex items-center justify-center">
              <CircleDot className="w-5 h-5 text-white" />
            </div>
          </div>

          {/* Version header */}
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[15px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-950/60 px-2.5 py-0.5 rounded">
                {version.version}
              </span>
              {version.breakingChanges &&
                version.breakingChanges.length > 0 && (
                  <span className="text-[15px] font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/50 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <AlertTriangle className="w-5 h-5" />
                    Breaking changes
                  </span>
                )}
            </div>
            <div className="flex items-center gap-1.5 text-[15px] text-gray-500 dark:text-gray-400 font-mono">
              <Clock className="w-5 h-5" />
              {version.date}
            </div>
          </div>

          {/* Summary */}
          <p className="text-gray-700 dark:text-gray-300 text-base mb-5 leading-relaxed">
            {highlightCodeInText(version.summary)}
          </p>

          {/* Breaking changes section */}
          {version.breakingChanges && version.breakingChanges.length > 0 && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <h3 className="text-[15px] font-semibold text-red-600 dark:text-red-400 uppercase tracking-wide">
                  Breaking changes
                </h3>
              </div>
              <ul className="space-y-1.5 pl-6">
                {version.breakingChanges.map((change, cIdx) => (
                  <li key={cIdx} className="flex items-start gap-2 text-[15px]">
                    <span className="text-red-400 select-none">—</span>
                    <span className="text-gray-700 dark:text-gray-300">
                      {highlightCodeInText(change)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Deprecations section */}
          {version.deprecations && version.deprecations.length > 0 && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-2">
                <Info className="w-5 h-5 text-amber-500" />
                <h3 className="text-[15px] font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wide">
                  Deprecations
                </h3>
              </div>
              <ul className="space-y-1.5 pl-6">
                {version.deprecations.map((deprecation, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-2 text-[15px]">
                    <span className="text-amber-400 select-none">—</span>
                    <span className="text-gray-700 dark:text-gray-300">
                      {highlightCodeInText(deprecation)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Features section */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <PlusCircle className="w-5 h-5 text-emerald-500" />
              <h3 className="text-[15px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                New features
              </h3>
            </div>
            <ul className="space-y-2">
              {version.features.map((feature, fIdx) => (
                <li key={fIdx} className="flex items-start gap-2.5 text-[15px]">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 text-emerald-500 shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {highlightCodeInText(feature)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VersionList;