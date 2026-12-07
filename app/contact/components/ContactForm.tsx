"use client";

import { useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent } from "react";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { showErrorToast, showSuccessToast } from "@/utils/toastUtils";

import {
  Send,
  CheckCircle,
  AlertCircle,
  User,
  Mail,
  MessageSquare,
  Building2,
  Phone,
  Loader2,
  Sparkles,
  MapPin,
  Clock,
  Shield,
  Zap,
  MailIcon,
} from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { CONST_COMPANY } from "@/config/company";
import { CONST_SOCIAL } from "@/config/socials";

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  priority: "low" | "medium" | "high";
  source: string;
  newsletter: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const MAX_MESSAGE_LENGTH = 2000;

const INITIAL_FORM_DATA: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  subject: "",
  message: "",
  priority: "medium",
  source: "website",
  newsletter: false,
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (
    fieldName: keyof FormErrors,
    data: FormData,
  ): string | undefined => {
    if (fieldName === "name") {
      if (!data.name.trim()) {
        return "Name is required";
      }

      if (data.name.trim().length < 2) {
        return "Name must be at least 2 characters";
      }
    }

    if (fieldName === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!data.email.trim()) {
        return "Email is required";
      }

      if (!emailRegex.test(data.email.trim())) {
        return "Please enter a valid email address";
      }
    }

    if (fieldName === "message") {
      if (!data.message.trim()) {
        return "Message is required";
      }

      if (data.message.trim().length < 10) {
        return "Message must be at least 10 characters";
      }
    }

    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    const nameError = validateField("name", formData);
    const emailError = validateField("email", formData);
    const messageError = validateField("message", formData);

    if (nameError) newErrors.name = nameError;
    if (emailError) newErrors.email = emailError;
    if (messageError) newErrors.message = messageError;

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;

    const nextValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    if (name === "message" && typeof nextValue === "string") {
      if (nextValue.length > MAX_MESSAGE_LENGTH) return;
    }

    const updatedData = {
      ...formData,
      [name]: nextValue,
    };

    setFormData(updatedData);

    if (name in errors) {
      const fieldName = name as keyof FormErrors;
      const error = validateField(fieldName, updatedData);

      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  };

  const handleBlur = (
    e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    if (name in errors || ["name", "email", "message"].includes(name)) {
      const fieldName = name as keyof FormErrors;
      const error = validateField(fieldName, formData);

      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setTouched({
      name: true,
      email: true,
      message: true,
    });

    if (!validateForm()) {
      const firstError = document.querySelector('[data-error="true"]');

      if (firstError) {
        firstError.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }

      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/send-email-contact-us", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        showErrorToast(
          result?.message ||
            result?.error ||
            "Failed to send your message. Please try again.",
        );
        return;
      }

      showSuccessToast(
        result?.message ||
          "Your message has been sent successfully. We will get back to you shortly.",
      );

      setFormData(INITIAL_FORM_DATA);
      setErrors({});
      setTouched({});
    } catch (error) {
      console.error("Contact form submission error:", error);

      showErrorToast(
        "Unable to send your message at the moment. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const remainingChars = MAX_MESSAGE_LENGTH - formData.message.length;
  const isAtLimit = remainingChars === 0;

  return (
    <div>
      {/* Main Contact Section */}
      <section className="relative mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
              {/* Form Header */}
              <div className="border-b border-blue-200 bg-blue-100 px-5 py-4 dark:border-blue-800 dark:bg-blue-900/30">
                <h2 className="mb-1 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                  Let&apos;s Start a Conversation
                </h2>

                <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
                  Tell us about your requirements, project, or enquiry. Our team
                  will review your message and get back to you.
                </p>
              </div>

              {/* Form Body */}
              <form
                onSubmit={handleSubmit}
                className="space-y-6 p-5 md:p-6"
                noValidate
              >
                {/* Name and Email */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <User className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                      </div>

                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        autoComplete="name"
                        required
                        aria-required="true"
                        aria-invalid={!!(errors.name && touched.name)}
                        aria-describedby={
                          errors.name && touched.name ? "name-error" : undefined
                        }
                        data-error={!!(errors.name && touched.name)}
                        className={`w-full rounded-lg border bg-gray-50 py-2 pl-10 pr-4 transition-all focus:outline-none focus:ring-1 dark:bg-gray-900 dark:text-white ${
                          errors.name && touched.name
                            ? "border-red-500 focus:ring-red-500"
                            : "border-gray-200 focus:border-transparent focus:ring-gray-300 dark:border-gray-700"
                        }`}
                        placeholder="John Doe"
                      />
                    </div>

                    {errors.name && touched.name && (
                      <p
                        id="name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-sm text-red-500"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Mail className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                      </div>

                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        autoComplete="email"
                        required
                        aria-required="true"
                        aria-invalid={!!(errors.email && touched.email)}
                        aria-describedby={
                          errors.email && touched.email
                            ? "email-error"
                            : undefined
                        }
                        data-error={!!(errors.email && touched.email)}
                        className={`w-full rounded-lg border bg-gray-50 py-2 pl-10 pr-4 transition-all focus:border-transparent focus:outline-none focus:ring-1 dark:bg-gray-900 dark:text-white ${
                          errors.email && touched.email
                            ? "border-red-500 focus:ring-red-500"
                            : "border-gray-200 focus:ring-blue-500 dark:border-gray-700"
                        }`}
                        placeholder="john@example.com"
                      />
                    </div>

                    {errors.email && touched.email && (
                      <p
                        id="email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-sm text-red-500"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone and Company */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Phone Number
                    </label>

                    <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Phone className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                      </div>

                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                        className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 transition-all focus:border-transparent focus:outline-none focus:ring-1 focus:ring-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        placeholder={CONST_COMPANY.contact.phones.phone1.number}
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label
                      htmlFor="company"
                      className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Company
                    </label>

                    <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Building2 className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                      </div>

                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        autoComplete="organization"
                        className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 transition-all focus:border-transparent focus:outline-none focus:ring-1 focus:ring-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        placeholder={CONST_COMPANY.company.brandName}
                      />
                    </div>
                  </div>
                </div>

                {/* Priority and Subject */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* Priority */}
                  <div>
                    <label
                      htmlFor="priority"
                      className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Priority Level
                    </label>

                    <select
                      id="priority"
                      name="priority"
                      value={formData.priority}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 transition-all focus:border-transparent focus:outline-none focus:ring-1 focus:ring-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    >
                      <option value="low">Low - General Inquiry</option>
                      <option value="medium">Medium - Important</option>
                      <option value="high">High - Urgent</option>
                    </select>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Subject
                    </label>

                    <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <MessageSquare className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                      </div>

                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 transition-all focus:border-transparent focus:outline-none focus:ring-1 focus:ring-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        placeholder="What is this about?"
                      />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows={7}
                    maxLength={MAX_MESSAGE_LENGTH}
                    required
                    aria-required="true"
                    aria-invalid={!!(errors.message && touched.message)}
                    aria-describedby={
                      errors.message && touched.message
                        ? "message-error message-counter"
                        : "message-counter"
                    }
                    data-error={!!(errors.message && touched.message)}
                    className={`w-full resize-none rounded-lg border bg-gray-50 p-3 transition-all focus:outline-none focus:ring-1 dark:bg-gray-900 dark:text-white ${
                      errors.message && touched.message
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-200 focus:border-transparent focus:ring-gray-300 dark:border-gray-700"
                    }`}
                    placeholder={`Tell us about your project, requirements, or how we can help... (max ${MAX_MESSAGE_LENGTH} characters)`}
                  />

                  <div className="mt-1 flex items-start justify-between gap-4">
                    <div>
                      {errors.message && touched.message && (
                        <p
                          id="message-error"
                          role="alert"
                          className="flex items-center gap-1 text-sm text-red-500"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <span
                      id="message-counter"
                      className={`ml-auto shrink-0 text-sm font-medium ${
                        isAtLimit
                          ? "text-red-500"
                          : remainingChars <= 100
                            ? "text-orange-500"
                            : "text-gray-400 dark:text-gray-500"
                      }`}
                    >
                      {formData.message.length}/{MAX_MESSAGE_LENGTH}
                      {isAtLimit && " - Limit reached"}
                    </span>
                  </div>
                </div>

                {/* Newsletter Subscription */}
                <div className="flex items-start gap-3 -mt-5">
                  <input
                    type="checkbox"
                    id="newsletter"
                    name="newsletter"
                    checked={formData.newsletter}
                    onChange={handleChange}
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                  />

                  <label
                    htmlFor="newsletter"
                    className="text-sm text-gray-600 dark:text-gray-300"
                  >
                    Subscribe to our newsletter for updates, tips, and
                    resources.
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-3 rounded-lg bg-sky-500 px-6 py-3 text-[15px] font-semibold text-white shadow-lg transition-all hover:bg-sky-600 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Send Message
                    </>
                  )}
                </button>

                {/* Trust Indicators */}
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-gray-100 pt-4 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Personalised Response</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-500" />
                    <span>Respect for Your Privacy</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-green-500" />
                    <span>Direct Communication</span>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Contact Sidebar */}
          <div className="space-y-6 lg:col-span-2">
            {/* Contact Information */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xl dark:border-gray-700 dark:bg-gray-800">
              <h3 className="mb-6 text-base font-semibold text-gray-900 dark:text-white">
                Contact Information
              </h3>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
                    <Mail className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Email
                    </p>

                    <a
                      href={`mailto:${CONST_COMPANY.contact.emailHello}`}
                      className="break-all text-[15px] font-semibold text-gray-900 transition-colors hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                    >
                      {CONST_COMPANY.contact.emailHello}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30">
                    <Phone className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Phone
                    </p>

                    <p>
                      <a
                        href={CONST_COMPANY.contact.phones.phone1.href}
                        className="text-[15px] font-semibold text-gray-900 transition-colors hover:text-purple-600 dark:text-white dark:hover:text-purple-400"
                      >
                        {CONST_COMPANY.contact.phones.phone1.number}
                      </a>
                    </p>

                    <p>
                      <a
                        href={CONST_COMPANY.contact.phones.phone2.href}
                        className="text-[15px] font-semibold text-gray-900 transition-colors hover:text-purple-600 dark:text-white dark:hover:text-purple-400"
                      >
                        {CONST_COMPANY.contact.phones.phone2.number}
                      </a>
                    </p>
                  </div>
                </div>

                {/* Office Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 dark:bg-green-900/30">
                    <MapPin className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Office Address
                    </p>

                    <p className="text-[15px] font-semibold text-gray-900 dark:text-white">
                      {CONST_COMPANY.address.headOffice.building},{" "}
                      {CONST_COMPANY.address.headOffice.floor}
                    </p>

                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {CONST_COMPANY.address.headOffice.street},{" "}
                      {CONST_COMPANY.address.headOffice.town}
                    </p>

                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {CONST_COMPANY.address.headOffice.city},{" "}
                      {CONST_COMPANY.address.headOffice.country}
                    </p>
                  </div>
                </div>

                {/* Postal Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-900/30">
                    <MailIcon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Postal Address
                    </p>

                    <p className="text-[15px] font-semibold text-gray-900 dark:text-white">
                      P.O. Box 59345-00100
                    </p>

                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      General Post Office (GPO)
                    </p>

                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Nairobi, Kenya
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xl dark:border-gray-700 dark:bg-gray-800">
              <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-gray-900 dark:text-white">
                <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                Business Hours
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-2 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-300">
                    Monday - Friday
                  </span>

                  <span className="font-semibold text-gray-900 dark:text-white">
                    8:30 AM - 4:30 PM
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-2 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-300">
                    Saturday
                  </span>

                  <span className="font-semibold text-gray-900 dark:text-white">
                    9:00 AM - 1:00 PM
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-300">
                    Sunday
                  </span>

                  <span className="font-semibold text-red-500">Closed</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-5 shadow-xl dark:border-gray-700 dark:bg-gray-800">
              <h3 className="mb-6 text-center text-base font-semibold text-gray-900 dark:text-white">
                Follow Us
              </h3>

              <div className="flex justify-center gap-3">
                <a
                  href={CONST_SOCIAL.xTwitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 transition-all hover:scale-105 hover:bg-blue-100 dark:bg-gray-700 dark:hover:bg-blue-900/30"
                  aria-label="X (Twitter)"
                >
                  <FaXTwitter className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </a>

                <a
                  href={CONST_SOCIAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 transition-all hover:scale-105 hover:bg-blue-100 dark:bg-gray-700 dark:hover:bg-blue-900/30"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </a>

                <a
                  href={CONST_SOCIAL.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 transition-all hover:scale-105 hover:bg-blue-100 dark:bg-gray-700 dark:hover:bg-blue-900/30"
                  aria-label="GitHub"
                >
                  <FaGithub className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </a>

                <a
                  href={CONST_SOCIAL.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 transition-all hover:scale-105 hover:bg-blue-100 dark:bg-gray-700 dark:hover:bg-blue-900/30"
                  aria-label="YouTube"
                >
                  <FaYoutube className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ToastContainer />
    </div>
  );
}
