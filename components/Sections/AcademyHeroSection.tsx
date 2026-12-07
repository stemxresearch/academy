
import type { ReactNode } from "react";

type HeroVariant = "full" | "left" | "right";

interface HeroSectionProps {
  image: string;
  imagePosition?: string;
  variant?: HeroVariant;
  children: ReactNode;
}

export default function HeroSection({
  image,
  imagePosition = "center 40%",
  variant = "right",
  children,
}: HeroSectionProps) {
  const overlayStyles: Record<HeroVariant, string> = {
    full: `
      bg-linear-to-r
      from-white/80 via-white/75 to-white/35
      dark:from-slate-950/85 dark:via-slate-950/75 dark:to-slate-950/35
    `,
    left: `
      bg-linear-to-r
      from-white/55 via-white/95 to-white
      dark:from-slate-950/35 dark:via-slate-950/75 dark:to-slate-950
    `,
    right: `
      bg-linear-to-r
      from-white via-white/95 to-white/55
      dark:from-slate-950 dark:via-slate-950/90 dark:to-slate-950/55
    `,
  };

  return (
    <section className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-slate-950">
      {/* Background image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: `url('${image}')`,
          backgroundPosition: imagePosition,
        }}
      />

      {/* Image treatment */}
      <div className="absolute inset-0 -z-10" />

      {/* Image overlay */}
      <div
        className={`absolute inset-0 -z-10 ${overlayStyles[variant]}`}
      />

      {/* Bottom fade */}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-white/90 via-transparent to-white/20 dark:from-slate-950/90 dark:via-transparent dark:to-slate-950/20" />

      {/* Decorative accents */}
      <div className="absolute -right-40 top-10 -z-10 h-96 w-96 rounded-full border border-blue-500/20 dark:border-blue-400/15" />
      <div className="absolute -right-20 top-28 -z-10 h-64 w-64 rounded-full border border-blue-500/20 dark:border-blue-400/15" />

      {/* Content */}
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-12">
        {children}
      </div>
    </section>
  );
}