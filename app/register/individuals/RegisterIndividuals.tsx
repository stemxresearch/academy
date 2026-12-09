"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";

import { courseData } from "../_data/organizations";
import { getPublishedCourses } from "@/config/courses";
import { SECTION_STYLES } from "@/utils/CSS";

const initialForm = {
  fullName: "",
  organization: "",
  email: "",
  phone: "",
  courseName: "",
  experience: "",
  technologies: "",
  delivery: "",
  schedule: "",
  goals: "",
};

type SelectionType = "learningPath" | "singleCourse";

export function RegisterIndividuals() {
  const searchParams = useSearchParams();

  const [form, setForm] = useState(initialForm);

  const [selectionType, setSelectionType] =
    useState<SelectionType>("learningPath");

  const [submitting, setSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const publishedCourses = getPublishedCourses();

  // Populate registration form using URL parameters
  useEffect(() => {
    const type = searchParams.get("type");
    const course = searchParams.get("course");

    const validSelectionType: SelectionType =
      type === "singleCourse" ? "singleCourse" : "learningPath";

    const availableCourses =
      validSelectionType === "learningPath"
        ? courseData.map((path) => path.title)
        : publishedCourses.map((item) => item.title);

    const selectedCourse =
      course &&
      (availableCourses.includes(course) || course === "Other / Not sure")
        ? course
        : "";

    setSelectionType(validSelectionType);

    setForm((prev) => ({
      ...prev,
      fullName: searchParams.get("fullName") || prev.fullName,
      organization:
        searchParams.get("organization") || prev.organization,
      email: searchParams.get("email") || prev.email,
      phone: searchParams.get("phone") || prev.phone,
      courseName: selectedCourse || prev.courseName,
    }));
  }, [searchParams, publishedCourses]);

  const updateField = (
    field: keyof typeof initialForm,
    value: string,
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSelectionChange = (type: SelectionType) => {
    setSelectionType(type);

    setForm((prev) => ({
      ...prev,
      courseName: "",
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmitting(true);
    setFormMessage("");

    try {
      const response = await fetch("/api/training-enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          selectionType,
          enquiryType: "individual",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to submit your registration.",
        );
      }

      setFormMessage(
        result.message ||
          "Your registration enquiry has been submitted successfully. We will get back to you shortly.",
      );

      setForm(initialForm);
      setSelectionType("learningPath");
    } catch (error) {
      setFormMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.25 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300";

  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 transition-colors duration-300 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:gap-14">
        {/* Introduction */}
        <div className="relative overflow-hidden rounded-2xl bg-slate-900 p-8 text-white sm:p-10 lg:col-span-5">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="relative z-10">
            <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
              <GraduationCap size={30} />
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-sky-400">
              Individual Registration
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight sm:text-4xl">
              Invest in your professional engineering skills.
            </h2>

            <p className="mb-10 leading-relaxed text-slate-300">
              Take the next step in your software engineering journey.
              Register for a structured learning path or choose an
              individual course based on your professional development
              goals.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <CheckCircle2
                  className="mt-1 shrink-0 text-sky-400"
                  size={20}
                />
                <div>
                  <h3 className="font-semibold">
                    Structured Learning Paths
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    Follow a progressive curriculum designed to develop
                    practical, professional engineering capabilities.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CheckCircle2
                  className="mt-1 shrink-0 text-sky-400"
                  size={20}
                />
                <div>
                  <h3 className="font-semibold">Individual Courses</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    Focus on a specific technology, tool or engineering
                    competency.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CheckCircle2
                  className="mt-1 shrink-0 text-sky-400"
                  size={20}
                />
                <div>
                  <h3 className="font-semibold">Flexible Learning</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    Choose a suitable delivery format and learning
                    schedule.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-slate-700 pt-6">
              <p className="text-sm leading-relaxed text-slate-400">
                Complete the registration form and our team will contact
                you to discuss your learning requirements.
              </p>
            </div>
          </div>
        </div>

        {/* Registration Form */}
        <div className="lg:col-span-7">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Register for Training
            </h2>

            <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
              Tell us about yourself and the skills you would like to
              develop.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div>
              <h3 className={SECTION_STYLES}>
                Personal Information
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className={labelClass}>
                    Full Name
                  </label>

                  <input
                    id="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) =>
                      updateField("fullName", e.target.value)
                    }
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="organization" className={labelClass}>
                    Organization
                  </label>

                  <input
                    id="organization"
                    type="text"
                    required
                    value={form.organization}
                    onChange={(e) =>
                      updateField("organization", e.target.value)
                    }
                    placeholder="Organization / institution (if applicable)"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      updateField("email", e.target.value)
                    }
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      updateField("phone", e.target.value)
                    }
                    placeholder="+254 700 000 000"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Learning Requirements */}
            <div>
              <h3 className={SECTION_STYLES}>
                Learning Requirements
              </h3>

              {/* Selection Type */}
              <div className="mb-5">
                <label className={labelClass}>
                  What would you like to register for?
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectionChange("learningPath")
                    }
                    aria-pressed={selectionType === "learningPath"}
                    className={`rounded-lg border px-4 py-1 text-sm font-semibold transition ${
                      selectionType === "learningPath"
                        ? "border-sky-600 bg-sky-600 text-white shadow-sm"
                        : "border-slate-300 bg-white text-slate-700 hover:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    }`}
                  >
                    Learning Path
                    <span className="mt-1 block text-xs font-normal opacity-80">
                      Structured programme
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleSelectionChange("singleCourse")
                    }
                    aria-pressed={selectionType === "singleCourse"}
                    className={`rounded-lg border px-4 py-1 text-sm font-semibold transition ${
                      selectionType === "singleCourse"
                        ? "border-sky-600 bg-sky-600 text-white shadow-sm"
                        : "border-slate-300 bg-white text-slate-700 hover:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    }`}
                  >
                    Single Course
                    <span className="mt-1 block text-xs font-normal opacity-80">
                      Individual course
                    </span>
                  </button>
                </div>
              </div>

              {/* Dynamic Selection Dropdown */}
              <div className="mb-5">
                <label htmlFor="courseName" className={labelClass}>
                  {selectionType === "learningPath"
                    ? "Select Learning Path"
                    : "Select Course"}
                </label>

                <select
                  id="courseName"
                  required
                  value={form.courseName}
                  onChange={(e) =>
                    updateField("courseName", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">
                    {selectionType === "learningPath"
                      ? "Choose a learning path"
                      : "Choose a course"}
                  </option>

                  {selectionType === "learningPath"
                    ? courseData.map((path) => (
                        <option key={path.number} value={path.title}>
                          {path.title}
                        </option>
                      ))
                    : publishedCourses.map((course) => (
                        <option
                          key={course.slug}
                          value={course.title}
                        >
                          {course.title}
                        </option>
                      ))}

                  <option value="Other / Not sure">
                    Other / Not sure
                  </option>
                </select>

                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {selectionType === "learningPath"
                    ? "Choose a learning path to follow a structured programme of related courses."
                    : "Choose an individual course to focus on a specific technology or engineering skill."}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="experience" className={labelClass}>
                    Current Experience Level
                  </label>

                  <select
                    id="experience"
                    required
                    value={form.experience}
                    onChange={(e) =>
                      updateField("experience", e.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="">Select experience level</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Professional">
                      Working Professional
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="technologies" className={labelClass}>
                    Relevant Technologies / Skills
                  </label>

                  <input
                    id="technologies"
                    type="text"
                    value={form.technologies}
                    onChange={(e) =>
                      updateField("technologies", e.target.value)
                    }
                    placeholder="e.g. Python, JavaScript, SQL"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Learning Preferences */}
            <div>
              <h3 className={SECTION_STYLES}>
                Learning Preferences
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="delivery" className={labelClass}>
                    Preferred Delivery Mode
                  </label>

                  <select
                    id="delivery"
                    required
                    value={form.delivery}
                    onChange={(e) =>
                      updateField("delivery", e.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="">Select delivery mode</option>
                    <option value="Classroom">Classroom</option>
                    <option value="Live Online">Live Online</option>
                    <option value="Blended">Blended</option>
                    <option value="Self-Paced">Self-Paced</option>
                    <option value="Not yet decided">
                      Not yet decided
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="schedule" className={labelClass}>
                    Preferred Schedule
                  </label>

                  <select
                    id="schedule"
                    required
                    value={form.schedule}
                    onChange={(e) =>
                      updateField("schedule", e.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="">Select preferred schedule</option>
                    <option value="Weekdays">Weekdays</option>
                    <option value="Weekends">Weekends</option>
                    <option value="Evenings">Evenings</option>
                    <option value="Flexible">Flexible</option>
                    <option value="Not yet decided">
                      Not yet decided
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* Learning Objectives */}
            <div>
              <h3 className={SECTION_STYLES}>
                Learning Objectives
              </h3>

              <div>
                <label htmlFor="goals" className={labelClass}>
                  What would you like to achieve?
                </label>

                <textarea
                  id="goals"
                  rows={7}
                  value={form.goals}
                  onChange={(e) =>
                    updateField("goals", e.target.value)
                  }
                  placeholder="Briefly describe your learning objectives, career goals or specific skills you would like to develop..."
                  className={inputClass}
                />
              </div>
            </div>

            {/* Submission Message */}
            {formMessage && (
              <div
                role="status"
                className="rounded-lg border border-sky-200 bg-sky-50 p-4 text-sm text-sky-800 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300"
              >
                {formMessage}
              </div>
            )}

            {/* Submit */}
            <div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-sky-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {submitting
                  ? "Submitting..."
                  : "Submit Registration"}

                {!submitting && <ArrowRight size={18} />}
              </button>

              <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                By submitting this form, you are expressing interest
                in training with STACKGINEER Academy. Our team will
                contact you to discuss the next steps.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}