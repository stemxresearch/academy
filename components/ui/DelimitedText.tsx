interface DelimitedTextProps {
  items: string[];
  toUpper?: boolean;
  delimiter?: React.ReactNode;
  className?: string;
  delimiterClassName?: string;
}

export function DelimitedText({
  items,
  toUpper = false,
  delimiter = "·",
  className = "flex items-center whitespace-nowrap",
  delimiterClassName = "mx-1",
}: DelimitedTextProps) {
  return (
    <>
      {items.map((item, idx) => (
        <span key={`${item}-${idx}`} className={className}>
          {idx > 0 && (
            <span
              className={delimiterClassName}
              aria-hidden="true"
            >
              {delimiter}
            </span>
          )}
          {toUpper ? item.toUpperCase() : item}
        </span>
      ))}
    </>
  );
}