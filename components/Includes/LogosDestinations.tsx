"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface Company {
  name: string;
  image: string;
}

interface CareerDestinationsProps {
  companies: Company[];
  n?: number;
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

export function CareerDestinations({
  companies,
  n = 10,
}: CareerDestinationsProps) {
  const [shuffledCompanies, setShuffledCompanies] = useState(companies);

  useEffect(() => {
    setShuffledCompanies(shuffleArray(companies));
  }, [companies]);

  if (!companies.length) return null;

  const displayedCompanies = shuffledCompanies.slice(
    0,
    Math.min(n, companies.length),
  );

  return (
    <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
            Our Training Experience
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
            Organizations Whose Professionals We've Trained
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {displayedCompanies.map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className="flex items-center justify-center rounded-xl px-4 py-1 dark:bg-white"
            >
              <Image
                src={company.image}
                alt={`${company.name} logo`}
                width={140}
                height={48}
                className="w-auto max-w-full object-contain"
              />
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
          Showing {displayedCompanies.length} randomly selected organizations
          out of 250+. Selection changes on page reload.
        </p>
      </div>
    </section>
  );
}
