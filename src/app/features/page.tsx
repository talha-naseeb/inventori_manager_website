import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, RotateCcw, Wallet, Truck, Users, Shield, Database } from "lucide-react";
import { ModulesExplorer } from "@/components/features/ModulesExplorer";

export const metadata: Metadata = {
  title: "Modules & Abilities",
  description:
    "Explore InventoriMan's offline-first POS, Wi-Fi phone scanner, barcode label studio, 7-tab analytics, returns & exchanges, cash shifts, and encrypted backups.",
};

const OPERATIONAL_PILLARS = [
  {
    icon: RotateCcw,
    title: "Smart Returns & Exchanges",
    desc: "Partial or full returns restock inventory atomically and carry credit directly into a replacement POS cart.",
  },
  {
    icon: Wallet,
    title: "Cash Drawer Shifts",
    desc: "Track opening floats, mid-shift cash-in and paid-out entries, and close registers against expected cash.",
  },
  {
    icon: Truck,
    title: "Suppliers & Purchase Orders",
    desc: "Create supplier orders and receive deliveries straight into local stock counts with cost updates.",
  },
  {
    icon: Users,
    title: "Customer Directory",
    desc: "Search regular buyers by name or phone and review every receipt and exchange tied to their profile.",
  },
  {
    icon: Shield,
    title: "PIN Roles & Audit Logs",
    desc: "Owner, Admin, Manager, and Cashier permissions with override PIN tracking and immutable activity history.",
  },
  {
    icon: Database,
    title: "Encrypted Backups",
    desc: "Generate password-protected local database archives and restore onto replacement hardware in minutes.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="tech-grid-bg py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <header className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            Complete Desktop & Cloud Abilities
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Every tool your counter and back office actually need
          </h1>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            From split-tender checkout and wireless phone scanning to thermal label printing, supplier purchase orders, and encrypted backups — built cleanly in one native desktop app.
          </p>
        </header>

        <ModulesExplorer />

        <section className="space-y-8 pt-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Operational depth under the hood
            </h2>
            <p className="text-sm text-slate-600 sm:text-base dark:text-slate-300">
              Built-in workflows that eliminate extra spreadsheets and third-party plugins.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OPERATIONAL_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#111318]"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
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

        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-8 sm:flex-row sm:items-center dark:border-white/10 dark:bg-[#111318]">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Want to see how these modules fit your store type?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Test our interactive 12-mode capability simulator or request your free trial today.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/industries"
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-white/10 dark:text-slate-100 dark:hover:bg-white/5"
            >
              Simulate 12 Modes
            </Link>
            <Link
              href="/trial"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Start Free Trial
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
