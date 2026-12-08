"use client";

import { ArrowRight, Building2Icon, CheckCircle2Icon } from "lucide-react";
import { FormEvent, useState } from "react";
import { courseData } from "../_data/organizations";
import { SECTION_STYLES } from "@/utils/CSS";

export function RegisterOrganizations() {
  const [form, setForm] = useState({
    organisation: "",
    contactName: "",
    email: "",
    phone: "",
    courseName: "",
    technologies: "",
    participants: "",
    experience: "",
    delivery: "",
    schedule: "",
    requirements: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFormMessage("");

    try {
      const response = await fetch("/api/training-enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to submit your enquiry.");
      }

      setFormMessage(
        "Thank you. Your training enquiry has been submitted successfully.",
      );

      setForm({
        organisation: "",
        contactName: "",
        email: "",
        phone: "",
        courseName: "",
        technologies: "",
        participants: "",
        experience: "",
        delivery: "",
        schedule: "",
        requirements: "",
      });
    } catch (error) {
      setFormMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="request-training"
      className="scroll-mt-16 px-6 py-12 md:px-10 md:py-16"
    >
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-950/5 dark:border-white/10 dark:bg-gray-900 dark:shadow-black/20 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Form introduction */}
        <div className="relative overflow-hidden bg-gray-950 p-8 text-white">
          <div className="absolute -right-28 -top-28 h-80 w-80 rounded-full bg-blue-600/30 blur-[90px]" />
          <div className="absolute -bottom-36 -left-28 h-80 w-80 rounded-full bg-indigo-600/20 blur-[90px]" />

          <div className="relative">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
              <Building2Icon className="h-6 w-6" />
            </div>

            <p className="mt-9 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
              Start a conversation
            </p>

            <h2 className="mt-4 text-2xl font-semibold leading-tight md:text-3xl">
              Let's design your training programme.
            </h2>

            <p className="mt-6 text-sm leading-7 text-gray-300">
              Tell us what your organisation wants to achieve. We will use this
              information to understand your requirements and discuss an
              appropriate training solution.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-8">
              {[
                "Share your training objectives",
                "Identify relevant technologies",
                "Define your workforce requirements",
                "Discuss a suitable programme",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-gray-300"
                >
                  <CheckCircle2Icon className="h-4 w-4 shrink-0 text-blue-400" />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-white/10 bg-white/4 p-5">
              <p className="text-sm font-semibold text-white">
                Not sure what training your team needs?
              </p>
              <p className="mt-2 text-sm leading-6 text-gray-400">
                You can describe your organisational objectives and let us
                discuss suitable training areas and technologies with you.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="p-7 md:p-10 lg:p-12">
          <div className="mb-8">
            <h3 className="text-xl font-semibold">
              Training enquiry for organizations
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
              Complete the details below to help us understand your
              requirements.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Organisation & Contact */}
            <div>
              <h3 className={SECTION_STYLES}>Organisation & Contact</h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="organisation"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Organisation name *
                  </label>
                  <input
                    id="organisation"
                    required
                    value={form.organisation}
                    onChange={(e) =>
                      updateField("organisation", e.target.value)
                    }
                    placeholder="Your organisation"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-white/10 dark:bg-gray-950 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactName"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Contact person *
                  </label>
                  <input
                    id="contactName"
                    required
                    value={form.contactName}
                    onChange={(e) => updateField("contactName", e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-white/10 dark:bg-gray-950 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Work email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="name@organisation.com"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-white/10 dark:bg-gray-950 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Phone number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+254 721 xxx xxx"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-white/10 dark:bg-gray-950 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* Training Requirements */}
            <div>
              <h3 className={SECTION_STYLES}>Training Requirements</h3>

              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="courseName"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Course name *
                    </label>
                    <select
                      id="courseName"
                      required
                      value={form.courseName}
                      onChange={(e) =>
                        updateField("courseName", e.target.value)
                      }
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-white/10 dark:bg-gray-950 dark:text-white"
                    >
                      <option value="">Select a course</option>
                      {courseData.map((area) => (
                        <option key={area.number} value={area.title}>
                          {area.title}
                        </option>
                      ))}
                      <option value="Multiple training areas">
                        Multiple training areas
                      </option>
                      <option value="Other / Not sure">Other / Not sure</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="technologies"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Software or technologies
                    </label>
                    <input
                      id="technologies"
                      value={form.technologies}
                      onChange={(e) =>
                        updateField("technologies", e.target.value)
                      }
                      placeholder="e.g. Python, R, SQL, Power BI, Stata"
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-white/10 dark:bg-gray-950 dark:text-white"
                    />
                    <p className="mt-2 text-xs leading-5 text-gray-500 dark:text-gray-500">
                      You can specify particular software or leave this blank if
                      you need guidance.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="participants"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Expected participants *
                    </label>
                    <input
                      id="participants"
                      type="number"
                      required
                      min={1}
                      max={24}
                      step={1}
                      value={form.participants}
                      onChange={(e) =>
                        updateField("participants", e.target.value)
                      }
                      placeholder="Enter number of participants (1–24)"
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-500 dark:border-white/10 dark:bg-gray-950 dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="experience"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Participants' experience
                    </label>
                    <select
                      id="experience"
                      value={form.experience}
                      onChange={(e) =>
                        updateField("experience", e.target.value)
                      }
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-500 dark:border-white/10 dark:bg-gray-950 dark:text-white"
                    >
                      <option value="">Select experience</option>
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                      <option>Mixed experience levels</option>
                      <option>Not yet determined</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Training Preferences */}
            <div>
              <h3 className={SECTION_STYLES}>Training Preferences</h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="delivery"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Preferred delivery *
                  </label>
                  <select
                    id="delivery"
                    required
                    value={form.delivery}
                    onChange={(e) => updateField("delivery", e.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-500 dark:border-white/10 dark:bg-gray-950 dark:text-white"
                  >
                    <option value="">Select delivery</option>
                    <option>In-person</option>
                    <option>Online</option>
                    <option>Hybrid</option>
                    <option>Not yet decided</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="schedule"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Preferred schedule
                  </label>
                  <input
                    id="schedule"
                    value={form.schedule}
                    onChange={(e) => updateField("schedule", e.target.value)}
                    placeholder="e.g. November 2026"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 dark:border-white/10 dark:bg-gray-950 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* Training Objectives */}
            <div>
              <h3 className={SECTION_STYLES}>Training Objectives</h3>

              <div>
                <label
                  htmlFor="requirements"
                  className="mb-2 block text-sm font-semibold"
                >
                  Tell us about your requirements *
                </label>
                <textarea
                  id="requirements"
                  required
                  rows={7}
                  value={form.requirements}
                  onChange={(e) => updateField("requirements", e.target.value)}
                  placeholder="Describe your organisation's training objectives, the capabilities you want your team to develop, preferred topics or any other requirements."
                  className="w-full resize-y rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm leading-6 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-white/10 dark:bg-gray-950 dark:text-white"
                />
              </div>
            </div>

            {/* Submission Message */}
            {formMessage && (
              <div
                role="status"
                className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-800 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-200"
              >
                {formMessage}
              </div>
            )}

            {/* Submit */}
            <div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting
                  ? "Submitting enquiry..."
                  : "Submit Training Enquiry"}
                {!submitting && <ArrowRight className="h-4 w-4" />}
              </button>

              <p className="mt-4 text-center text-sm italic leading-5 text-gray-500 dark:text-gray-500">
                Submitting this form allows our team to contact you about your
                organisation's training requirements.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
