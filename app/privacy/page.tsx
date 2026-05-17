"use client";

import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-900">

      {/* Navbar */}
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              CipherVoice
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Privacy Practices & Governance
            </p>
          </div>

          <div className="hidden items-center gap-8 text-sm text-slate-600 md:flex">

            <Link href="/" className="transition hover:text-slate-900">
              Home
            </Link>

            <Link href="/report" className="transition hover:text-slate-900">
              Submit Report
            </Link>

            <Link href="/track" className="transition hover:text-slate-900">
              Track Report
            </Link>

          </div>
        </div>
      </nav>

      {/* Back */}
      <div className="mx-auto max-w-7xl px-6 pt-8">
        <Link
          href="/"
          className="text-sm font-medium text-slate-500 transition hover:text-slate-900"
        >
          ← Back to Home
        </Link>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          <div>

            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-800">
              Privacy-First Reporting Infrastructure
            </div>

            <h1 className="mt-8 text-5xl font-bold tracking-tight leading-tight text-slate-900 md:text-6xl">
              Responsible reporting starts with privacy-aware systems.
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-slate-600">
              CipherVoice is designed around privacy-by-default principles to
              support secure reporting workflows, controlled organizational
              review systems, and responsible handling of sensitive submissions.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">

              <div className="rounded-full border border-green-100 bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
                Anonymous Tracking Enabled
              </div>

              <div className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                AI Oversight Active
              </div>

              <div className="rounded-full border border-amber-100 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700">
                Controlled Reviewer Access
              </div>

            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm">

            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
              Governance Overview
            </p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
              Privacy-aware infrastructure for sensitive workflows.
            </h2>

            <div className="mt-10 space-y-5">

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">
                  Reviewer Access
                </p>

                <h3 className="mt-2 text-xl font-semibold text-slate-900">
                  Restricted & Controlled
                </h3>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">
                  AI Review Infrastructure
                </p>

                <h3 className="mt-2 text-xl font-semibold text-blue-700">
                  Operational
                </h3>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">
                  Metadata Exposure
                </p>

                <h3 className="mt-2 text-xl font-semibold text-green-700">
                  Minimized
                </h3>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">

          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
              Core Privacy Principles
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
              Privacy protections built into workflow infrastructure.
            </h2>

          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-2xl font-semibold text-slate-900">
                Anonymous Reporting
              </h3>

              <p className="mt-5 leading-relaxed text-slate-600">
                CipherVoice supports anonymous reporting workflows without
                mandatory public identity disclosure wherever possible.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-2xl font-semibold text-slate-900">
                Privacy by Design
              </h3>

              <p className="mt-5 leading-relaxed text-slate-600">
                Privacy-aware protections are integrated directly into
                submission, review, and tracking systems.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-2xl font-semibold text-slate-900">
                Controlled Access
              </h3>

              <p className="mt-5 leading-relaxed text-slate-600">
                Only authorized organizational reviewers may access assigned
                workflow reports.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-2xl font-semibold text-slate-900">
                Metadata Minimization
              </h3>

              <p className="mt-5 leading-relaxed text-slate-600">
                CipherVoice prioritizes reducing unnecessary storage and
                exposure of sensitive metadata.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-2xl font-semibold text-slate-900">
                AI-Assisted Transparency
              </h3>

              <p className="mt-5 leading-relaxed text-slate-600">
                AI systems help organize and summarize submissions while
                maintaining human oversight.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-2xl font-semibold text-slate-900">
                Responsible Governance
              </h3>

              <p className="mt-5 leading-relaxed text-slate-600">
                Review workflows are designed to support accountability and
                ethical organizational handling.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* What CipherVoice Does Not Do */}
      <section className="border-t border-slate-200 bg-[#f8fafc]">
        <div className="mx-auto max-w-7xl px-6 py-24">

          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
              Transparency Commitments
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
              What CipherVoice does not do.
            </h2>

          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">

            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <h3 className="text-xl font-semibold text-slate-900">
                No public identity exposure
              </h3>

              <p className="mt-5 leading-relaxed text-slate-600">
                CipherVoice is designed to reduce unnecessary public exposure
                of reporter identity information.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <h3 className="text-xl font-semibold text-slate-900">
                No automated governance decisions
              </h3>

              <p className="mt-5 leading-relaxed text-slate-600">
                AI systems assist organization workflows but do not replace
                authorized human review decisions.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <h3 className="text-xl font-semibold text-slate-900">
                No unnecessary workflow exposure
              </h3>

              <p className="mt-5 leading-relaxed text-slate-600">
                Sensitive reports are intended to remain within controlled
                governance environments.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* AI Governance */}
      <section className="border-t border-slate-200 bg-[#0f172a]">
        <div className="mx-auto max-w-7xl px-6 py-24">

          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

            <div>

              <p className="text-sm font-semibold uppercase tracking-wide text-blue-300">
                AI & Ethical Review
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight text-white">
                AI assists workflows — it does not replace human judgment.
              </h2>

              <p className="mt-8 text-lg leading-relaxed text-slate-300">
                CipherVoice uses AI-assisted systems to help structure,
                summarize, and organize reports for improved workflow clarity.
              </p>

              <p className="mt-6 text-lg leading-relaxed text-slate-300">
                Final review decisions remain under authorized human oversight.
              </p>

            </div>

            <div className="space-y-6">

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-white">

                <p className="text-sm uppercase tracking-wide text-blue-300">
                  AI Workflow Support
                </p>

                <h3 className="mt-4 text-2xl font-semibold">
                  Structured Review Assistance
                </h3>

                <p className="mt-5 leading-relaxed text-slate-300">
                  AI-generated summaries help improve reviewer efficiency,
                  workflow readability, and organizational handling consistency.
                </p>

              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-white">

                <p className="text-sm uppercase tracking-wide text-blue-300">
                  Human Oversight
                </p>

                <h3 className="mt-4 text-2xl font-semibold">
                  Responsible Governance
                </h3>

                <p className="mt-5 leading-relaxed text-slate-300">
                  Sensitive review workflows require human assessment,
                  accountability, and ethical organizational handling.
                </p>

              </div>

            </div>
          </div>
        </div>
      </section>

      
    </main>
  );
}