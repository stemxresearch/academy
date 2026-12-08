import { ArrowDown } from "lucide-react";

export function ArrowDivider() {
  return (
    <div className="flex justify-center py-5">
      <ArrowDown
        size={22}
        strokeWidth={1.8}
        className="text-gray-400"
      />
    </div>
  );
}