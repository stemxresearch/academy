import Link from "next/link";
import { CONST_COMPANY } from "@/config/company";
import { CONST_YEAR } from "@/config/general";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const footerGroups = [
  {
    title: "Academy",
    links: [
      { label: "Course Catalogue", href: "/courses" },
      { label: "Learning Paths", href: "/learning-paths" },
      { label: "About the Academy", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Disciplines",
    links: [
      {
        label: "Software Development",
        href: "/courses/software-development-tools",
      },
      { label: "Backend Engineering", href: "/courses/backend-engineering" },
      { label: "Frontend Engineering", href: "/courses/frontend-engineering" },
      {
        label: "Cloud & DevOps",
        href: "/courses/cloud-devops-and-infrastructure",
      },
      { label: "xxx", href: "/xxx" },
    ],
  },
  {
    title: "Get Started",
    links: [
      { label: "Insights", href: "/insights" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: FaFacebook,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/",
    icon: FaXTwitter,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: FaInstagram,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: FaYoutube,
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-10">
        <div className="grid gap-12 border-b border-slate-800 pb-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700">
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
                <div className="text-end text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Academy
                </div>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
              {CONST_COMPANY.descriptionFooter}
            </p>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.15em] text-blue-400">
              Secure. Scalable. High-Performance.
            </p>
          </div>

          {/* Footer Navigation */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-bold uppercase tracking-wider">
                {group.title}
              </h3>

              <ul className="mt-6 space-y-4 text-sm text-slate-400">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Social Media */}
              {group.title === "Get Started" && (
                <div className="mt-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider">
                    Follow Us
                  </h3>

                  <div className="mt-3 flex items-center gap-4">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;

                      return (
                        <Link
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          title={social.label}
                          className="text-slate-400 transition-colors hover:text-white"
                        >
                          <Icon size={19} strokeWidth={1.8} />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-4 py-2 text-sm text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {CONST_YEAR.current} {CONST_COMPANY.company.brandName} Academy.
            All rights reserved.
          </p>

          <p>{CONST_COMPANY.branding.tagline}.</p>
        </div>
      </div>
    </footer>
  );
}