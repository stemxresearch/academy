import Link from "next/link";
import { CONST_COMPANY } from "@/config/company";

export default function StackGineerLogo() {
  const brandName = CONST_COMPANY.company.brandName;
  const [firstPart, ...remainingParts] = brandName.split("G");

  return (
    <Link href="/" className="inline-flex items-center gap-2.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-sm font-bold text-white">
        SA
      </div>

      <div>
        <div className="text-xl font-semibold tracking-tight">
          <span className="text-sky-600">{firstPart}</span>
          <span className="text-orange-600">
            G{remainingParts.join("G")}
          </span>
        </div>

        <div className="text-end -mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
          Academy
        </div>
      </div>
    </Link>
  );
}