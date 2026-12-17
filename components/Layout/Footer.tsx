"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { CONST_COMPANY } from "@/config/company";
import { CONST_YEAR } from "@/config/general";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import StackGineerLogo from "@/components/Layout/Logo"
import { GradientDivider } from "../Includes/GradientDivider";
import { CONST_SOCIAL } from "@/config/socials";

const tagline = CONST_COMPANY.branding.tagline;
const separator = " of ";
const separatorIndex = tagline.indexOf(separator);

const footerGroups = [
  {
    title: "Academy",
    links: [
      { label: "Course Catalogue", href: "/courses" },
      { label: "Learning Paths", href: "/learning-paths" },
      { label: "About the Academy", href: "/about" },
      { label: "Technologies", href: "/technologies" },
      { label: "Frequently Asked Questions", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Disciplines",
    links: [
      { label: "Modern Web Development", href: "/courses/backend-engineering" },
      { label: "Frontend Engineering", href: "/courses/frontend-engineering" },
      { label: "Backend Engineering", href: "/courses/backend-engineering" },
      {
        label: "Mobile Application Engineering",
        href: "/courses/frontend-engineering",
      },
      {
        label: "Cloud & DevOps",
        href: "/courses/cloud-devops-and-infrastructure",
      },
      {
        label: "View All Disciplines",
        href: "/courses/cloud-devops-and-infrastructure",
      },
    ],
  },
  {
    title: "Company",
    links: [
      {
        label: "Terms & Conditions",
        href: `${CONST_COMPANY.website.domainHTTPS}/terms`,
      },
      {
        label: "Privacy Policy",
        href: `${CONST_COMPANY.website.domainHTTPS}/privacy`,
      },
      {
        label: "Cookies",
        href: `${CONST_COMPANY.website.domainHTTPS}/cookies`,
      },
      {
        label: "Security",
        href: `${CONST_COMPANY.website.domainHTTPS}/security`,
      },
    ],
  },
];

const socialLinks = [
  {
    label: "Facebook",
    href: CONST_SOCIAL.facebook,
    icon: FaFacebook,
  },
  {
    label: "X (Twitter)",
    href: CONST_SOCIAL.xTwitter,
    icon: FaXTwitter,
  },
  {
    label: "Instagram",
    href: CONST_SOCIAL.instagram,
    icon: FaInstagram,
  },
  {
    label: "YouTube",
    href: CONST_SOCIAL.youtube,
    icon: FaYoutube,
  },
];

export default function Footer() {
  const [openGroups, setOpenGroups] = useState<string[]>([]);

  const toggleGroup = (title: string) => {
    setOpenGroups((current) =>
      current.includes(title)
        ? current.filter((item) => item !== title)
        : [...current, title],
    );
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-10">
        <div className="grid gap-8 border-b border-slate-800 pb-0 md:pb-8 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <StackGineerLogo brand="Academy" />

            <GradientDivider className="my-3" />

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
              {CONST_COMPANY.descriptionFooter}
            </p>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.15em] text-blue-400">
              Secure. Scalable. High-Performance.
            </p>
          </div>

          {/* Footer Navigation */}
          {footerGroups.map((group) => {
            const isOpen = openGroups.includes(group.title);

            return (
              <div
                key={group.title}
                className={`md:border-0 md:pb-0 ${isOpen ? "pb-5" : "pb-0"} ${
                  group.title !== "Company" ? "border-b border-slate-800" : ""
                }`}
              >
                {/* Mobile Accordion Header */}
                <button
                  type="button"
                  onClick={() => toggleGroup(group.title)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between text-left md:cursor-default"
                >
                  <span className="text-sm font-bold uppercase tracking-wider">
                    {group.title}
                  </span>

                  <ChevronDown
                    size={18}
                    className={`text-slate-400 transition-transform duration-300 md:hidden ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Links */}
                <ul
                  className={`mt-6 space-y-4 overflow-hidden text-sm text-slate-400 transition-all duration-300 md:block ${
                    isOpen
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0 md:max-h-none md:opacity-100"
                  }`}
                >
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
                {group.title === "Company" && (
                  <div
                    className={`mt-6 overflow-hidden transition-all duration-300 md:block ${
                      isOpen
                        ? "max-h-32 opacity-100"
                        : "max-h-0 opacity-0 md:max-h-none md:opacity-100"
                    }`}
                  >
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
                            <Icon size={19} />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-4 py-2 text-sm text-slate-500 sm:m-0 sm:flex-row sm:items-center">
          <p>
            © {CONST_YEAR.current}{" "}
            <Link href={"/"}>{CONST_COMPANY.company.brandName} Academy</Link>.
            All rights reserved.
          </p>

          <p>
            {separatorIndex !== -1 ? (
              <>
                {tagline.slice(0, separatorIndex)}
                {" of "}
                <a href={CONST_COMPANY.website.domainHTTPS}>
                  {tagline.slice(separatorIndex + separator.length)}
                </a>
              </>
            ) : (
              tagline
            )}
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
