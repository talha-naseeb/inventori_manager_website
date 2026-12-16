"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Printer,
  Zap,
  WifiOff,
  QrCode,
  CheckCircle2,
  Play,
  Receipt,
  Barcode,
} from "lucide-react";
import { cn } from "@/lib/utils";

const PIPELINE_STEPS = [
  { id: "scan", label: "Barcode / Phone Wi-Fi Scan", detail: "SKU matched against indexed local SQLite cache" },
  { id: "sqlite", label: "Atomic SQLite Transaction", detail: "Integer minor-unit totals & stock decrement commit locally" },
  { id: "print", label: "Thermal Slip & Label Ready", detail: "Sends straight to your attached 80mm USB/LAN printer" },
  { id: "queue", label: "UUID v4 Background Sync Queue", detail: "Parked safely locally — syncs automatically when online" },
];

export function HardwareSpeedBento() {
  const [printerTab, setPrinterTab] = useState<"thermal" | "labels">("thermal");
  const [activeStep, setActiveStep] = useState<number>(4);
  const [running, setRunning] = useState(false);

  const runSpeedDemo = () => {
    if (running) return;
    setRunning(true);
    setActiveStep(0);
    [1, 2, 3, 4].forEach((step, idx) => {
      setTimeout(() => {
        setActiveStep(step);
        if (step === 4) setRunning(false);
      }, (idx + 1) * 210);
    });
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* 1x1 Card 1: Attach Existing Thermal & Label Printers */}
      <div className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/15 dark:bg-[#10131b]">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
              <Printer size={14} aria-hidden="true" />
              <span>1×1 Hardware Plug &amp; Play</span>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-white/10 dark:bg-white/5">
              <button
                type="button"
                onClick={() => setPrinterTab("thermal")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  printerTab === "thermal"
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300",
                )}
              >
                <Receipt size={13} aria-hidden="true" />
                Thermal Slip
              </button>
              <button
                type="button"
                onClick={() => setPrinterTab("labels")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  printerTab === "labels"
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300",
                )}
              >
                <Barcode size={13} aria-hidden="true" />
                Barcode Labels
              </button>
            </div>
          </div>

          <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Attach your existing thermal &amp; label printers in minutes
          </h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Keep the USB, Bluetooth, or LAN printers you already own. InventoriMan formats 80mm thermal receipts and Code128/QR label sheets natively — zero proprietary driver lock-in or third-party label software required.
          </p>
        </div>

        <div className="mt-6 space-y-4">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-lg dark:border-white/10">
            <Image
              src={printerTab === "thermal" ? "/screenshots/receipt-dark.png" : "/screenshots/labels-dark.png"}
              alt={
                printerTab === "thermal"
                  ? "InventoriMan 80mm thermal receipt preview"
                  : "InventoriMan built-in Barcode and QR label studio"
              }
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-xs">
            {[
              { title: "80mm Thermal", sub: "Receipt + Order QR" },
              { title: "Roll & A4 Grid", sub: "Barcode & QR tags" },
              { title: "USB / Wi-Fi / LAN", sub: "Standard OS print" },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2.5 dark:border-white/10 dark:bg-white/5"
              >
                <p className="font-bold text-slate-900 dark:text-white">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 1x1 Card 2: How Fast Our System Works + Wi-Fi Phone Scanner */}
      <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/15 dark:bg-[#10131b]">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
              <Zap size={14} aria-hidden="true" />
              <span>1×1 Millisecond Offline Engine</span>
            </div>

            <button
              type="button"
              onClick={runSpeedDemo}
              disabled={running}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
            >
              <Play size={13} aria-hidden="true" />
              {running ? "Running..." : "Simulate Checkout"}
            </button>
          </div>

          <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Zero cloud spinners. Instant counter speed.
          </h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Browser POS apps wait on remote servers for every barcode scan and checkout. InventoriMan executes every transaction on a dedicated local SQLite worker thread first, then queues cloud sync silently in the background.
          </p>
        </div>

        <div className="mt-6 space-y-3">
          {PIPELINE_STEPS.map((step, index) => {
            const done = activeStep > index;
            const current = activeStep === index;
            return (
              <div
                key={step.id}
                className={cn(
                  "flex items-center justify-between gap-4 rounded-2xl border px-4 py-3 transition-colors",
                  done
                    ? "border-emerald-500/35 bg-emerald-500/10"
                    : current
                      ? "border-blue-500 bg-blue-600/10"
                      : "border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/5",
                )}
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={17}
                    className={cn(
                      "mt-0.5 shrink-0",
                      done ? "text-emerald-500" : current ? "text-blue-500" : "text-slate-400",
                    )}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{step.label}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{step.detail}</p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-300">
                  {done ? "Local OK" : current ? "Active" : "Ready"}
                </span>
              </div>
            );
          })}

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-xs dark:border-white/10 dark:bg-white/5">
            <span className="inline-flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
              <WifiOff size={14} className="text-blue-600 dark:text-blue-400" aria-hidden="true" />
              Works offline 100% of the time
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400">
              <QrCode size={14} aria-hidden="true" />
              USB + Wi-Fi Phone Scan Ready
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
