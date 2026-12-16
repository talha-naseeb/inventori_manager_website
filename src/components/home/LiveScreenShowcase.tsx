"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

const SHOWCASE_SCREENS = [
  {
    id: "pos",
    label: "POS Checkout",
    title: "Counter checkout built for speed",
    caption: "Split payments, wholesale toggle, hold carts, and instant thermal receipts — all running locally in SQLite.",
    darkSrc: "/screenshots/pos-dark.png",
    lightSrc: "/screenshots/pos-light.png",
  },
  {
    id: "dashboard",
    label: "Profit Dashboard",
    title: "Live revenue, cost, and net margin",
    caption: "Track net profit, brand velocity, order counts, and recent activity without waiting on manual spreadsheets.",
    darkSrc: "/screenshots/dashboard-dark.png",
    lightSrc: "/screenshots/dashboard-light.png",
  },
  {
    id: "inventory",
    label: "Inventory & CSV",
    title: "Catalogs, brands, and bulk import",
    caption: "Filter by brand or stock state, import CSV catalogs with auto-brand creation, and print shelf tags in one click.",
    darkSrc: "/screenshots/inventory-dark.png",
    lightSrc: "/screenshots/inventory-light.png",
  },
  {
    id: "scanner",
    label: "Phone Scanner",
    title: "Turn any smartphone into a Wi-Fi scanner",
    caption: "Scan the pairing QR on screen and stream barcodes directly into the active POS cart over local Wi-Fi.",
    darkSrc: "/screenshots/scanner-dark.png",
    lightSrc: "/screenshots/scanner-dark.png",
  },
  {
    id: "labels",
    label: "Label Studio",
    title: "Barcode & QR label printing built in",
    caption: "Print continuous 80mm thermal rolls or A4 sticker sheets with Code128 barcodes or scannable QR tags.",
    darkSrc: "/screenshots/labels-dark.png",
    lightSrc: "/screenshots/labels-dark.png",
  },
  {
    id: "cloud",
    label: "Cloud & Supabase",
    title: "Separate cloud DB via credentials",
    caption: "Sign in with email & password—or attach your own Supabase URL & publishable key—with strict store_id RLS isolation.",
    darkSrc: "/screenshots/cloud-sync-dark.png",
    lightSrc: "/screenshots/cloud-sync-light.png",
  },
  {
    id: "receipt",
    label: "Thermal Receipt",
    title: "Plug in your existing 80mm thermal printer",
    caption: "Instant itemized thermal slips with tax/NTN lines, split tenders, and order verification.",
    darkSrc: "/screenshots/receipt-dark.png",
    lightSrc: "/screenshots/receipt-dark.png",
  },
  {
    id: "reports",
    label: "7-Tab Reports",
    title: "Sales, tax, staff, and cash shift audits",
    caption: "Export CSVs or print A4 reports across Sales, Brands, Products, Tax, Staff comparison, and Cash Shifts.",
    darkSrc: "/screenshots/reports-dark.png",
    lightSrc: "/screenshots/reports-dark.png",
  },
];

export function LiveScreenShowcase() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [selectedId, setSelectedId] = useState("pos");
  const current = SHOWCASE_SCREENS.find((s) => s.id === selectedId) ?? SHOWCASE_SCREENS[0];
  const src = isDark ? current.darkSrc : current.lightSrc;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Application screen previews">
        {SHOWCASE_SCREENS.map((item) => {
          const active = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer",
                active
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-[#111318] dark:text-slate-300 dark:hover:bg-white/5",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-12 lg:p-8 dark:border-white/10 dark:bg-[#111318]">
        <div className="space-y-4 lg:col-span-4">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {current.title}
          </h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {current.caption}
          </p>
          <div className="pt-2">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Explore all modules
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-xl lg:col-span-8 dark:border-white/10">
          <Image
            src={src}
            alt={`InventoriMan ${current.label} workspace screenshot`}
            width={1440}
            height={900}
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
