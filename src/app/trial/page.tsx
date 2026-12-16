import type { Metadata } from "next";
import { CheckCircle2, Globe, Laptop, Smartphone } from "lucide-react";
import { TrialForm } from "@/components/trial/TrialForm";

export const metadata: Metadata = {
  title: "Start Free Trial",
  description:
    "Reserve your free trial of InventoriMan for Windows and macOS — offline-first desktop POS, 12 business modes, and mobile owner companion.",
};

export default function TrialPage() {
  return (
    <div className="tech-grid-bg py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 px-3.5 py-1.5 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
              <Globe size={14} aria-hidden="true" />
              Global Release Coming Soon
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Start your free trial
            </h1>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Public installers for Windows and macOS are preparing for worldwide release. Tell us about your shop to receive early trial access configured for your business mode.
            </p>

            <div className="space-y-4 pt-2">
              {[
                {
                  icon: Laptop,
                  title: "Native Desktop Installer",
                  desc: "Offline-first SQLite performance for Windows and macOS — no cloud lag.",
                },
                {
                  icon: Smartphone,
                  title: "Mobile Owner Companion",
                  desc: "Check live synced sales, low-stock alerts, and shifts from anywhere.",
                },
                {
                  icon: CheckCircle2,
                  title: "Tailored Mode Setup",
                  desc: "Pre-configured capability flags matching your retail or hospitality workflow.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#111318]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h2>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <TrialForm />
          </div>
        </div>
      </div>
    </div>
  );
}
