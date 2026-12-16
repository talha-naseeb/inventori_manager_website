import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock, Cpu, GitMerge, DatabaseZap } from "lucide-react";
import { COMPARISON_ROWS } from "@/data/productData";

export const metadata: Metadata = {
  title: "Why InventoriMan",
  description:
    "Why InventoriMan outperforms cloud-only web POS systems and legacy offline software — local SQLite speed, atomic minor-unit math, conflict review, and mobile owner visibility.",
};

const ENGINEERING_PILLARS = [
  {
    icon: Cpu,
    title: "Integer Minor-Unit Money Math",
    desc: "Every price, discount, tax line, and split payment calculates in integer minor units inside an isolated worker thread — eliminating floating-point rounding drift.",
  },
  {
    icon: GitMerge,
    title: "Explicit Conflict Review Queue",
    desc: "Instead of silently overwriting concurrent offline edits, InventoriMan parks conflicting records in a dedicated Sync Conflicts screen so an owner decides cleanly.",
  },
  {
    icon: Lock,
    title: "Cryptographic Offline Licensing & PINs",
    desc: "Store licenses verify offline with Ed25519 signatures, while staff roles enforce PIN-based permissions and audit logs for refunds, overrides, and drawer events.",
  },
  {
    icon: DatabaseZap,
    title: "Encrypted Backups + Tenant Isolation",
    desc: "Export password-encrypted database backups locally at any moment, while cloud sync isolates every store using strict store_id Row-Level Security.",
  },
];

export default function WhyUsPage() {
  return (
    <div className="tech-grid-bg py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <header className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            How InventoriMan Is Better
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Built like financial infrastructure, designed for real counters
          </h1>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Retailers shouldn&apos;t have to choose between an internet-dependent browser tab and an outdated local program stuck on one PC. InventoriMan delivers desktop reliability, cloud sync, and mobile oversight together.
          </p>
        </header>

        {/* Structured Comparison Table */}
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Side-by-side comparison
          </h2>
          <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-white/10 dark:bg-[#111318]">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                  <th className="px-6 py-4 font-bold">Capability</th>
                  <th className="px-6 py-4 font-bold text-blue-600 dark:text-blue-400">
                    InventoriMan
                  </th>
                  <th className="px-6 py-4 font-bold">Cloud-Only Web POS</th>
                  <th className="px-6 py-4 font-bold">Legacy Offline POS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-white/10">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.criterion}
                    className="transition-colors hover:bg-slate-50/70 dark:hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white">
                      {row.criterion}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-100">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-emerald-500"
                          aria-hidden="true"
                        />
                        <span>{row.inventoriman}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                      {row.cloudOnlyPos}
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                      {row.legacyOfflinePos}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Engineering Pillars */}
        <section className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              What powers the difference underneath
            </h2>
            <p className="text-sm text-slate-600 sm:text-base dark:text-slate-300">
              Every transaction flows through hardened Electron main-process boundaries and atomic database writes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ENGINEERING_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-[#111318]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                    <Icon size={21} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-8 text-white sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold">See the difference on your own hardware</h2>
            <p className="text-sm text-blue-100">
              Public rollout is coming soon worldwide. Reserve early access to start your free trial.
            </p>
          </div>
          <Link
            href="/trial"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 hover:bg-amber-300"
          >
            Start Free Trial
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
