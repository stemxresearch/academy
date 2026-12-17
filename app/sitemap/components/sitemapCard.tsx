import Link from "next/link";
import { CheckCircle, ExternalLink } from "lucide-react";

export default function SitemapCard({
  title,
  description,
  icon: Icon,
  path,
  children,
}: SitemapCardProps) {
  return (
    <div className="bg-gray-50 rounded-xl border border-gray-200 shadow-[15px] hover:shadow-md transition-shadow overflow-hidden">
      <div className="px-3 py-2 border-b border-indigo-100 bg-indigo-50">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-100 rounded-xl">
            <Icon className="h-6 w-6 text-indigo-600" />
          </div>
          <div>
            <Link
              href={path}
              className="text-lg md:text-xl font-semibodld text-slate-800 hover:text-indigo-600 transition-colors"
            >
              {title}
            </Link>
            {description && (
              <p className="text-[15px] text-slate-500 mt-0.5">{description}</p>
            )}
          </div>
        </div>
      </div>
      {children && (
        <div className="p-4">
          <div className="grid gap-2">
            {Object.values(children).map((child: SitemapChild, idx: number) => (
              <Link
                key={idx}
                href={child.path}
                target={child.path.startsWith("https") ? "_blank" : "_self"}
                className="flex items-start gap-2 px-2 py-1 rounded-lg hover:bg-gray-100 transition-colors group"
              >
                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                <div>
                  <span className="text-[15px] font-medium text-slate-700 group-hover:text-indigo-600 transition-colors">
                    {child.title}
                  </span>
                  {child.description && (
                    <p className="text-[13px] text-slate-400 mt-0.5">
                      {child.description}
                    </p>
                  )}
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}