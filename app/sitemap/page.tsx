import Link from "next/link";
import { sitemap } from "./data/sitemapData";
import SitemapCard from "./components/sitemapCard";
import SectionTitle from "@/components/Headings/SectionTitleGradient";

const lastUpdated = "May 20, 2026"

export default function SitemapPage() {
  const sections: SitemapSection[] = [
    sitemap.home,
    sitemap.company,
    sitemap.products,
    sitemap.services,
    sitemap.training,
    sitemap.caseStudies,
    sitemap.help,
    sitemap.additional,
  ];

  return (
    <main className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-6 md:py-10">
        {/* Header */}
        <div className="text-center mb-12">
          <SectionTitle title="Website Sitemap" />
          <p className="text-lg text-slate-500 max-w-3xl mx-auto">
            A complete overview of all pages and content available on the STEM
            Research website.
          </p>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white rounded-lg p-4 text-center border border-slate-200">
            <div className="text-2xl font-bold text-indigo-600">
              {sections.length}
            </div>
            <div className="text-[15px] text-slate-500">Main Sections</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center border border-slate-200">
            <div className="text-2xl font-bold text-indigo-600">50+</div>
            <div className="text-[15px] text-slate-500">Total Pages</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center border border-slate-200">
            <div className="text-2xl font-bold text-indigo-600">10</div>
            <div className="text-[15px] text-slate-500">Success Stories</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center border border-slate-200">
            <div className="text-2xl font-bold text-indigo-600">6</div>
            <div className="text-[15px] text-slate-500">Training Areas</div>
          </div>
        </div>

        {/* Sitemap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section, idx) => (
            <SitemapCard
              key={idx}
              title={section.title}
              description={section.description}
              icon={section.icon}
              path={section.path}
              children={section.children}
            />
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center text-[15px] text-slate-400 border-t border-slate-200 pt-8">
          <p>
            Last updated: {lastUpdated}
          </p>
          <p className="mt-1">
            Need help finding something?{" "}
            <Link
              href="/contact-us"
              className="text-sky-600 hover:text-indigo-600"
            >
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
