"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileCheck2,
  Fingerprint,
  GraduationCap,
  LockKeyhole,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";

interface Certificate {
  certificateNumber: string;
  recipientName: string;
  courseName: string;
  issueDate: string;
  status: "valid" | "revoked";
}

export default function VerifyCertificatePage() {
  const [certificateNumber, setCertificateNumber] = useState("");
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleVerification(e: React.FormEvent) {
    e.preventDefault();

    if (!certificateNumber.trim()) {
      setError("Please enter a certificate number.");
      return;
    }

    setLoading(true);
    setError("");
    setCertificate(null);

    try {
      const response = await fetch(
        `/api/certificates/verify?number=${encodeURIComponent(
          certificateNumber.trim(),
        )}`,
      );

      const data = await response.json();

      if (!response.ok || !data.certificate) {
        setError(
          data.message ||
            "We could not find a certificate matching that number.",
        );
        return;
      }

      setCertificate(data.certificate);
    } catch {
      setError(
        "Unable to complete verification at this time. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Main */}
      <section className="relative overflow-hidden px-6 py-20 sm:py-24">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          {/* Heading */}
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-800 shadow-sm">
              <ShieldCheck size={32} strokeWidth={1.7} />
            </div>

            <div className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-orange-600">
              Certificate Authentication
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Verify this <span className="text-blue-800">certificate.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Confirm the authenticity of a certificate issued by STACKGINEER
              Academy. Enter the certificate number below to verify its official
              record.
            </p>
          </div>

          {/* Verification form */}
          <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-9">
            <div className="mb-7">
              <h2 className="text-lg font-bold text-slate-900">
                Certificate verification
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Enter the unique certificate number printed on the certificate
                or use the QR code to open this page.
              </p>
            </div>

            <form onSubmit={handleVerification}>
              <label
                htmlFor="certificateNumber"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Certificate number
              </label>

              <div className="relative">
                <Fingerprint
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="certificateNumber"
                  type="text"
                  value={certificateNumber}
                  onChange={(e) => setCertificateNumber(e.target.value)}
                  placeholder="e.g. SGA-2026-001"
                  className="h-11 w-full rounded-md border border-slate-300 bg-slate-50 pl-12 pr-4 text-base font-medium text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-5 flex h-11 w-full items-center justify-center gap-3 rounded-md bg-blue-900 px-6 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Verifying certificate...
                  </>
                ) : (
                  <>
                    <Search size={19} />
                    Verify Certificate
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            {/* Error */}
            {error && (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                <XCircle className="mt-0.5 shrink-0 text-red-600" size={20} />
                <div>
                  <p className="text-sm font-bold text-red-800">
                    Verification unsuccessful
                  </p>
                  <p className="mt-1 text-sm leading-6 text-red-700">{error}</p>
                </div>
              </div>
            )}

            {/* Result */}
            {certificate && (
              <div className="mt-7 rounded-xl border border-slate-200 bg-white p-5">
                <div
                  className={`flex items-center gap-3 rounded-lg p-4 ${
                    certificate.status === "valid"
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-red-50 text-red-800"
                  }`}
                >
                  {certificate.status === "valid" ? (
                    <CheckCircle2 size={25} />
                  ) : (
                    <XCircle size={25} />
                  )}

                  <div>
                    <p className="font-bold">
                      {certificate.status === "valid"
                        ? "Certificate successfully verified"
                        : "Certificate revoked"}
                    </p>
                    <p className="mt-1 text-xs">
                      {certificate.status === "valid"
                        ? "This certificate matches an official Academy record."
                        : "This certificate is no longer valid."}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Certificate holder
                    </p>
                    <p className="mt-1 font-bold text-slate-900">
                      {certificate.recipientName}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Course completed
                    </p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {certificate.courseName}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Certificate number
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {certificate.certificateNumber}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Date issued
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {certificate.issueDate}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-200 pt-4 text-xs leading-5 text-slate-500">
                  Issued by STACKGINEER Academy, a professional engineering
                  education initiative of STACKGINEER LTD.
                </div>
              </div>
            )}

            {/* Privacy note */}
            <div className="mt-6 flex items-start gap-3 text-xs leading-5 text-slate-500">
              <LockKeyhole
                size={16}
                className="mt-0.5 shrink-0 text-slate-400"
              />
              Certificate verification is provided through official Academy
              records. Only information necessary to confirm certificate
              authenticity is displayed.
            </div>
          </div>

          {/* Supporting information */}
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-800 shadow-sm">
                <Award size={22} />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Official certificates
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Verify certificates issued by STACKGINEER Academy.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-800 shadow-sm">
                <FileCheck2 size={22} />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Reliable verification
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Check certificate details against official records.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-800 shadow-sm">
                <GraduationCap size={22} />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Professional education
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                <Link href="/about" className="text-sky-600 hover:text-sky-500">
                  Learn more
                </Link>{" "}
                about STACKGINEER Academy.
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="mt-14 text-center">
            <p className="text-sm text-slate-500">
              Having trouble verifying a certificate?
            </p>
            <a
              href="/contact"
              className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-blue-800 hover:text-orange-600"
            >
              Contact STACKGINEER Academy
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
