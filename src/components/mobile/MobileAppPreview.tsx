"use client";

import { useState } from "react";
import { TrendingUp, Bell, ClipboardList, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

type TabId = "sales" | "alerts" | "shifts";

export function MobileAppPreview() {
  const [tab, setTab] = useState<TabId>("sales");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Mobile app screen preview">
        {[
          { id: "sales" as TabId, label: "Today's Sales", icon: TrendingUp },
          { id: "alerts" as TabId, label: "Stock Alerts", icon: Bell },
          { id: "shifts" as TabId, label: "Shifts & POs", icon: ClipboardList },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer",
                active
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-[#111318] dark:text-slate-300",
              )}
            >
              <Icon size={14} aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mx-auto max-w-sm rounded-[2.6rem] border-[6px] border-slate-800 bg-[#0b1120] p-5 text-white shadow-2xl dark:border-slate-700">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <p className="text-[11px] font-medium text-slate-400">InventoriMan Owner</p>
            <p className="text-sm font-bold">Store #01 · Main Branch</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
            <RefreshCw size={11} aria-hidden="true" />
            Last synced 14:22
          </span>
        </div>

        {tab === "sales" && (
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-slate-400">Daily Revenue & Net Margin</p>
              <p className="mt-1 text-xl font-extrabold">Synced Live From Counter</p>
              <div className="mt-4 flex h-20 items-end gap-2">
                {[32, 48, 42, 68, 60, 82, 92, 74].map((h, i) => (
                  <div
                    key={i}
                    className={i === 6 ? "flex-1 rounded-md bg-amber-400" : "flex-1 rounded-md bg-blue-500"}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <p className="text-[11px] text-slate-400">Payment Mix</p>
                <p className="mt-1 text-sm font-bold">Cash · Card · Digital</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <p className="text-[11px] text-slate-400">Top Category</p>
                <p className="mt-1 text-sm font-bold">Synced Per Store</p>
              </div>
            </div>
          </div>
        )}

        {tab === "alerts" && (
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
              <p className="text-xs font-bold text-amber-300">Low Stock Threshold</p>
              <p className="mt-1 text-xs text-slate-200">
                Flags fast-moving SKUs that drop below your store alert level.
              </p>
            </div>
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4">
              <p className="text-xs font-bold text-rose-300">Refund & Void Watch</p>
              <p className="mt-1 text-xs text-slate-200">
                Owner visibility whenever a manager override or high-value refund occurs.
              </p>
            </div>
            <div className="rounded-2xl border border-blue-500/30 bg-blue-500/10 p-4">
              <p className="text-xs font-bold text-blue-300">Terminal Heartbeat</p>
              <p className="mt-1 text-xs text-slate-200">
                See when a register last synced or worked offline during a connection drop.
              </p>
            </div>
          </div>
        )}

        {tab === "shifts" && (
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-bold">Active Cashier Shift</p>
              <p className="mt-1 text-xs text-slate-300">
                Opening float, cash-in/paid-out events, and expected drawer close synced cleanly.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-bold">Purchase Orders</p>
              <p className="mt-1 text-xs text-slate-300">
                Track supplier deliveries marked received on desktop registers from your phone.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-bold">Staff Sales Breakdown</p>
              <p className="mt-1 text-xs text-slate-300">
                Same numbers as the desktop 7-tab Reports screen — zero discrepancies.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
