import Link from "next/link";
import {
  ArrowRight,
  WifiOff,
  Layers,
  Smartphone,
  ShieldCheck,
  Play,
  Globe,
  BarChart3,
  Printer,
  CheckCircle2,
} from "lucide-react";
import { Hero3DStageClient } from "@/components/three/Hero3DStageClient";
import { ProductVideoPlayer } from "@/components/video/ProductVideoPlayer";
import { LiveScreenShowcase } from "@/components/home/LiveScreenShowcase";
import { HardwareSpeedBento } from "@/components/home/HardwareSpeedBento";
import { CloudSupabaseConnector } from "@/components/home/CloudSupabaseConnector";
import { Reveal } from "@/components/motion/Reveal";

const ADVANTAGES = [
  {
    icon: WifiOff,
    title: "Offline-First SQLite Core",
    description:
      "Checkouts, stock deductions, and receipts execute locally in milliseconds. Internet outages never pause your counter.",
    accent: "text-blue-600 dark:text-blue-400 bg-blue-600/10",
  },
  {
    icon: Layers,
    title: "12-Mode Capability Engine",
    description:
      "Flip your business type once and InventoriMan reshapes POS pickers, units, and navigation around your workflow.",
    accent: "text-amber-600 dark:text-amber-400 bg-amber-500/15",
  },
  {
    icon: Smartphone,
    title: "Zero-Hardware Wi-Fi Scanner",
    description:
      "Pair any smartphone over shop Wi-Fi by scanning one QR code and stream product SKUs straight into the live cart.",
    accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/15",
  },
  {
    icon: ShieldCheck,
    title: "Atomic Financial Precision",
    description:
      "Integer minor-unit math, conflict-safe UUID v4 sync queues, PIN-gated roles, and password-encrypted backups.",
    accent: "text-indigo-600 dark:text-indigo-400 bg-indigo-500/15",
  },
];

export default function HomePage() {
  return (
    <div className="tech-grid-bg">
      {/* 1. HERO (Fits comfortably above the fold at 1280x800) */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs dark:border-white/15 dark:bg-[#10131b] dark:text-slate-200">
              <Globe size={14} className="text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>Coming soon for stores worldwide</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06] dark:text-white">
              One offline POS built for every business.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Combine your counter display, existing thermal and label printers, Supabase cloud sync, and mobile owner app — or collapse everything into one fast offline install.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/trial"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-700 cursor-pointer"
              >
                Start Free Trial
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href="#demo-video"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-[#10131b] dark:text-slate-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <Play size={15} className="text-amber-500" aria-hidden="true" />
                Watch 30s Demo
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-200/80 dark:border-white/10">
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Offline SQLite</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Never blocks a sale</p>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Thermal + Labels</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Attach existing printers</p>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Mobile + Cloud</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Separate Supabase DB</p>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <Hero3DStageClient />
          </div>
        </div>
      </section>

      {/* 2. PRODUCT VIDEO SHOWCASE */}
      <section id="demo-video" className="border-y border-slate-200/80 bg-white/75 py-16 sm:py-20 dark:border-white/10 dark:bg-[#0a0c12]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                  See InventoriMan in thirty seconds
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  Real footage captured directly from the desktop application — from switching industry modes to Wi-Fi phone scanning and profit reporting.
                </p>
              </div>
              <Link
                href="/features"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                Full module breakdown
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <ProductVideoPlayer />
        </div>
      </section>

      {/* 3. 1x1 HARDWARE ATTACHMENT & OFFLINE SPEED BENTO */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <Reveal>
          <div className="mb-10 max-w-2xl space-y-2.5">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Plug in your printers. Checkout at desktop speed.
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Keep your existing thermal receipt and barcode label hardware while running every sale through an atomic local SQLite engine.
            </p>
          </div>
        </Reveal>
        <HardwareSpeedBento />
      </section>

      {/* 4. SUPABASE CREDENTIAL CONNECTION + SEPARATE CLOUD DB + MOBILE */}
      <section className="border-y border-slate-200/80 bg-slate-50/85 py-16 sm:py-22 dark:border-white/10 dark:bg-[#0a0c12]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CloudSupabaseConnector />
        </div>
      </section>

      {/* 5. WHY WE ARE DIFFERENT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Why stores switch from cloud-only and legacy POS
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Web-only POS tabs freeze when Wi-Fi drops. Legacy desktop tools trap your numbers on one counter PC. InventoriMan combines local desktop speed with cloud sync and mobile oversight.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ADVANTAGES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="specular-card h-full rounded-3xl border border-slate-200 bg-white p-7 transition-colors hover:border-blue-500/40 dark:border-white/10 dark:bg-[#10131b]">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${item.accent}`}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 flex justify-start">
          <Link
            href="/why-us"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-white/10 dark:bg-[#10131b] dark:text-slate-100 dark:hover:bg-white/5"
          >
            Compare side-by-side architecture
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 6. REAL APP SCREENS GALLERY */}
      <section className="border-y border-slate-200/80 bg-slate-50/80 py-16 sm:py-22 dark:border-white/10 dark:bg-[#0a0c12]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl space-y-2">
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                  Built for the whole store lifecycle
                </h2>
                <p className="text-base text-slate-600 dark:text-slate-300">
                  Switch between dark and light mode using the theme toggle above — every screen inside InventoriMan adapts just as smoothly.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Printer size={15} className="text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  Thermal &amp; Label Print
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BarChart3 size={15} className="text-amber-500" aria-hidden="true" />
                  7-Tab Analytics
                </span>
              </div>
            </div>
          </Reveal>
          <LiveScreenShowcase />
        </div>
      </section>

      {/* 7. MOBILE OWNER APP TEASER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="specular-card grid grid-cols-1 items-center gap-10 rounded-3xl border border-slate-200 bg-white p-7 sm:p-10 lg:grid-cols-12 dark:border-white/15 dark:bg-[#10131b]">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3.5 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
              <Smartphone size={14} aria-hidden="true" />
              <span>Companion Mobile Owner App</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Watch your store sales from anywhere in the world
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Step out of the shop without losing visibility. The InventoriMan mobile companion connects to your isolated Supabase store sync so you can review revenue, purchases, low-stock alerts, and shift closures right from your phone.
            </p>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {[
                "Today's sales and net profit snapshot",
                "Low-stock & batch expiry alerts",
                "Honest 'Last synced' freshness stamp",
                "Staff shift and refund oversight",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-500" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/mobile"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
              >
                Explore the Mobile App
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto max-w-xs rounded-[2.2rem] border-4 border-slate-800 bg-[#0b1120] p-5 text-white shadow-2xl dark:border-slate-700">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Owner Companion</span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                  Synced
                </span>
              </div>
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-slate-400">Store Snapshot</p>
                <p className="mt-1 text-xl font-bold">Live Till Telemetry</p>
                <div className="mt-4 flex h-16 items-end gap-2">
                  {[38, 62, 48, 76, 58, 88, 95].map((h, i) => (
                    <div
                      key={i}
                      className={i === 6 ? "flex-1 rounded-md bg-amber-400" : "flex-1 rounded-md bg-blue-500"}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-3 space-y-2.5">
                <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-3">
                  <p className="text-xs font-semibold">Cashier Shifts &amp; Payouts</p>
                  <p className="text-[11px] text-slate-400">Synced directly from counter SQLite</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-3">
                  <p className="text-xs font-semibold">Separate Store Database</p>
                  <p className="text-[11px] text-slate-400">Scoped strictly to your store ID</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. BOTTOM CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-amber-300">
                Global Launch Approaching · Early Access Open
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to run your shop without internet headaches?
              </h2>
              <p className="text-sm leading-relaxed text-blue-100 sm:text-base">
                Reserve your free trial for Windows or macOS, choose your business mode, and connect your mobile companion app with isolated cloud sync.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/trial"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition-colors hover:bg-amber-300"
              >
                Start Free Trial
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Explore 12 Modes
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
