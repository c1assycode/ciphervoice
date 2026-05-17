"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function TrackPage() {

  const [trackingId, setTrackingId] = useState("");
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [evidenceFile, setEvidenceFile] = useState<File | null>(null);
  const [evidenceSubmitted, setEvidenceSubmitted] = useState(false);
  const [submittingEvidence, setSubmittingEvidence] = useState(false);

  useEffect(() => {

    if (!report?.tracking_id) return;

    const channel = supabase
      .channel("track-report-channel")
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "reports",
        },
        (payload) => {

          if (
            payload.new.tracking_id === report.tracking_id
          ) {
            setReport(payload.new);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };

  }, [report]);

  async function handleTrack() {

    if (!trackingId) return;

    setLoading(true);
    setNotFound(false);

    const { data, error } = await supabase
      .from("reports")
      .select("*")
      .eq("tracking_id", trackingId)
      .single();

    setLoading(false);

    if (error || !data) {
      setNotFound(true);
      setReport(null);
      return;
    }

    setReport(data);

    sessionStorage.setItem("cv_tracking_id", trackingId);
  }

  async function submitAdditionalEvidence() {

    if (!report || !evidenceFile) return;

    setSubmittingEvidence(true);

    const fileName = `${Date.now()}-${evidenceFile.name}`;

    const { error: uploadError } = await supabase.storage
      .from("evidence")
      .upload(fileName, evidenceFile);

    if (uploadError) {
      alert("Failed to upload evidence.");
      setSubmittingEvidence(false);
      return;
    }

    const {
      data: { publicUrl },
    } = supabase.storage
      .from("evidence")
      .getPublicUrl(fileName);

    const { error } = await supabase
      .from("reports")
      .update({
        additional_evidence_url: publicUrl,
        status: "Evidence Submitted",
      })
      .eq("id", report.id);

    setSubmittingEvidence(false);

    if (error) {
      alert("Failed to submit evidence.");
      return;
    }

    setReport({
      ...report,
      additional_evidence_url: publicUrl,
      status: "Evidence Submitted",
    });

    setEvidenceSubmitted(true);

    setTimeout(() => {
      setEvidenceSubmitted(false);
    }, 3000);
  }

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-900">

      {/* HEADER */}
      <section className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            Anonymous Workflow Tracking
          </div>

          {/* Heading */}
          <h1 className="mt-6 max-w-4xl text-5xl font-bold tracking-tight leading-tight">
            Monitor report progress securely.
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
            CipherVoice provides privacy-focused workflow visibility designed
            to help users monitor organizational review progress without
            requiring public identity disclosure.
          </p>
        </div>
      </section>

      {/* MAIN */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        {/* TOP INPUT */}
        <div className="rounded-[32px] border border-slate-200 bg-white p-8 md:p-10">

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">

            {/* LEFT */}
            <div>

              <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                Tracking Access
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
                Enter Tracking ID
              </h2>

              <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
                Tracking IDs are generated after successful submission and
                allow workflow monitoring while helping preserve reporting privacy.
              </p>
            </div>

            {/* RIGHT */}
            <div className="flex w-full lg:w-auto gap-4">

              <input
                type="text"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                placeholder="CV-82A19"
                className="w-full lg:w-[320px] rounded-2xl border border-slate-300 bg-white px-5 py-4 text-slate-900 outline-none transition focus:border-blue-500"
              />

              <button
                onClick={handleTrack}
                disabled={loading}
                className="rounded-2xl bg-slate-900 px-8 py-4 font-medium text-white transition hover:bg-slate-800 disabled:opacity-50"
              >
                {loading ? "Searching..." : "Track"}
              </button>
      
            </div>
          </div>
        </div>

        {/* EMPTY STATE */}
        {!report && !notFound && (

          <div className="mt-10 rounded-[32px] border border-dashed border-slate-300 bg-white p-16 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-3xl">
              ⌘
            </div>

            <h2 className="mt-8 text-3xl font-semibold tracking-tight text-slate-900">
              No active tracking session
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600">
              Enter a valid tracking ID to access workflow visibility,
              review progress, and organizational status updates.
            </p>
          </div>
        )}

        {/* ACTIVE STATE */}
        {report && (

          <div className="mt-10 grid lg:grid-cols-[1.35fr_0.65fr] gap-10 items-start">

            {/* LEFT SIDE */}
            <div className="space-y-8">

              {/* ACTIVE CASE */}
              <div className="rounded-[32px] border border-slate-200 bg-white p-8 md:p-10">

                {/* Top */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">

                  {/* Left */}
                  <div>

                    <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                      Active Case
                    </p>

                    <h2 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">
                      {report?.tracking_id}
                    </h2>

                    <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
                      Report currently exists within authorized organizational
                      review workflows and remains under protected review visibility.
                    </p>
                  </div>

                  {/* Status */}
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">

                    <p className="text-sm font-medium uppercase tracking-wide text-amber-700">
                      Current Status
                    </p>

                    <p className="mt-2 text-2xl font-semibold tracking-tight text-amber-900">
                      {report?.status || "Under Review"}
                    </p>
                  </div>
                </div>

                {/* Grid */}
                <div className="mt-10 grid md:grid-cols-3 gap-6">

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

                    <p className="text-sm font-medium text-slate-500">
                      Submitted
                    </p>

                    <p className="mt-3 text-lg font-semibold text-slate-900">
                      {new Date(report?.created_at).toLocaleString()}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

                    <p className="text-sm font-medium text-slate-500">
                      Assigned Workflow
                    </p>

                    <p className="mt-3 text-lg font-semibold text-slate-900">
                      {report?.category}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

                    <p className="text-sm font-medium text-slate-500">
                      Priority Level
                    </p>

                    <p className="mt-3 text-lg font-semibold text-amber-700">
                      Medium
                    </p>
                  </div>
                </div>
              </div>

              {/* TIMELINE */}
              <div className="rounded-[32px] border border-slate-200 bg-white p-8 md:p-10">

                <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                  Workflow Timeline
                </h2>

                <p className="mt-3 leading-relaxed text-slate-600">
                  Current review progression and workflow visibility updates.
                </p>

                {/* Timeline */}
                <div className="mt-12 space-y-8">

                  {/* Item */}
                  <div className="flex gap-5">

                    <div className="flex flex-col items-center">

                      <div className="h-5 w-5 rounded-full bg-green-600"></div>

                      <div className="mt-2 h-24 w-[2px] bg-slate-200"></div>
                    </div>

                    <div>
                      <p className="text-lg font-semibold text-slate-900">
                        Report Submitted
                      </p>

                      <p className="mt-2 leading-relaxed text-slate-600">
                        Report securely entered organizational workflow systems.
                      </p>

                      <p className="mt-3 text-sm text-slate-400">
                        {new Date(report?.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Item */}
                  <div className="flex gap-5">

                    <div className="flex flex-col items-center">

                      <div className="h-5 w-5 rounded-full bg-green-600"></div>

                      <div className="mt-2 h-24 w-[2px] bg-slate-200"></div>
                    </div>

                    <div>
                      <p className="text-lg font-semibold text-slate-900">
                        AI-Assisted Structuring
                      </p>

                      <p className="mt-2 leading-relaxed text-slate-600">
                        AI-assisted systems generated categorization and workflow summaries.
                      </p>

                      <p className="mt-3 text-sm text-slate-400">
                        {new Date(report?.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Dynamic Review State */}
                  <div className="flex gap-5">

                    <div className="flex flex-col items-center">

                      <div
                        className={`h-5 w-5 rounded-full ${
                          report?.status === "Resolved"
                            ? "bg-green-600"
                            : report?.status === "Escalated"
                            ? "bg-red-600"
                            : report?.status === "Assigned"
                            ? "bg-blue-600"
                            : "bg-amber-500"
                        }`}
                      >
                        
                      </div>

                      <div className="mt-2 h-24 w-[2px] bg-slate-200"></div>
                    </div>

                    <div>

                      <p className="text-lg font-semibold text-slate-900">

                        {report?.status === "Assigned"
                          ? "Reviewer Assigned"

                          : report?.status === "Pending"
                          ? "Additional Evidence Requested"

                          : report?.status === "Escalated"
                          ? "Escalated Organizational Review"

                          : report?.status === "Resolved"
                          ? "Review Successfully Resolved"

                          : "Under Organizational Review"}

                      </p>

                      <p className="mt-2 leading-relaxed text-slate-600">

                        {report?.status === "Assigned"
                          ? "A reviewer has been assigned to assess the submitted report and begin organizational workflow review."

                          : report?.status === "Pending"
                          ? "Reviewers requested additional supporting evidence or clarification before continuing workflow assessment."

                          : report?.status === "Escalated"
                          ? "Report has been escalated for higher-level governance assessment and institutional review handling."

                          : report?.status === "Resolved"
                          ? "Organizational review workflows have been completed and the report has been marked as resolved."

                          : "Authorized reviewers are currently assessing submitted concerns."}

                      </p>

                      <p className="mt-3 text-sm text-slate-400">

                        {report?.status === "Resolved"
                          ? "Resolution completed"

                          : "Workflow currently active"}

                      </p>

                    </div>
                  </div>

                  {/* Resolution */}
                  <div
                    className={`flex gap-5 ${
                      report?.status === "Resolved"
                        ? ""
                        : "opacity-50"
                    }`}
                  >

                    <div className="flex flex-col items-center">

                      <div
                        className={`h-5 w-5 rounded-full ${
                          report?.status === "Resolved"
                            ? "bg-green-600"
                            : "border-2 border-slate-300 bg-white"
                        }`}
                      ></div>

                    </div>

                    <div>

                      <p className="text-lg font-semibold text-slate-700">
                        Resolution Update
                      </p>

                      <p className="mt-2 leading-relaxed text-slate-500">

                        {report?.status === "Resolved"
                          ? "Final organizational review workflows have been completed successfully."

                          : "Final workflow updates will appear after review completion."}

                      </p>

                    </div>
                  </div>

                </div>
              </div>
            </div>
            {/* RIGHT SIDE */}
            <div className="sticky top-8 space-y-6">

              {report?.status === "Pending" && (

                <div className="mt-10 rounded-[32px] border border-amber-200 bg-amber-50 p-8">

                  <p className="text-sm font-medium uppercase tracking-wide text-amber-700">
                    Additional Evidence Requested
                  </p>

                  <h3 className="mt-4 text-3xl font-semibold tracking-tight text-amber-900">
                    Reviewer Follow-Up Required
                  </h3>

                  <p className="mt-5 max-w-3xl leading-relaxed text-amber-900">
                    Organizational reviewers requested additional supporting evidence
                    or clarification related to the submitted workflow report.
                  </p>

                  <div className="mt-8">

                    <label className="text-sm font-medium text-amber-900">
                      Upload Additional Evidence
                    </label>

                    <input
                      type="file"
                      className="mt-3 block w-full rounded-2xl border border-amber-200 bg-white px-5 py-4 text-slate-700"
                      onChange={(e) =>
                        setEvidenceFile(e.target.files?.[0] || null)
                      }
                    />

                    <button
                      onClick={submitAdditionalEvidence}
                      disabled={submittingEvidence}
                      className="mt-5 rounded-2xl bg-amber-600 px-6 py-4 font-medium text-white transition hover:bg-amber-700 disabled:opacity-60"
                    >
                      {submittingEvidence
                        ? "Submitting Evidence..."
                        : evidenceSubmitted
                        ? "✓ Evidence Submitted"
                        : "Submit Additional Evidence"}
                    </button>

                  </div>

                </div>

              )}

              {/* Status */}
              <div className="rounded-[32px] border border-amber-100 bg-amber-50 p-8">

                <p className="text-sm font-medium uppercase tracking-wide text-amber-700">
                  Current Workflow State
                </p>

                <h3 className="mt-4 text-3xl font-semibold tracking-tight text-amber-900">
                  {report?.status}
                </h3>

                <p
                  className={`mt-4 leading-relaxed ${
                    report?.status === "Resolved"
                      ? "text-green-900"
                      : report?.status === "Escalated"
                      ? "text-red-900"
                      : report?.status === "Assigned"
                      ? "text-blue-900"
                      : "text-amber-900"
                  }`}
                >
                  {report?.status === "Assigned"
                    ? "A reviewer has been assigned and organizational assessment workflows are now active."

                    : report?.status === "Pending"
                    ? "Additional evidence or workflow clarification may be requested during reviewer assessment."

                    : report?.status === "Escalated"
                    ? "Report has been escalated for higher-level organizational review and governance handling."

                    : report?.status === "Resolved"
                    ? "Review workflows have been completed and the report has been marked as resolved."

                    : "Authorized reviewers are currently assessing the submitted report."}
                </p>
              </div>

              {/* Privacy */}
              <div className="rounded-[32px] border border-slate-200 bg-white p-8">

                <h3 className="text-2xl font-semibold text-slate-900">
                  Privacy & Visibility
                </h3>

                <div className="mt-8 space-y-6">

                  <div>
                    <p className="font-medium text-slate-900">
                      Anonymous workflow monitoring
                    </p>

                    <p className="mt-2 leading-relaxed text-slate-600">
                      Tracking systems provide workflow visibility without
                      requiring public identity disclosure.
                    </p>
                  </div>

                  <div>
                    <p className="font-medium text-slate-900">
                      Controlled organizational access
                    </p>

                    <p className="mt-2 leading-relaxed text-slate-600">
                      Only authorized reviewers may access assigned workflow reports.
                    </p>
                  </div>

                  <div>
                    <p className="font-medium text-slate-900">
                      Responsible review governance
                    </p>

                    <p className="mt-2 leading-relaxed text-slate-600">
                      CipherVoice supports privacy-focused organizational
                      workflow visibility systems.
                    </p>
                  </div>
                </div>
              </div>

              
            </div>
          </div>
        
      )}   
      </section>
    </main>
  );
}