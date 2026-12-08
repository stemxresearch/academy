export function truncateNCharacters(
  inputString: string,
  n: number = 24,
  endLength: number = 3
): string {
  // If the string is too short to truncate without overlap, return it as is
  if (inputString.length <= n + endLength) {
    return inputString;
  }

  return inputString.slice(0, n) + " . . . " + inputString.slice(-endLength);
}

export function countSubstrings(str: string, substr: string): number {
  // Remove whitespace from the string
  const stringWithoutWhitespace = str.replace(/\s/g, "");

  // Count occurrences of the substring
  return stringWithoutWhitespace.split(substr).length - 1;
}

export function removeTrailingZerosAndDecimal(matrixString: string) {
  // Match floating-point numbers with trailing zeros
  const regex = /\b(\d+\.\d*?)0+\b/g;
  // Replace the matched numbers with the ones without trailing zeros and decimal point
  const result = matrixString.replace(regex, "$1").replace(/\./g, "");
  return result;
}

export function pathUrl(inputString: string, keepSlash = true) {
  // RFC 3986 reserved characters:
  // ! * ' ( ) ; : @ & = + $ , / ? # [ ]
  // slash can be optionally allowed
  const reserved = keepSlash
    ? `!\\*'() ;:@&=+\\$,\\?\\#\\[\\]` // slash NOT included because slash is allowed separately
    : `!\\*'() ;:@&=+\\$,/\\?\\#\\[\\]`; // slash included as invalid

  // allow lowercase letters, digits, spaces, dash
  const allowedExtra = keepSlash ? "/-" : "-";

  // any invalid or reserved character → dash
  const invalid = new RegExp(`[^a-z0-9\\s${allowedExtra}]|[${reserved}]`, "gi");

  let result = inputString
    .toLowerCase()
    .trim()
    .replace("&", "and")
    .replace(invalid, "-") // reserved + invalid → dash
    .replace(/\s+/g, "-") // spaces → dash
    .replace(/-+/g, "-"); // collapse multiple dashes

  // remove trailing slash
  if (keepSlash) {
    result = result.replace(/\/+$/, "");
  }

  // remove leading/trailing dash
  result = result.replace(/^[-]+|[-]+$/g, "");

  return result.replaceAll("-/-", "-");
}

export const convertArrayToLowercase = (inputArray: string[]): string[] => {
  return inputArray.map((value) => pathUrl(value));
};

export function toSentenceCase(text: string): string {
  if (!text) return "";

  // Capitalize first letter, lowercase the rest
  let result = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

  // Replace special cases
  result = result.replace(/\bid\b/gi, "ID"); // whole word 'id', case-insensitive
  result = result.replace(/\bapi\b/gi, "API");
  result = result.replace(/\bcsv\b/gi, "CSV");
  result = result.replace(/\hhtml\b/gi, "HTML");

  return result;
}

export function toTitleCase(text: string): string {
  if (!text) return "";

  const smallWords = new Set([
    "a",
    "an",
    "and",
    "as",
    "at",
    "but",
    "by",
    "for",
    "in",
    "nor",
    "of",
    "on",
    "or",
    "per",
    "the",
    "to",
    "vs",
    "via",
    "is",
    "it",
  ]);

  return text
    .toLowerCase()
    .split(" ")
    .map((word, index) => {
      if (index === 0 || !smallWords.has(word)) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }
      return word;
    })
    .join(" ");
}