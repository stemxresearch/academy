const baseYear: number = 2026;
const currentYear = new Date().getFullYear();
const difference: number = currentYear - baseYear;

export const CONST_YEAR = {
  current: currentYear,
  base: baseYear,
  difference,
};

// Node

export const CONST_DEVELOPMENT_MODE = process.env.NODE_ENV === "development";