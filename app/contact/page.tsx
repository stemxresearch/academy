"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
} from "lucide-react";
import ContactForm from "./components/ContactForm";
import HeroSection from "@/components/Sections/AcademyHeroSection";

const contactOptions = [
  {
    icon: BookOpen,
    title: "Course Enquiries",
    description:
      "Questions about our courses, learning paths, prerequisites, duration, delivery and fees.",
  },
  {
    icon: Building2,
    title: "Institutional Enquiries",
    description:
      "Corporate training, university programmes, workshops and institutional partnerships.",
  },
  {
    icon: GraduationCap,
    title: "Learner Support",
    description:
      "Assistance with registration, learning programmes, certificates and general learner enquiries.",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      {/* HERO */}
      <HeroSection
        image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2200&q=90"
        imagePosition="center 25%"
        variant="right"
      >
        <div className="max-w-4xl">
          {/* Hero badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 shadow-sm backdrop-blur-md dark:border-blue-400/20 dark:bg-slate-900/70 dark:text-blue-300">
            <MessageCircle className="h-4 w-4" />
            Get in Touch
          </div>

          {/* Hero heading */}
          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
            Let's start a{" "}
            <span className="block text-blue-600 dark:text-blue-300">
              conversation.
            </span>
          </h1>

          {/* Hero description */}
          <p className="mt-7 max-w-3xl text-base leading-8 text-slate-700 dark:text-slate-300 sm:text-lg">
            Whether you are exploring a professional learning programme, seeking
            technical training for your organisation or looking to establish an
            institutional partnership, we would be glad to hear from you.
          </p>

          <div className="my-6 -mb-3 border-t border-gray-200 dark:border-white/10"></div>

          {/* Hero highlights */}
          <div className="mt-10 flex flex-wrap gap-5 text-sm font-medium text-slate-700 dark:text-slate-200">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-blue-600 dark:text-blue-300" />
              Course enquiries
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-blue-600 dark:text-blue-300" />
              Institutional partnerships
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-blue-600 dark:text-blue-300" />
              Learner support
            </span>
          </div>
        </div>
      </HeroSection>

      {/* CONTACT CONTENT */}
      <div className="my-16">
        <ContactForm />
      </div>

      {/* ENQUIRY CATEGORIES */}
      <section className="bg-slate-50 px-6 py-20 transition-colors duration-300 dark:bg-slate-900 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad] dark:text-blue-400">
              How We Can Assist
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#09234b] dark:text-white sm:text-4xl">
              The right support for your needs.
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-400">
              Our team can assist with different aspects of professional
              engineering education and institutional training.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {contactOptions.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg dark:border-white/10 dark:bg-slate-950 dark:hover:border-blue-400/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-[#1262ad] dark:bg-blue-500/10 dark:text-blue-400">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#09234b] dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INSTITUTIONAL CTA */}
      <section className="bg-white px-6 py-20 transition-colors duration-300 dark:bg-slate-950 sm:px-8 lg:px-12 lg:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#09234b] px-7 py-14 sm:px-12 lg:px-16">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#1262ad]/20 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-300">
                For Organisations & Institutions
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Looking to develop your team's technical capabilities?
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-300">
                We work with corporations, universities, government institutions
                and development organisations to develop professional training
                programmes aligned with their technical and institutional
                objectives.
              </p>
            </div>

            <Link
              href="/corporate"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#ed791c] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#d96910]"
            >
              Institutional Training
              <ArrowRight className="h-4.5 w-4.5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
