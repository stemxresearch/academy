import { ArrowRightIcon } from "lucide-react";

interface ProcessFlowProps {
  steps: string[];
  className?: string;
}

export default function ProcessFlow({
  steps,
  className = "",
}: ProcessFlowProps) {
  return (
    <div
      className={`flex shrink-0 items-center gap-3 text-sm font-semibold text-sky-600 dark:text-sky-400 ${className}`}
    >
      {steps.map((step, index) => (
        <div key={`${step}-${index}`} className="flex items-center gap-3">
          <span>{step}</span>

          {index < steps.length - 1 && (
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          )}
        </div>
      ))}
    </div>
  );
}
