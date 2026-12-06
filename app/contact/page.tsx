"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock3,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";

const enquiryTypes = [
  "Course Information",
  "Learning Paths",
  "Course Registration",
  "Corporate & Institutional Training",
  "University & Academic Partnerships",
  "Certificates & Verification",
  "General Enquiry",
];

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
  const [form, setForm] = useState({
    name: "",
    email: "",
    organisation: "",
    enquiryType: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      form.subject || form.enquiryType || "Website Enquiry",
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
        `Email: ${form.email}\n` +
        `Organisation: ${form.organisation || "Not provided"}\n` +
        `Enquiry Type: ${form.enquiryType}\n\n` +
        `Message:\n${form.message}`,
    );

    window.location.href = `mailto:info@stackgineer.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#061a38]">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#1262ad]/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#ed791c]/10 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:48px_48px]" />
        </div>

        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12 lg:py-28">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
              <MessageCircle className="h-4 w-4" />
              Get in Touch
            </div>

            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Let's start a
              <span className="block text-blue-300">conversation.</span>
            </h1>

            <p className="mt-7 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              Whether you are exploring a professional learning programme,
              seeking technical training for your organisation or looking to
              establish an institutional partnership, we would be glad to hear
              from you.
            </p>

            <div className="mt-10 flex flex-wrap gap-5 text-sm font-medium text-slate-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-300" />
                Course enquiries
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-300" />
                Institutional partnerships
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-300" />
                Learner support
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* LEFT INFORMATION */}
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad]">
              Contact Information
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#09234b] sm:text-4xl">
              How can we help you?
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Get in touch with our team for information about our professional
              engineering education programmes, training opportunities and
              institutional services.
            </p>

            <div className="mt-10 space-y-7">
              <a
                href="mailto:info@stackgineer.com"
                className="group flex items-start gap-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1262ad] transition group-hover:bg-[#1262ad] group-hover:text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Email Us
                  </p>
                  <p className="mt-1 text-base font-bold text-[#09234b] group-hover:text-[#1262ad]">
                    info@stackgineer.com
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    General and programme enquiries
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1262ad]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Location
                  </p>
                  <p className="mt-1 text-base font-bold text-[#09234b]">
                    Nairobi, Kenya
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Serving learners and institutions locally and
                    internationally
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1262ad]">
                  <Clock3 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Office Hours
                  </p>
                  <p className="mt-1 text-base font-bold text-[#09234b]">
                    Monday – Friday
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    8:30 AM – 4:30 PM (EAT)
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Saturday: 9:00 AM – 1:00 PM (EAT)
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-7">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-[#1262ad]" />
                <h3 className="font-bold text-[#09234b]">
                  Your Enquiry Matters
                </h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                We value every enquiry and aim to direct it to the appropriate
                team. Please provide sufficient information so that we can
                understand your requirements and respond appropriately.
              </p>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
            <div className="mb-9">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad]">
                Send Us a Message
              </p>
              <h2 className="mt-3 text-2xl font-bold text-[#09234b] sm:text-3xl">
                Submit an Enquiry
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                Complete the form below and tell us how we can assist you.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#1262ad]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#09234b]">
                  Your email application has been opened.
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Please review and send the prepared email in your email
                  application to complete your enquiry.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-bold text-[#1262ad] hover:text-[#ed791c]"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#1262ad] focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#1262ad] focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="organisation"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Organisation
                    <span className="ml-2 font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="organisation"
                    name="organisation"
                    value={form.organisation}
                    onChange={handleChange}
                    placeholder="Company, university or institution"
                    className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#1262ad] focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiryType"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Enquiry Type <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="enquiryType"
                      name="enquiryType"
                      required
                      value={form.enquiryType}
                      onChange={handleChange}
                      className="w-full appearance-none rounded-md border border-slate-200 bg-white px-4 py-3 pr-10 text-sm text-slate-700 outline-none transition focus:border-[#1262ad] focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="" disabled>
                        Select an enquiry category
                      </option>
                      {enquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What is your enquiry about?"
                    className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#1262ad] focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Please provide details about your enquiry..."
                    className="w-full resize-y rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#1262ad] focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1262ad]" />
                  <p className="text-xs leading-6 text-slate-500">
                    The information you provide will be used to respond to your
                    enquiry. Please do not include passwords, payment details or
                    other sensitive information.
                  </p>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-md bg-[#09234b] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#1262ad]"
                >
                  Send Enquiry
                  <Send className="h-4 w-4" />
                </button>

                <p className="text-center text-xs leading-6 text-slate-400">
                  Your email application will open with your enquiry prepared
                  for sending.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ENQUIRY CATEGORIES */}
      <section className="bg-slate-50 px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1262ad]">
              How We Can Assist
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#09234b] sm:text-4xl">
              The right support for your needs.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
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
                  className="rounded-xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-[#1262ad]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-[#09234b]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INSTITUTIONAL CTA */}
      <section className="px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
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
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-[#ed791c] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#d96910]"
            >
              Institutional Training
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
