"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { BUSINESS_MODES } from "@/data/productData";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  country: string;
  businessMode: string;
  terminals: string;
  os: string;
  wantsMobileApp: boolean;
}

const INITIAL: FormState = {
  name: "",
  businessName: "",
  email: "",
  phone: "",
  country: "",
  businessMode: "fashion",
  terminals: "1",
  os: "windows",
  wantsMobileApp: true,
};

export function TrialForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const update = <K extends keyof FormState>(key: K, val: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => {
      if (!prev[key] && !prev.form) return prev;
      const copy = { ...prev };
      delete copy[key];
      delete copy.form;
      return copy;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrors(data.errors || { form: "Could not submit your request. Please review the form." });
        return;
      }
      setReference(data.reference);
    } catch {
      setErrors({ form: "Network error — please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  if (reference) {
    return (
      <div className="rounded-3xl border border-emerald-500/30 bg-white p-8 text-center shadow-sm dark:bg-[#111318]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 size={28} aria-hidden="true" />
        </div>
        <h2 className="mt-5 text-2xl font-extrabold text-slate-900 dark:text-white">
          Free trial request reserved
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Thank you, <span className="font-semibold text-slate-900 dark:text-white">{form.name}</span>. We&apos;ve registered <span className="font-semibold text-slate-900 dark:text-white">{form.businessName}</span> for early global access.
        </p>
        <div className="mt-6 inline-block rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
          Reference: {reference}
        </div>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setForm(INITIAL);
              setReference(null);
            }}
            className="text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400 cursor-pointer"
          >
            Submit another store request
          </button>
        </div>
      </div>
    );
  }

  const inputClass = (hasError?: string) =>
    cn(
      "mt-1.5 w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors dark:bg-[#0b0e14] dark:text-white dark:placeholder:text-slate-500",
      hasError
        ? "border-rose-500"
        : "border-slate-200 focus:border-blue-600 dark:border-white/15 dark:focus:border-blue-500",
    );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#111318]"
    >
      {errors.form && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-600 dark:text-rose-400"
        >
          <AlertCircle size={16} aria-hidden="true" />
          <span>{errors.form}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="trial-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Your full name *
          </label>
          <input
            id="trial-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Alex Rivera"
            className={inputClass(errors.name)}
          />
          {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="trial-business" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Business / shop name *
          </label>
          <input
            id="trial-business"
            type="text"
            required
            value={form.businessName}
            onChange={(e) => update("businessName", e.target.value)}
            placeholder="Nordic & Co. Retail"
            className={inputClass(errors.businessName)}
          />
          {errors.businessName && <p className="mt-1 text-xs text-rose-500">{errors.businessName}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="trial-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Work email *
          </label>
          <input
            id="trial-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="owner@yourstore.com"
            className={inputClass(errors.email)}
          />
          {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="trial-phone" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
            WhatsApp / phone (optional)
          </label>
          <input
            id="trial-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+1 415 555 0192"
            className={inputClass(errors.phone)}
          />
          {errors.phone && <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="trial-country" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Country *
          </label>
          <input
            id="trial-country"
            type="text"
            required
            value={form.country}
            onChange={(e) => update("country", e.target.value)}
            placeholder="United States, UK, UAE, Pakistan..."
            className={inputClass(errors.country)}
          />
          {errors.country && <p className="mt-1 text-xs text-rose-500">{errors.country}</p>}
        </div>

        <div>
          <label htmlFor="trial-mode" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Primary business mode *
          </label>
          <select
            id="trial-mode"
            value={form.businessMode}
            onChange={(e) => update("businessMode", e.target.value)}
            className={inputClass(errors.businessMode)}
          >
            {BUSINESS_MODES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
            <option value="custom">Custom Hybrid (Mix of capabilities)</option>
          </select>
          {errors.businessMode && <p className="mt-1 text-xs text-rose-500">{errors.businessMode}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="trial-terminals" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
            POS terminals / counters *
          </label>
          <select
            id="trial-terminals"
            value={form.terminals}
            onChange={(e) => update("terminals", e.target.value)}
            className={inputClass(errors.terminals)}
          >
            <option value="1">1 terminal (single counter)</option>
            <option value="2-3">2–3 terminals</option>
            <option value="4-10">4–10 terminals (multi-branch)</option>
            <option value="10+">10+ terminals</option>
          </select>
        </div>

        <div>
          <label htmlFor="trial-os" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Desktop operating system *
          </label>
          <select
            id="trial-os"
            value={form.os}
            onChange={(e) => update("os", e.target.value)}
            className={inputClass(errors.os)}
          >
            <option value="windows">Windows</option>
            <option value="macos">macOS</option>
            <option value="both">Both Windows & macOS</option>
          </select>
        </div>
      </div>

      <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 cursor-pointer">
        <input
          type="checkbox"
          checked={form.wantsMobileApp}
          onChange={(e) => update("wantsMobileApp", e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600"
        />
        <span>
          Include early access to the <strong>Mobile Owner Companion App</strong> to monitor sales & stock alerts remotely.
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 size={17} className="animate-spin" aria-hidden="true" />
            Submitting request...
          </>
        ) : (
          <>
            Reserve Free Trial
            <ArrowRight size={17} aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
