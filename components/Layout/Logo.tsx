import Link from "next/link";
import { CONST_COMPANY } from "@/config/company";
import { DelimitedText } from "../ui/DelimitedText";

interface BrandProps {
  brand?: string;
}

const brandAction = CONST_COMPANY.branding.taglineAction;

export default function StackGineerLogo({ brand = "company" }: BrandProps) {
  const brandName = CONST_COMPANY.company.brandName;
  const [firstPart, ...remainingParts] = brandName.split("G");

  const brandLabel =
    brand.toLowerCase() === "company"
      ? DelimitedText({ items: brandAction })
      : brand;

  return (
    <Link href="/" className="inline-flex items-center gap-2.5">
      <div>
        <div className="text-xl font-semibold">
          <span className="text-sky-600">{firstPart}</span>
          <span className="text-orange-600">G{remainingParts.join("G")}</span>
        </div>

        {brand.toLowerCase() === "academy" ? (
          <div className="whitespace-nowrap text-end -mt-1 text-sm font-semibold uppercase tracking-widest text-slate-400">
            {brandLabel}
          </div>
        ) : (
          <div className="flex whitespace-nowrap text-end -mt-1 text-xs tracking-tight text-slate-400">
            {brandLabel}
          </div>
        )}
      </div>
    </Link>
  );
}
