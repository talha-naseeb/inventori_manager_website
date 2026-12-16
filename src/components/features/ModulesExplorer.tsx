"use client";

import Image from "next/image";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PRODUCT_MODULES, type ModuleCategory } from "@/data/productData";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | ModuleCategory)[] = [
  "All",
  "Point of Sale",
  "Inventory & Labels",
  "Analytics & Finance",
  "Security & Sync",
];

export function ModulesExplorer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [activeCategory, setActiveCategory] = useState<"All" | ModuleCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PRODUCT_MODULES
      : PRODUCT_MODULES.filter((m) => m.category === activeCategory);

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter product modules by category">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer",
                active
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-[#111318] dark:text-slate-300 dark:hover:bg-white/5",
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="space-y-12">
        {filtered.map((mod, idx) => {
          const src = !isDark && mod.screenshotLight ? mod.screenshotLight : mod.screenshotDark;
          const reverse = idx % 2 === 1;
          return (
            <article
              key={mod.id}
              className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:grid-cols-12 lg:p-10 dark:border-white/10 dark:bg-[#111318]"
            >
              <div className={cn("space-y-4 lg:col-span-5", reverse && "lg:order-2")}>
                <span className="inline-flex rounded-lg bg-blue-600/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                  {mod.category}
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  {mod.title}
                </h2>
                <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
                  {mod.subtitle}
                </p>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {mod.description}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {mod.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-500" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={cn("lg:col-span-7", reverse && "lg:order-1")}>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-xl dark:border-white/10">
                  <Image
                    src={src}
                    alt={`${mod.title} screenshot`}
                    width={1440}
                    height={900}
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
