import { CONST_COMPANY } from "@/config/company";

export function numberToWords(number: number): string {
  const words: Record<number, string> = {
    0: "Zero",
    1: "One",
    2: "Two",
    3: "Three",
    4: "Four",
    5: "Five",
    6: "Six",
    7: "Seven",
    8: "Eight",
    9: "Nine",
    10: "Ten",
    11: "Eleven",
    12: "Twelve",
    13: "Thirteen",
    14: "Fourteen",
    15: "Fifteen",
    16: "Sixteen",
    17: "Seventeen",
    18: "Eighteen",
    19: "Nineteen",
    20: "Twenty",
  };

  if (!Number.isInteger(number) || number < 0 || number > 20) {
    throw new RangeError("Number must be an integer between 0 and 20.");
  }

  return words[number];
}


export const CONST_BRAND_COUNT = numberToWords(
  CONST_COMPANY.branding.brands.length,
);