"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {

  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedReport, setSelectedReport] = useState<any>(null);

  const [note, setNote] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [noteSaved, setNoteSaved] = useState(false);

  useEffect(() => {

    async function fetchReports() {

      const { data, error } = await supabase
        .from("reports")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setReports(data);

        if (!selectedReport && data.length > 0) {
        setSelectedReport(data[0]);
      }
      }

      setLoading(false);

  
    }

    fetchReports();

    const channel = supabase
    .channel("reports-channel")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "reports",
      },
      () => {
        fetchReports();
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };

  }, []);

  useEffect(() => {

    if (selectedReport?.internal_note) {
      setNote(selectedReport.internal_note);
    } else {
      setNote("");
    }

  }, [selectedReport]);

  async function updateStatus(status: string) {

  if (!selectedReport) return;

  const { error } = await supabase
    .from("reports")
    .update({ status })
    .eq("id", selectedReport.id);

  if (error) {
    console.log(error);
    return;
  }
  // update local state to reflect status change
  const updatedReport = {
    ...selectedReport,
    status,
  };

  setSelectedReport(updatedReport);

  setReports((prev) =>
    prev.map((report) => (report.id === selectedReport.id ? updatedReport : report))
  );

}

async function saveInternalNote() {

  if (!selectedReport) return;

  setSavingNote(true);

  const { error } = await supabase
    .from("reports")
    .update({
      internal_note: note,
    })
    .eq("id", selectedReport.id);

  setSavingNote(false);

  if (error) {
    alert("Failed to save note.");
    console.log(error);
    return;
  }

  // update local state
  setSelectedReport({
    ...selectedReport,
    internal_note: note,
  });

  setNoteSaved(true);
  setTimeout(() => setNoteSaved(false), 3000);

}
  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-900">

      {/* HEADER */}
      <section className="border-b border-slate-200 bg-white">

        <div className="max-w-[1600px] mx-auto px-6 py-10">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

            {/* LEFT */}
            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                Organizational Review Workspace
              </div>

              <h1 className="mt-5 text-5xl font-bold tracking-tight text-slate-900">
                Governance Dashboard
              </h1>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
                Verified Reviewer Session Active
              </div>

              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
                Secure internal review environment for managing sensitive
                organizational reporting workflows and responsible case handling.
              </p>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-4">

              {/* Status */}
              <div className="rounded-2xl border border-green-100 bg-green-50 px-5 py-4">

                <p className="text-sm font-medium uppercase tracking-wide text-green-700">
                  Review System
                </p>

                <p className="mt-1 text-lg font-semibold text-green-900">
                  Operational
                </p>
              </div>

              {/* Reviewer */}
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4">

                <p className="text-sm font-medium text-slate-500">
                  Active Reviewer
                </p>

                <p className="mt-1 text-lg font-semibold text-slate-900">
                  Academic Review Team
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANALYTICS */}
      <section className="max-w-[1600px] mx-auto px-6 pt-8">

        <div className="grid md:grid-cols-4 gap-6">

          <div className="rounded-[28px] border border-slate-200 bg-white p-6">
            <p className="text-sm font-medium text-slate-500">
              Total Reports
            </p>

            <h3 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
              {reports.length}
            </h3>
          </div>

          <div className="rounded-[28px] border border-amber-100 bg-amber-50 p-6">
            <p className="text-sm font-medium text-amber-700">
              Under Review
            </p>

            <h3 className="mt-4 text-4xl font-bold tracking-tight text-amber-900">
              {
                reports.filter(
                  (report) => report.status === "Under Review"
                ).length
              }
            </h3>
          </div>

          <div className="rounded-[28px] border border-red-100 bg-red-50 p-6">
            <p className="text-sm font-medium text-red-700">
              Escalated
            </p>

            <h3 className="mt-4 text-4xl font-bold tracking-tight text-red-900">
              {
                reports.filter(
                  (report) => report.status === "Escalated"
                ).length
              }
            </h3>
          </div>

          <div className="rounded-[28px] border border-green-100 bg-green-50 p-6">
            <p className="text-sm font-medium text-green-700">
              Resolved
            </p>

            <h3 className="mt-4 text-4xl font-bold tracking-tight text-green-900">
              {
                reports.filter(
                  (report) => report.status === "Resolved"
                ).length
              }
            </h3>
          </div>

        </div>
      </section>

      {/* MAIN */}
      <section className="max-w-[1600px] mx-auto px-6 py-10">

        <div className="grid lg:grid-cols-[380px_1fr] gap-8 items-start">

          {/* LEFT SIDEBAR */}
          <div className="space-y-6 sticky top-8">

            {/* Queue Header */}
            <div className="rounded-[28px] border border-slate-200 bg-white p-6">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                    Active Queue
                  </p>

                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                    Review Cases
                  </h2>
                </div>

                <div className="rounded-xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">
                  {reports.length} Active
                </div>
              </div>
            </div>

{reports.map((report) => (

  <div
    key={report.id}
    onClick={() => setSelectedReport(report)}
    className={`rounded-[28px] border bg-white p-6 transition cursor-pointer hover:border-slate-300 ${
      selectedReport?.id === report.id
        ? "border-2 border-blue-600"
        : "border-slate-200"
    }`}
  >

    <div className="flex items-start justify-between gap-4">

      <div>

        <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
          {report.category}
        </p>

        <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
          {report.title}
        </h3>
      </div>

      <div className="rounded-xl bg-amber-50 px-3 py-2 text-sm font-medium text-amber-700">
        Medium
      </div>
    </div>

    <div className="mt-5 flex items-center justify-between">

      <p className="text-sm text-slate-500">
        {report.tracking_id}
      </p>

      <p className="text-sm text-slate-400">
        {new Date(report.created_at).toLocaleDateString()}
      </p>
    </div>
  </div>

))}

          </div>

          {/* ACTIVE REVIEW WORKSPACE */}
<div className="space-y-8">

  {/* CASE OVERVIEW */}
  <div className="rounded-[32px] border border-slate-200 bg-white p-8 md:p-10">

    {/* Top */}
    <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-8">

      {/* LEFT */}
      <div>

        <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
          Active Case Review
        </p>

        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">
          {selectedReport?.title}
        </h2>

        <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
          Report involving potential exposure of restricted academic
          records through unauthorized internal distribution channels.
        </p>
      </div>

      {/* STATUS */}
      <div
        className={`rounded-2xl border p-5 ${
          selectedReport?.status === "Resolved"
            ? "border-green-200 bg-green-50"

            : selectedReport?.status === "Escalated"
            ? "border-red-200 bg-red-50"

            : selectedReport?.status === "Assigned"
            ? "border-blue-200 bg-blue-50"

            : "border-amber-200 bg-amber-50"
        }`}
      >

        <p
          className={`text-xs font-medium uppercase tracking-wide ${
            selectedReport?.status === "Resolved"
              ? "text-green-700"

              : selectedReport?.status === "Escalated"
              ? "text-red-700"

              : selectedReport?.status === "Assigned"
              ? "text-blue-700"

              : "text-amber-700"
          }`}
        >
          Live Workflow State
        </p>

        <h3
          className={`mt-3 text-3xl font-semibold tracking-tight ${
            selectedReport?.status === "Resolved"
              ? "text-green-900"

              : selectedReport?.status === "Escalated"
              ? "text-red-900"

              : selectedReport?.status === "Assigned"
              ? "text-blue-900"

              : "text-amber-900"
          }`}
        >
          {selectedReport?.status}
        </h3>

        <p
          className={`mt-4 leading-relaxed ${
            selectedReport?.status === "Resolved"
              ? "text-green-800"

              : selectedReport?.status === "Escalated"
              ? "text-red-800"

              : selectedReport?.status === "Assigned"
              ? "text-blue-800"

              : "text-amber-800"
          }`}
        >

          {selectedReport?.status === "Assigned"
            ? "Reviewer assignment workflows are active and organizational assessment is currently in progress."

            : selectedReport?.status === "Pending"
            ? "Additional evidence workflows are pending reporter response and reviewer verification."

            : selectedReport?.status === "Escalated"
            ? "Case has been escalated for higher-level governance assessment and institutional oversight."

            : selectedReport?.status === "Resolved"
            ? "Organizational review workflows have been completed successfully."

            : "Workflow monitoring systems are currently active."}

        </p>

      </div>
    </div>

    {/* META GRID */}
    <div className="mt-10 grid md:grid-cols-4 gap-6">

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

        <p className="text-sm font-medium text-slate-500">
          Tracking ID
        </p>

        <p className="mt-3 text-lg font-semibold text-slate-900">
          {selectedReport?.tracking_id}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

        <p className="text-sm font-medium text-slate-500">
          Category
        </p>

        <p className="mt-3 text-lg font-semibold text-slate-900">
          {selectedReport?.category}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

        <p className="text-sm font-medium text-slate-500">
          Priority
        </p>

        <p className="mt-3 text-lg font-semibold text-amber-700">
          Medium
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

        <p className="text-sm font-medium text-slate-500">
          Submitted
        </p>

        <p className="mt-3 text-lg font-semibold text-slate-900">
          {selectedReport?.created_at
            ? new Date(selectedReport.created_at).toLocaleString()
            : "No timestamp"}
        </p>
      </div>
    </div>
  </div>

  {/* REPORT CONTENT */}
  <div className="rounded-[32px] border border-slate-200 bg-white p-8 md:p-10">

    <h3 className="text-3xl font-semibold tracking-tight text-slate-900">
      Submitted Report
    </h3>

    <div className="mt-8 space-y-6 leading-relaxed text-slate-700">

      <p>
        {selectedReport?.description}
      </p>

    </div>
  </div>

  {/* AI SUMMARY */}
  <div className="rounded-[32px] border border-blue-100 bg-blue-50 p-8 md:p-10">

    <div className="flex items-center gap-4">

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-700 font-semibold">
        AI
      </div>

      <div>
        <h3 className="text-3xl font-semibold tracking-tight text-slate-900">
          AI-Assisted Review Summary
        </h3>

        <p className="mt-2 leading-relaxed text-slate-600">
          Generated workflow assistance for reviewer visibility.
        </p>
      </div>
    </div>

    {/* Summary */}
    <div className="mt-8 rounded-2xl border border-blue-100 bg-white p-6">

      <p className="leading-relaxed text-slate-700">
        {selectedReport?.ai_summary}
      </p>
    </div>
  </div>

  {/* EVIDENCE */}
  <div className="rounded-[32px] border border-slate-200 bg-white p-8 md:p-10">

    <div className="flex items-center justify-between">

      <div>
        <h3 className="text-3xl font-semibold tracking-tight text-slate-900">
          Supporting Evidence
        </h3>

        <p className="mt-2 leading-relaxed text-slate-600">
          Uploaded files associated with submitted report.
        </p>
      </div>

      <div className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
        {
          [
            selectedReport?.evidence_url,
            selectedReport?.additional_evidence_url,
          ].filter(Boolean).length
        } Files
      </div>
    </div>

    {/* Files */}
    <div className="mt-8">

      {selectedReport?.evidence_url ? (

        <a
          href={selectedReport.evidence_url}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-slate-300"
        >

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-xl">
            📄
          </div>

          <h4 className="mt-5 text-lg font-semibold text-slate-900">
            Uploaded Evidence
          </h4>

          <p className="mt-2 text-sm text-slate-500">
            Open attached report evidence
          </p>
            {selectedReport?.additional_evidence_url && (

              <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">

                <p className="text-sm font-medium uppercase tracking-wide text-amber-700">
                  Additional Evidence Submitted
                </p>

                <p className="mt-3 font-medium text-amber-900">
                  Reporter uploaded additional supporting evidence for reviewer reassessment.
                </p>

                <a
                  href={selectedReport.additional_evidence_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex text-sm font-medium text-amber-700 transition hover:text-amber-900"
                >
                  View Additional Evidence →
                </a>

              </div>

            )}
          

        </a>

      ) : (

        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">

          <p className="text-slate-500">
            No evidence uploaded for this report.
          </p>

        </div>

      )}

    </div>
    </div>

{/* WORKFLOW ACTIONS */}
<div className="rounded-[32px] border border-slate-200 bg-white p-8">

  <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
    Workflow Controls
  </h3>

  <p className="mt-3 leading-relaxed text-slate-600">
    Responsible governance actions for organizational review workflows.
  </p>

  {/* Buttons */}
<div className="mt-8 space-y-4">

  <button
    onClick={() => updateStatus("Assigned")}
    className={`w-full rounded-2xl px-5 py-4 text-left font-medium transition ${
      selectedReport?.status === "Assigned"
        ? "bg-slate-900 text-white"
        : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
    }`}
  >
    Assign Reviewer
  </button>

  <button
    onClick={() => updateStatus("Escalated")}
    className={`w-full rounded-2xl px-5 py-4 text-left font-medium transition ${
      selectedReport?.status === "Escalated"
        ? "bg-red-600 text-white"
        : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
    }`}
  >
    Escalate Case
  </button>

  <button
    onClick={() => updateStatus("Pending")}
    className={`w-full rounded-2xl px-5 py-4 text-left font-medium transition ${
      selectedReport?.status === "Pending"
        ? "bg-amber-500 text-white"
        : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
    }`}
  >
    Request Additional Evidence
  </button>

  <button
    onClick={() => updateStatus("Resolved")}
    className={`w-full rounded-2xl px-5 py-4 text-left font-medium transition ${
      selectedReport?.status === "Resolved"
        ? "bg-green-600 text-white"
        : "border border-green-200 bg-green-50 text-green-800 hover:bg-green-100"
    }`}
  >
    Mark Review Complete
  </button>

</div>
  

</div>

{/* STATUS MANAGEMENT */}
<div className="rounded-[32px] border border-slate-200 bg-white p-8">

  <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
    Status Management
  </h3>

  {/* Status */}
  <div className="mt-8 space-y-4">

    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">

      <p className="text-sm font-medium uppercase tracking-wide text-amber-700">
        Current Status
      </p>

      <p className="mt-2 text-2xl font-semibold tracking-tight text-amber-900">
        {selectedReport?.status || "Submitted"}
      </p>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

      <p className="text-sm font-medium text-slate-500">
        Assigned Team
      </p>

      <p className="mt-2 text-lg font-semibold text-slate-900">
        Academic Review Team
      </p>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

      <p className="text-sm font-medium text-slate-500">
        Last Workflow Update
      </p>

      <p className="mt-2 text-lg font-semibold text-slate-900">
        {new Date(selectedReport?.created_at).toLocaleString()}
      </p>
    </div>
  </div>
</div>

{/* INTERNAL NOTES */}
<div className="rounded-[32px] border border-slate-200 bg-white p-8">

  <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
    Internal Notes
  </h3>

  <p className="mt-3 leading-relaxed text-slate-600">
    Reviewer-only governance observations and workflow annotations.
  </p>

  <textarea
    rows={8}
    value={note}
    onChange={(e) => setNote(e.target.value)}
    placeholder="Add internal workflow notes..."
    className="mt-8 w-full resize-none rounded-[24px] border border-slate-300 bg-white px-5 py-5 text-slate-900 outline-none transition focus:border-blue-500"
  />

  <button
    onClick={saveInternalNote}
    disabled={savingNote}
    className={`mt-6 w-full rounded-2xl py-4 font-medium text-white transition ${
      noteSaved
        ? "bg-green-600"
        : savingNote
        ? "bg-slate-700"
        : "bg-slate-900 hover:bg-slate-800"
    }`}
  >
    {savingNote
      ? "Saving Internal Note..."
      : noteSaved
      ? "✓ Internal Note Saved"
      : "Save Internal Note"}
  </button>

  {noteSaved && (

    <div className="mt-5 rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-center text-sm font-medium text-green-700">
      Internal governance note successfully updated.
    </div>

  )}

</div>
</div>
</div>
      </section>
    </main>
  );
}