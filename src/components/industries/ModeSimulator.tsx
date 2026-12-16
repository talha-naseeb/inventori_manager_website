"use client";

import { useState } from "react";
import {
  Shirt,
  Layers,
  ShoppingBasket,
  UtensilsCrossed,
  Pill,
  Smartphone,
  CakeSlice,
  Gem,
  Scissors,
  Hammer,
  BookOpen,
  ShoppingBag,
  SlidersHorizontal,
  Check,
  Monitor,
  Package,
} from "lucide-react";
import {
  BUSINESS_MODES,
  CAPABILITY_CATALOG,
  type CapabilityFlag,
} from "@/data/productData";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Shirt,
  Layers,
  ShoppingBasket,
  UtensilsCrossed,
  Pill,
  Smartphone,
  CakeSlice,
  Gem,
  Scissors,
  Hammer,
  BookOpen,
  ShoppingBag,
};

const ALL_FLAGS = Object.keys(CAPABILITY_CATALOG) as CapabilityFlag[];

export function ModeSimulator() {
  const [selectedId, setSelectedId] = useState<string>("fashion");
  const [customFlags, setCustomFlags] = useState<CapabilityFlag[]>([
    "variants",
    "barcode_labels",
    "brands",
  ]);

  const isCustom = selectedId === "custom";
  const activeMode = BUSINESS_MODES.find((m) => m.id === selectedId);
  const activeFlags = isCustom ? customFlags : (activeMode?.capabilities ?? []);

  const toggleCustomFlag = (flag: CapabilityFlag) => {
    setCustomFlags((prev) =>
      prev.includes(flag) ? prev.filter((f) => f !== flag) : [...prev, flag],
    );
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left: Mode Grid */}
      <div className="space-y-4 lg:col-span-7">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BUSINESS_MODES.map((mode) => {
            const Icon = ICONS[mode.iconName] ?? ShoppingBag;
            const selected = selectedId === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setSelectedId(mode.id)}
                className={cn(
                  "flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-colors cursor-pointer",
                  selected
                    ? "border-blue-600 bg-blue-600/10 dark:border-blue-500 dark:bg-blue-500/15"
                    : "border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-[#111318] dark:hover:border-white/25",
                )}
              >
                <div
                  className={cn(
                    "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                    selected
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200",
                  )}
                >
                  <Icon size={19} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {mode.label}
                    </span>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                        mode.status === "Available at Launch"
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "bg-amber-500/15 text-amber-700 dark:text-amber-300",
                      )}
                    >
                      {mode.status === "Available at Launch" ? "Ready" : "Roadmap"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {mode.tagline}
                  </p>
                </div>
              </button>
            );
          })}

          {/* Custom Hybrid Card */}
          <button
            type="button"
            onClick={() => setSelectedId("custom")}
            className={cn(
              "flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-colors cursor-pointer sm:col-span-2",
              isCustom
                ? "border-amber-500 bg-amber-500/10"
                : "border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-[#111318] dark:hover:border-white/25",
            )}
          >
            <div
              className={cn(
                "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                isCustom
                  ? "bg-amber-500 text-slate-950"
                  : "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200",
              )}
            >
              <SlidersHorizontal size={19} aria-hidden="true" />
            </div>
            <div>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                Custom Hybrid Mode
              </span>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Run a bakery with dine-in tables or a clothing shop that sells unstitched fabric? Hand-pick individual capability flags below.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Right: Live Capability Inspector */}
      <div className="lg:col-span-5">
        <div className="sticky top-24 space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#111318]">
          <div>
            <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              Active Engine Preview
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              {isCustom ? "Custom Hybrid Configuration" : activeMode?.label}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {isCustom
                ? "Toggle any capability below to customize how POS and Inventory behave."
                : activeMode?.tagline}
            </p>
          </div>

          {/* Adaptation summary */}
          <div className="space-y-3">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                <Monitor size={14} className="text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span>POS Till Behavior</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {isCustom
                  ? `POS adapts dynamically to ${activeFlags.length} active capability flag${activeFlags.length === 1 ? "" : "s"}.`
                  : activeMode?.posAdaptation}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                <Package size={14} className="text-amber-500" aria-hidden="true" />
                <span>Inventory & Product Form</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {isCustom
                  ? "Product forms hide unused fields and show only inputs required by your selected capabilities."
                  : activeMode?.inventoryAdaptation}
              </p>
            </div>
          </div>

          {/* Capability Chips */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {isCustom ? "Select capability flags" : `Enabled capabilities (${activeFlags.length})`}
              </span>
            </div>

            {isCustom ? (
              <div className="flex max-h-64 flex-wrap gap-2 overflow-y-auto pr-1">
                {ALL_FLAGS.map((flag) => {
                  const active = customFlags.includes(flag);
                  return (
                    <button
                      key={flag}
                      type="button"
                      onClick={() => toggleCustomFlag(flag)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        active
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300",
                      )}
                    >
                      {active && <Check size={12} aria-hidden="true" />}
                      <span>{CAPABILITY_CATALOG[flag].label}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2">
                {activeFlags.map((flag) => (
                  <div
                    key={flag}
                    className="rounded-xl border border-slate-200/80 px-3.5 py-2.5 dark:border-white/10"
                  >
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      {CAPABILITY_CATALOG[flag].label}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {CAPABILITY_CATALOG[flag].description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
