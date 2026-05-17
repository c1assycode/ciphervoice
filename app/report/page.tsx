"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ReportPage() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [trackingId, setTrackingId] = useState("");

  async function handleSubmit() {

    if (!title || !description || !category) {
      alert("Please fill all required fields.");
      return;
    }

    setLoading(true);

    const trackingId =
      "CV-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    
    let evidenceUrl = "";

if (file) {

  const fileName = `${Date.now()}-${file.name}`;

  const { error: uploadError } = await supabase.storage
    .from("evidence")
    .upload(fileName, file);

  if (uploadError) {
    console.log(uploadError);
    alert("File upload failed.");
    setLoading(false);
    return;
  }

  const { data } = supabase.storage
    .from("evidence")
    .getPublicUrl(fileName);

  evidenceUrl = data.publicUrl;
}

    
    const aiResponse = await fetch("/api/summarize", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        report: description,
      }),
    });

    const aiData = await aiResponse.json();

    const { error } = await supabase.from("reports").insert([
      {
        tracking_id: trackingId,
        title,
        description,
        ai_summary: aiData.summary,
        category,
        evidence_url: evidenceUrl,
      },
    ]);

    setLoading(false);

    if (error) {
      alert("Failed to submit report.");
      console.log(error);
      return;
    }

    setTrackingId(trackingId);
    setSubmitted(true);
  }
if (submitted) {
  return (
    <main className="min-h-screen bg-[#f5f7fb] px-6 py-20 text-slate-900">

      <div className="mx-auto max-w-3xl rounded-[32px] border border-slate-200 bg-white p-12 text-center shadow-sm">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-700">
          ✓
        </div>

        <h1 className="mt-8 text-4xl font-bold tracking-tight text-slate-900">
          Report Submitted Successfully
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
          Your report has been securely added to the CipherVoice workflow system.
          Save your tracking ID to monitor review progress later.
        </p>

        <div className="mt-10 rounded-[28px] border border-slate-200 bg-slate-50 p-8">

          <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
            Tracking ID
          </p>

          <p className="mt-4 text-4xl font-bold tracking-[0.2em] text-slate-900">
            {trackingId}
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row">

          <a
            href="/track"
            className="flex-1 rounded-2xl bg-slate-900 px-6 py-4 text-lg font-medium text-white transition hover:bg-slate-800"
          >
            Track Report
          </a>

          <button
            onClick={() => window.location.reload()}
            className="flex-1 rounded-2xl border border-slate-300 bg-white px-6 py-4 text-lg font-medium text-slate-900 transition hover:bg-slate-50"
          >
            Submit Another
          </button>
        </div>
      </div>
    </main>
  );
}
  return (
    
    <main className="min-h-screen bg-[#f5f7fb] text-slate-900">

      {/* HEADER */}
      <section className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16">

          {/* Badge */}
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-lg font-semibold text-white shadow-sm">
            TEST
            </div>

          {/* Heading */}
          <h1 className="mt-6 max-w-4xl text-5xl font-bold tracking-tight leading-tight">
            Submit a concern securely.
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
            CipherVoice supports privacy-focused reporting workflows designed
            to help individuals disclose sensitive concerns while reducing
            unnecessary exposure of identity information.
          </p>

          {/* Notice */}
          <div className="mt-10 max-w-2xl rounded-[28px] border border-blue-100 bg-blue-50 p-6">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-700 font-semibold">
                ✓
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  No account required
                </h3>

                <p className="mt-2 leading-relaxed text-slate-600">
                  A tracking ID will be generated after submission to help
                  monitor workflow progress securely.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-[1.45fr_0.72fr] gap-10 items-start">

          {/* LEFT SIDE */}
          <div>

            <div className="rounded-[32px] border border-slate-200 bg-white p-8 md:p-12">

              {/* STEP 1 */}
              <div>

                <div className="flex items-center gap-5">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-lg font-semibold text-white shadow-sm">
                    1
                  </div>

                  <div>
                    <h2 className="text-[30px] font-semibold tracking-tight text-slate-900">
                      Report Information
                    </h2>

                    <p className="mt-1 text-base leading-relaxed text-slate-600">
                      Provide basic information regarding the concern.
                    </p>
                  </div>
                </div>

                {/* Fields */}
                <div className="mt-10 space-y-8">

                  {/* Title */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700">
                      Report Title
                    </label>

                    <input
                      type="text"
                      placeholder="Enter a short summary of the concern"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 text-slate-900 outline-none transition focus:border-blue-500"
                    />
                  </div>

                  {/* Grid */}
                  <div className="grid md:grid-cols-2 gap-6">

                    <div>
                      <label className="block text-sm font-medium text-slate-700">
                        Report Category
                      </label>

                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 text-slate-900 outline-none transition focus:border-blue-500"
                        >
                        <option>Select category</option>
                        <option>Harassment</option>
                        <option>Misconduct</option>
                        <option>Corruption</option>
                        <option>Privacy Violation</option>
                        <option>Academic Concern</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700">
                        Organization
                      </label>

                      <select className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 text-slate-900 outline-none transition focus:border-blue-500">
                        <option>Select organization</option>
                        <option>University Administration</option>
                        <option>Educational Institution</option>
                        <option>Corporate Organization</option>
                        <option>Community Governance Group</option>
                      </select>
                    </div>
                  </div>

                  {/* Note */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

                    <p className="text-sm leading-relaxed text-slate-600">
                      Provide concise and relevant information that helps
                      support structured organizational review workflows.
                    </p>
                  </div>
                </div>
              </div>

              {/* STEP 2 */}
              <div className="mt-14 border-t border-slate-200 pt-14">

                <div className="flex items-center gap-5">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-lg font-semibold text-white shadow-sm">
                    2
                  </div>

                  <div>
                    <h2 className="text-[30px] font-semibold tracking-tight text-slate-900">
                      Detailed Description
                    </h2>

                    <p className="mt-1 text-base leading-relaxed text-slate-600">
                      Provide all relevant details regarding the concern.
                    </p>
                  </div>
                </div>

                {/* Textarea */}
                <div className="mt-10">

                  <label className="block text-sm font-medium text-slate-700">
                    Description
                  </label>

                  <textarea
                    rows={10}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Explain what happened, when it occurred, who was involved, and any additional context that may support the review process..."
                    className="mt-3 w-full resize-none rounded-[28px] border border-slate-300 bg-white px-5 py-5 text-slate-900 outline-none transition focus:border-blue-500"
                    />

                  <div className="mt-4 flex items-start justify-between gap-6">

                    <p className="max-w-2xl text-sm leading-relaxed text-slate-500">
                      Avoid including unnecessary personal information unless
                      directly relevant to the concern being reported.
                    </p>

                    <p className="shrink-0 text-sm text-slate-400">
                      {description.length} / 5000
                    </p>
                  </div>
                </div>
              </div>

              {/* STEP 3 */}
              <div className="mt-14 border-t border-slate-200 pt-14">

                <div className="flex items-center gap-5">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-lg font-semibold text-white shadow-sm">
                    3
                  </div>

                  <div>
                    <h2 className="text-[30px] font-semibold tracking-tight text-slate-900">
                      Evidence & Supporting Files
                    </h2>

                    <p className="mt-1 text-base leading-relaxed text-slate-600">
                      Upload supporting evidence related to the concern.
                    </p>
                  </div>
                </div>

                {/* Upload */}
                <div className="mt-10">

                  <div className="rounded-[28px] border-2 border-dashed border-slate-300 bg-slate-50 p-10 text-center">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-slate-200 bg-white text-2xl">
                      ↑
                    </div>

                    <h3 className="mt-6 text-xl font-semibold text-slate-900">
                      Drag and drop files here
                    </h3>

                    <p className="mt-3 leading-relaxed text-slate-600">
                      Upload screenshots, PDFs, documents, or supporting files.
                    </p>

                    <label
                      htmlFor="fileUpload"
                      className="mt-8 inline-block cursor-pointer rounded-2xl bg-slate-900 px-6 py-4 font-medium text-white transition hover:bg-slate-800"
                    >
                      Choose Files
                    </label>

                    <input
                      id="fileUpload"
                      type="file"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setFile(e.target.files[0]);
                        }
                      }}
                      className="mt-6 block w-full text-sm text-slate-600"
                    />

                    {file && (
                      <p className="mt-4 text-sm text-slate-600">
                        Selected file: {file.name}
                      </p>
                    )}

                    <p className="mt-6 text-sm text-slate-500">
                      Maximum upload size: 20MB
                    </p>
                  </div>

                  {/* Guidance */}
                  <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">

                    <p className="text-sm leading-relaxed text-slate-600">
                      Upload only information relevant to the concern. Avoid
                      including unnecessary sensitive personal data unless
                      required for review.
                    </p>
                  </div>
                </div>
              </div>

              {/* STEP 4 */}
              <div className="mt-14 border-t border-slate-200 pt-14">

                <div className="flex items-center gap-5">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-lg font-semibold text-white shadow-sm">
                    4
                  </div>

                  <div>
                    <h2 className="text-[30px] font-semibold tracking-tight text-slate-900">
                      Submission & Tracking
                    </h2>

                    <p className="mt-1 text-base leading-relaxed text-slate-600">
                      Review and securely submit the report.
                    </p>
                  </div>
                </div>

                {/* Notice */}
                <div className="mt-10 rounded-[28px] border border-amber-200 bg-amber-50 p-8">

                  <h3 className="text-xl font-semibold text-amber-900">
                    What happens after submission?
                  </h3>

                  <div className="mt-5 space-y-4 leading-relaxed text-amber-900">

                    <p>
                      A tracking ID will be generated after successful submission.
                    </p>

                    <p>
                      Reports may enter AI-assisted organizational workflows
                      before authorized review.
                    </p>

                    <p>
                      Tracking IDs help monitor report progress while preserving
                      reporting privacy.
                    </p>
                  </div>
                </div>

                {/* Footer Note */}
                <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">

                  <p className="text-sm leading-relaxed text-slate-600">
                    CipherVoice supports privacy-focused organizational
                    reporting workflows and does not replace legal or
                    emergency response systems.
                  </p>
                </div>

                {/* Submit */}
                <button
                onClick={handleSubmit}
                disabled={loading}
                className="mt-8 w-full rounded-[24px] bg-slate-900 py-5 text-lg font-medium text-white transition hover:bg-slate-800 disabled:opacity-50"
                >
                {loading ? "Submitting..." : "Submit Secure Report"}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="sticky top-8 space-y-6">

            {/* Privacy */}
            <div className="rounded-[32px] border border-slate-200 bg-white p-8">

              <h3 className="text-2xl font-semibold text-slate-900">
                Privacy Protection
              </h3>

              <div className="mt-8 space-y-6">

                <div>
                  <p className="font-medium text-slate-900">
                    Anonymous by design
                  </p>

                  <p className="mt-2 leading-relaxed text-slate-600">
                    CipherVoice minimizes unnecessary identity exposure
                    throughout reporting workflows.
                  </p>
                </div>

                <div>
                  <p className="font-medium text-slate-900">
                    Controlled review access
                  </p>

                  <p className="mt-2 leading-relaxed text-slate-600">
                    Only authorized organizational reviewers may access
                    assigned reports.
                  </p>
                </div>

                <div>
                  <p className="font-medium text-slate-900">
                    Tracking without public disclosure
                  </p>

                  <p className="mt-2 leading-relaxed text-slate-600">
                    Tracking IDs help monitor workflow progress while helping
                    preserve reporting privacy.
                  </p>
                </div>
              </div>
            </div>

            {/* Workflow */}
            <div className="rounded-[32px] border border-slate-200 bg-white p-8">

              <h3 className="text-2xl font-semibold text-slate-900">
                Review Workflow
              </h3>

              <div className="mt-8 space-y-6">

                <div>
                  <p className="font-medium text-slate-900">
                    1. Secure Submission
                  </p>

                  <p className="mt-2 text-slate-600">
                    Reports enter controlled organizational workflows.
                  </p>
                </div>

                <div>
                  <p className="font-medium text-slate-900">
                    2. AI-Assisted Structuring
                  </p>

                  <p className="mt-2 text-slate-600">
                    AI may assist categorization and summaries.
                  </p>
                </div>

                <div>
                  <p className="font-medium text-slate-900">
                    3. Verified Review
                  </p>

                  <p className="mt-2 text-slate-600">
                    Authorized reviewers assess reports responsibly.
                  </p>
                </div>
              </div>
            </div>

            {/* Notice */}
            <div className="rounded-[32px] border border-amber-100 bg-amber-50 p-8">

              <p className="leading-relaxed text-amber-900">
                CipherVoice supports responsible reporting workflows and does
                not replace legal or emergency response channels.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}