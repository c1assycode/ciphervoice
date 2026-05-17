"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ReviewerAccessPage() {

  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  function handleAccess() {

    if (accessCode === "CV-REVIEW-2026") {
      router.push("/dashboard");
    } else {
      setError("Invalid reviewer access code.");
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f7fb] flex items-center justify-center px-6">

      <div className="w-full max-w-lg rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm">

        <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-800">
          Restricted Organizational Access
        </div>

        <h1 className="mt-8 text-4xl font-bold tracking-tight text-slate-900">
          Reviewer Verification Portal
        </h1>

        <p className="mt-5 leading-relaxed text-slate-600">
          Access to organizational review systems is restricted to
          authorized personnel operating under verified governance workflows.
        </p>

        <div className="mt-10">

          <label className="text-sm font-medium text-slate-700">
            Reviewer Access Code
          </label>

          <input
            type="password"
            value={accessCode}
            onChange={(e) => {
              setAccessCode(e.target.value);
              setError("");
            }}
            placeholder="Enter institutional access code"
            className="mt-3 w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 outline-none transition focus:border-slate-500"
          />

          {error && (
            <p className="mt-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            onClick={handleAccess}
            className="mt-6 w-full rounded-2xl bg-slate-900 px-5 py-4 font-medium text-white transition hover:bg-slate-800"
          >
            Verify Access
          </button>

        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5">

          <p className="text-sm leading-relaxed text-slate-600">
            Unauthorized access attempts may be logged under institutional
            governance and operational security policies.
          </p>

        </div>

      </div>

    </main>
  );
}