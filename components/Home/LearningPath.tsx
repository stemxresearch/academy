"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";

interface LearningPathProps {
  steps: string[];
  interval?: number;
}

export default function LearningPath({
  steps,
  interval = 4000,
}: LearningPathProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setActiveStep((current) => (current + 1) % steps.length);
    }, interval);

    return () => clearInterval(timer);
  }, [steps.length, interval, isRunning]);

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-start gap-2 text-sm font-semibold">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <span
              className={`rounded-full border px-4 py-2 transition-all duration-500 ${
                activeStep === index
                  ? "border-sky-500 bg-sky-500 text-white shadow-md shadow-sky-500/20 dark:border-sky-400 dark:bg-sky-400 dark:text-slate-950"
                  : "border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-white/3 dark:text-slate-300"
              }`}
            >
              {step}
            </span>

            {index < steps.length - 1 && (
              <ArrowRight className="h-4 w-4 text-slate-400 dark:text-slate-600" />
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setIsRunning((running) => !running)}
        className="mt-8 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-1.75 text-sm font-medium text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 dark:border-white/10 dark:bg-white/3 dark:text-slate-300 dark:hover:border-sky-400/30 dark:hover:bg-white/5"
      >
        {isRunning ? (
          <>
            <Pause className="h-4 w-4" />
            Stop
          </>
        ) : (
          <>
            <Play className="h-4 w-4" />
            Play
          </>
        )}
      </button>
    </div>
  );
}