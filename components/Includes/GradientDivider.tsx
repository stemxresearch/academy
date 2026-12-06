interface GradientDividerProps {
  className?: string;
}

export function GradientDivider({ className = "" }: GradientDividerProps) {
  return (
    <div
      className={`h-px bg-linear-to-r from-blue-500/0 via-sky-400 to-indigo-500/0 ${className}`}
    />
  );
}
