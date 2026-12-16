"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Cloud,
  Database,
  KeyRound,
  Smartphone,
  ShieldCheck,
  ArrowRight,
  Monitor,
  CheckCircle2,
} from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

export function CloudSupabaseConnector() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [mode, setMode] = useState<"managed" | "custom">("managed");

  return (
    <div className="space-y-8 rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-sm backdrop-blur-sm sm:p-10 dark:border-white/15 dark:bg-[#10131b]">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <Database size={14} aria-hidden="true" />
            <span>Offline POS → Private Cloud DB → Mobile App</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Connect offline POS to online Supabase using only credentials
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Start offline immediately, then enter your cloud email &amp; password—or plug in your own Supabase project URL and publishable key. InventoriMan automatically provisions a separate, isolated store database space (<code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">store_id</code> + Row-Level Security) and pairs with your mobile app.
          </p>
        </div>

        <div className="inline-flex shrink-0 rounded-2xl border border-slate-200 bg-slate-50 p-1 dark:border-white/10 dark:bg-white/5">
          <button
            type="button"
            onClick={() => setMode("managed")}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
              mode === "managed"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300",
            )}
          >
            Built-In Cloud Account
          </button>
          <button
            type="button"
            onClick={() => setMode("custom")}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
              mode === "custom"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300",
            )}
          >
            Own Supabase Credentials
          </button>
        </div>
      </div>

      {/* 3-Step Architecture Flow */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {(mode === "managed"
          ? [
              {
                icon: Monitor,
                step: "Step 1 · Enter Credentials Inside Settings",
                title: "Sign Up or Sign In Once",
                desc: "Enter Store Name, Email, and Password inside Settings → Cloud Sync. Existing offline sales and products migrate automatically.",
              },
              {
                icon: ShieldCheck,
                step: "Step 2 · Separate Store DB Created",
                title: "Isolated PostgreSQL Tenant",
                desc: "Creates a dedicated store record and binds your account via store_members + Supabase RLS so no other business can ever read your rows.",
              },
              {
                icon: Smartphone,
                step: "Step 3 · Mobile App Auto-Pairs",
                title: "View Sales From Anywhere",
                desc: "Sign into the Mobile Owner App with those same credentials to see your synced revenue, low-stock alerts, and shifts remotely.",
              },
            ]
          : [
              {
                icon: KeyRound,
                step: "Step 1 · Paste Supabase URL & Key",
                title: "Bring Your Own Supabase Project",
                desc: "Open Advanced: Custom Supabase Server & Self-Hosting, paste your https://*.supabase.co URL and publishable/anon key (never service_role).",
              },
              {
                icon: Database,
                step: "Step 2 · One-Click SQL Schema Setup",
                title: "Your Separate Cloud Database",
                desc: "Copy the built-in SQL setup directly from Settings to create isolated stores, products, orders, rolls, shifts, and RLS policies on your own server.",
              },
              {
                icon: Cloud,
                step: "Step 3 · Auto-Sync + Mobile Ready",
                title: "30-Second Delta & Realtime Sync",
                desc: "Offline desktop changes push every 30 seconds with retry protection, powering your owner mobile view with full data ownership.",
              },
            ]
        ).map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-5 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                  {item.step}
                </span>
                <Icon size={17} className="text-amber-500" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Real Cloud Sync Settings Screenshot + Key Guarantees */}
      <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200/80 bg-slate-50 p-5 lg:grid-cols-12 dark:border-white/10 dark:bg-[#090c12]">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-xl lg:col-span-7 dark:border-white/10">
          <Image
            src={isDark ? "/screenshots/cloud-sync-dark.png" : "/screenshots/cloud-sync-light.png"}
            alt="InventoriMan Settings Cloud Sync and Custom Supabase Server configuration screen"
            width={1440}
            height={900}
            className="h-auto w-full object-cover"
          />
        </div>

        <div className="space-y-4 lg:col-span-5">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Zero service-role exposure. Strict store separation.
          </h3>
          <ul className="space-y-2.5">
            {[
              "Desktop validates keys and blocks accidental service_role secrets",
              "Every table carries store_id with Supabase Row-Level Security",
              "Existing offline records auto-adopt when you activate cloud sync",
              "Conflict Resolution queue prevents silent overwrites across branches",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <Link
              href="/mobile"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              See how the Mobile Companion connects
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
