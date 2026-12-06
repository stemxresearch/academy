"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { navigationItems } from "@/data/navigation";
import { CONST_COMPANY } from "@/config/company";

export default function TopNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="mb-11">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center font-mono justify-center rounded-xl bg-blue-700 text-white">
              SA
            </div>

            <div>
              <div className="text-xl font-semibold tracking-tight">
                <span className="text-orange-600">
                  {CONST_COMPANY.company.brandName.split("G")[0]}
                </span>
                <span className="text-sky-600">
                  G{CONST_COMPANY.company.brandName.split("G")[1]}
                </span>
              </div>
              <div className="-mt-1 text-end text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Academy
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 md:flex whitespace-nowrap">
            {navigationItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  item.label === "Home"
                    ? "text-blue-700"
                    : "text-slate-600 hover:text-blue-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-5 md:flex mt-0.5">
            <Link
              href={`${CONST_COMPANY.website.domainHTTPS}/referral`}
              className="inline-flex items-center gap-2 rounded-full whitespace-nowrap bg-blue-700 px-5 py-2.25 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Referral Partners
              <ArrowUpRight size={16} className="shrink-0" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-5 py-5 shadow-lg md:hidden">
            <nav className="flex flex-col gap-4">
              {navigationItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-semibold ${
                    item.label === "Home" ? "text-blue-700" : "text-slate-700"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-slate-700"
              >
                Contact
              </Link>

              <Link
                href="/courses"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white"
              >
                Explore Courses
                <ArrowUpRight size={16} />
              </Link>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}
