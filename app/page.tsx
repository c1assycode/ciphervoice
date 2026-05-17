"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {

  const [reports, setReports] = useState<any[]>([]);
  const [latestReport, setLatestReport] = useState<any>(null);

  useEffect(() => {

    async function fetchReports() {

      const { data, error } = await supabase
        .from("reports")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {

        setReports(data);

        if (data.length > 0) {
          setLatestReport(data[0]);
        }
      }
    }

    fetchReports();

  }, []);

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-[#111827]">
      
      {/* Navbar */}
      <nav className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              CipherVoice
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              Secure Reporting Infrastructure
            </p>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a
              href="#features"
              className="hover:text-slate-900 transition"
            >
              Features
            </a>

            <a
              href="#privacy"
              className="hover:text-slate-900 transition"
            >
              Privacy
            </a>

            <a
              href="#organizations"
              className="hover:text-slate-900 transition"
            >
              Organizations
            </a>

            <a
              href="#documentation"
              className="hover:text-slate-900 transition"
            >
              Documentation
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left Content */}
          <div>

            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-800 text-sm font-medium">
              Verified Privacy-First Reporting Infrastructure
            </div>

            <h1 className="mt-8 text-5xl md:text-6xl font-bold tracking-tight leading-tight text-slate-900">
              Protecting voices that deserve to be heard.
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-600 max-w-2xl">
              CipherVoice enables organizations to manage sensitive reports
              through secure anonymous workflows, AI-assisted complaint
              structuring, and privacy-focused infrastructure designed to
              reduce retaliation risks and improve reporting transparency.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">

              <Link
                href="/report"
                className="px-7 py-4 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition text-center"
              >
                Submit Secure Report
              </Link>

              <Link
                href="/track"
                className="px-7 py-4 rounded-xl border border-slate-300 bg-slate-700 text-white font-medium hover:bg-slate-50 transition text-center"
              >
                Track Existing Report
              </Link>

            </div>

            {/* Trust Indicators */}
            <div className="mt-12 grid sm:grid-cols-3 gap-4">

              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold text-slate-900">
                  Anonymous Reporting
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Reports remain separated from identity data wherever possible.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold text-slate-900">
                  AI-Assisted Review
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  AI helps structure complaints for faster and more organized review.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold text-slate-900">
                  Verified Organizations
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Only authorized institutions can access assigned reports.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side Institutional Dashboard */}
          <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">

            {/* Dashboard Header */}
            <div className="border-b border-slate-200 px-6 py-5 flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-500">
                  Organization Review Portal
                </p>

                <h3 className="mt-1 text-xl font-semibold text-slate-900">
                  Active Case Management
                </h3>

                <Link
                  href="/reviewer-access"
                  className="mt-4 inline-block rounded-lg border border-slate-300 bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                >
                  Reviewer Access
                </Link>

              </div>

              <div className="px-3 py-1 rounded-full bg-green-50 border border-green-100 text-green-700 text-sm font-medium">
                Verified Access
              </div>

            </div>

            {/* Dashboard Body */}
            <div className="p-6">

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                  <p className="text-sm text-slate-500">
                    Reports Received
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-slate-900">
                    {reports.length}
                  </h2>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                  <p className="text-sm text-slate-500">
                    Under Review
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-slate-900">
                    {
                      reports.filter(
                        (report) =>
                          report.status !== "Resolved"
                      ).length
                    }
                  </h2>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                  <p className="text-sm text-slate-500">
                    Identity Exposure
                  </p>

                  <h2 className="mt-3 text-lg font-semibold text-green-700">
                    Protected
                  </h2>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                  <p className="text-sm text-slate-500">
                    AI Review System
                  </p>

                  <h2 className="mt-3 text-lg font-semibold text-blue-700">
                    Operational
                  </h2>
                </div>

              </div>

              {/* Example Case */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">

                <div className="flex items-start justify-between gap-4">

                  <div>
                    <p className="text-sm text-slate-500">
                      Recent Submission
                    </p>

                    <h4 className="mt-1 font-semibold text-slate-900">
                      {latestReport?.title || "No Active Reports"}
                    </h4>
                  </div>

                  <div className="px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-sm font-medium">
                    {latestReport?.status || "Awaiting Review"}
                  </div>

                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {latestReport?.ai_summary ||
                    "AI-assisted workflow summaries will appear here."}
                </p>

                <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
                  <span>Tracking ID: {latestReport?.tracking_id || "N/A"}</span>
                  <span>•</span>
                  <span>{latestReport?.created_at
                          ? new Date(latestReport.created_at).toLocaleDateString()
                          : "No updates"}</span>
                </div>

              </div>

            </div>

          </div>
        </div>
    </section>
{/* How It Works Section */}
<section
  id="features"
  className="border-t border-slate-200 bg-white"
>
  <div className="max-w-7xl mx-auto px-6 py-24">

    {/* Section Header */}
    <div className="max-w-3xl">
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        How It Works
      </p>

      <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
        Designed for secure and transparent reporting workflows.
      </h2>

      <p className="mt-6 text-lg leading-relaxed text-slate-600">
        CipherVoice helps organizations manage sensitive reports through
        privacy-focused workflows that prioritize safety, accountability,
        and structured review processes.
      </p>
    </div>

    {/* Steps */}
    <div className="mt-16 grid md:grid-cols-4 gap-6">

      {/* Step 1 */}
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
          1
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          Submit Securely
        </h3>

        <p className="mt-4 text-slate-600 leading-relaxed">
          Individuals can submit sensitive concerns anonymously without
          mandatory account creation.
        </p>
      </div>

      {/* Step 2 */}
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
          2
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          AI Structures Reports
        </h3>

        <p className="mt-4 text-slate-600 leading-relaxed">
          AI-assisted systems organize complaints into structured summaries
          for improved review efficiency.
        </p>
      </div>

      {/* Step 3 */}
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
          3
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          Verified Review
        </h3>

        <p className="mt-4 text-slate-600 leading-relaxed">
          Authorized organizations review reports through controlled access
          and privacy-focused workflows.
        </p>
      </div>

      {/* Step 4 */}
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
          4
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          Track Progress
        </h3>

        <p className="mt-4 text-slate-600 leading-relaxed">
          Tracking IDs allow individuals to monitor report progress without
          exposing identity information.
        </p>
      </div>
    </div>
  </div>
</section>
{/* Trust & Privacy Section */}
<section
  id="privacy"
  className="border-t border-slate-200 bg-[#f8fafc]"
>
  <div className="max-w-7xl mx-auto px-6 py-24">

    {/* Section Header */}
    <div className="max-w-3xl">
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Privacy & Trust
      </p>

      <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
        Built around responsible reporting practices.
      </h2>

      <p className="mt-6 text-lg leading-relaxed text-slate-600">
        CipherVoice supports organizations with privacy-focused reporting
        workflows designed to reduce retaliation risks while improving
        transparency, accountability, and structured case management.
      </p>
    </div>

    {/* Trust Cards */}
    <div className="mt-16 grid lg:grid-cols-2 gap-6">

      {/* Card 1 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700 font-semibold">
          01
        </div>

        <h3 className="mt-6 text-2xl font-semibold text-slate-900">
          Anonymous Reporting Workflows
        </h3>

        <p className="mt-4 leading-relaxed text-slate-600">
          Individuals can submit reports without mandatory public identity
          exposure, helping reduce hesitation around sensitive disclosures
          and institutional reporting concerns.
        </p>
      </div>

      {/* Card 2 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700 font-semibold">
          02
        </div>

        <h3 className="mt-6 text-2xl font-semibold text-slate-900">
          Verified Organizational Access
        </h3>

        <p className="mt-4 leading-relaxed text-slate-600">
          Access to reports is restricted to authorized organizations and
          verified administrative review workflows to support responsible
          handling of sensitive cases.
        </p>
      </div>

      {/* Card 3 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700 font-semibold">
          03
        </div>

        <h3 className="mt-6 text-2xl font-semibold text-slate-900">
          Metadata-Aware Privacy Design
        </h3>

        <p className="mt-4 leading-relaxed text-slate-600">
          CipherVoice prioritizes minimizing unnecessary exposure of
          sensitive information throughout submission, review, and
          escalation workflows.
        </p>
      </div>

      {/* Card 4 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700 font-semibold">
          04
        </div>

        <h3 className="mt-6 text-2xl font-semibold text-slate-900">
          Transparent Status Tracking
        </h3>

        <p className="mt-4 leading-relaxed text-slate-600">
          Tracking IDs allow individuals to monitor report progress while
          maintaining separation between case workflows and identity
          information.
        </p>
      </div>
    </div>
  </div>
</section>

{/* Organizations & Verification Section */}
<section
  id="organizations"
  className="border-t border-slate-200 bg-[#f8fafc]"
>
  <div className="max-w-7xl mx-auto px-6 py-24">

    {/* Header */}
    <div className="max-w-3xl">
      <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
        Organizations & Access
      </p>

      <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
        Designed for structured institutional reporting workflows.
      </h2>

      <p className="mt-6 text-lg leading-relaxed text-slate-600">
        CipherVoice is intended to support organizations that require
        privacy-focused reporting systems with accountable review processes,
        controlled access management, and transparent case handling workflows.
      </p>
    </div>

    {/* Organization Grid */}
    <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">

      {/* Card 1 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700 font-semibold">
            EDU
          </div>

          <div className="px-3 py-1 rounded-full bg-green-50 border border-green-100 text-green-700 text-xs font-medium">
            Verified
          </div>
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          Universities
        </h3>

        <p className="mt-4 text-slate-600 leading-relaxed">
          Support reporting workflows related to academic concerns,
          misconduct, harassment, and sensitive institutional cases.
        </p>
      </div>

      {/* Card 2 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700 font-semibold">
            ORG
          </div>

          <div className="px-3 py-1 rounded-full bg-green-50 border border-green-100 text-green-700 text-xs font-medium">
            Verified
          </div>
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          Organizations
        </h3>

        <p className="mt-4 text-slate-600 leading-relaxed">
          Enable structured internal reporting workflows with privacy-aware
          review and escalation systems.
        </p>
      </div>

      {/* Card 3 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700 font-semibold">
            NGO
          </div>

          <div className="px-3 py-1 rounded-full bg-green-50 border border-green-100 text-green-700 text-xs font-medium">
            Verified
          </div>
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          NGOs & Communities
        </h3>

        <p className="mt-4 text-slate-600 leading-relaxed">
          Improve reporting transparency and safer communication pathways
          for community-driven governance systems.
        </p>
      </div>

      {/* Card 4 */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700 font-semibold">
            GOV
          </div>

          <div className="px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-xs font-medium">
            Controlled Access
          </div>
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          Governance Teams
        </h3>

        <p className="mt-4 text-slate-600 leading-relaxed">
          Support structured review environments where access controls and
          accountability workflows are operational priorities.
        </p>
      </div>
    </div>

    
  </div>
</section>
{/* Final CTA & Footer */}
<section className="border-t border-slate-200 bg-white">

  {/* CTA Section */}
  <div className="max-w-7xl mx-auto px-6 py-24">

    <div className="rounded-[32px] border border-slate-200 bg-[#0f172a] px-8 py-16 md:px-16 text-white">

      <div className="max-w-3xl">
        <p className="text-sm font-semibold tracking-wide text-blue-300 uppercase">
          Responsible Reporting Infrastructure
        </p>

        <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-tight leading-tight">
          Protecting reporting workflows through privacy-focused infrastructure.
        </h2>

        <p className="mt-6 text-lg leading-relaxed text-slate-300">
          CipherVoice is designed to help organizations manage sensitive
          reporting workflows with structured review systems, AI-assisted
          organization, and privacy-aware governance practices.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4">

          <Link
            href="/report"
            className="px-7 py-4 rounded-xl border border-white/20 text-white bg-slate-900 text-white font-medium hover:bg-slate-800 transition text-center"
          >
            Submit Secure Report
          </Link>

          <Link
            href="/track"
            className="px-7 py-4 rounded-xl border border-white/20 text-white bg-slate-900 text-white font-medium hover:bg-slate-800 transition text-center"
          >
            Track Existing Report
          </Link>

          <Link
            href="/privacy"
            className="px-7 py-4 rounded-xl border border-white/20 text-white bg-slate-900 text-white font-medium hover:bg-slate-800 transition text-center"
          >
            Learn About Privacy Practices
          </Link>

        </div>
      </div>
    </div>
  </div>

  {/* Footer */}
  <footer
  id="documentation"
  className="border-t border-slate-200"
>
    <div className="max-w-7xl mx-auto px-6 py-12">

      <div className="grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="md:col-span-2">
          <h3 className="text-2xl font-semibold text-slate-900">
            CipherVoice
          </h3>

          <p className="mt-4 text-slate-600 leading-relaxed max-w-xl">
            Privacy-focused reporting infrastructure designed to support
            secure organizational workflows, structured review systems,
            and responsible case management practices.
          </p>
        </div>

        {/* Platform */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
            Platform
          </h4>

          <div className="mt-4 space-y-3 text-slate-600">
            <p>Anonymous Reporting</p>
            <p>AI-Assisted Review</p>
            <p>Tracking Workflows</p>
            <p>Organizational Access</p>
          </div>
        </div>

        {/* Governance */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
            Governance
          </h4>

          <div className="mt-4 space-y-3 text-slate-600">
            <p>Privacy Practices</p>
            <p>Access Controls</p>
            <p>Responsible Review</p>
            <p>Workflow Transparency</p>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <p className="text-sm text-slate-500">
          © 2026 CipherVoice. Privacy-focused institutional reporting infrastructure.
        </p>

        <div className="flex gap-6 text-sm text-slate-500">
          <p>Privacy</p>
          <p>Security</p>
          <p>Documentation</p>
        </div>
      </div>
    </div>
  </footer>
</section>
    </main>
  );
}