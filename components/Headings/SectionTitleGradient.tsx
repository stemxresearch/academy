import React from "react";

interface SectionTitleProps {
  title: string;
  textSize?: string;
  gradientFromTo?: string;
  borderBottom?: boolean;
  className?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  textSize = "text-2xl md:text-4xl",
  gradientFromTo = "from-sky-600 to-gray-400", // "from-green-600 to-blue-600",
  borderBottom = false,
  className = "",
}) => (
  <h2
    className={`${textSize} mb-4 ${borderBottom ? "border-b border-b-gray-200 pb-1" : ""} ${className}`}
  >
    <span
      className={` bg-linear-to-r ${gradientFromTo} bg-clip-text text-transparent`}
    >
      {title}
    </span>
  </h2>
);

export default SectionTitle;