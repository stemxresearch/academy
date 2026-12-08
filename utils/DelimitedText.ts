interface DelimitedTextProps {
  items: string[];
  toUpper?: boolean;
  delimiter?: string;
}

export function DelimitedText({
  items,
  toUpper = false,
  delimiter = "·",
}: DelimitedTextProps): string {
  return items
    .map((item) => (toUpper ? item.toUpperCase() : item))
    .join(` ${delimiter} `);
}
