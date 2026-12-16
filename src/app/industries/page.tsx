import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ModeSimulator } from "@/components/industries/ModeSimulator";

export const metadata: Metadata = {
  title: "12 Business Modes",
  description:
    "Discover how InventoriMan's capability engine transforms one desktop POS across Fashion, Textile, Grocery, Restaurant, Pharmacy, Electronics, Jewelry, and more.",
};

export default function IndustriesPage() {
  return (
    <div className="tech-grid-bg py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <header className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            Capability-Driven Architecture
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            One platform. Twelve industries. Zero bloat.
          </h1>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Most POS systems cram unrelated buttons onto every screen. InventoriMan never branches on a rigid template — it uses 24 modular capability flags so your store only sees the exact tools it needs.
          </p>
        </header>

        <ModeSimulator />

        {/* Real Settings Mode Picker Screenshot */}
        <section className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:grid-cols-12 lg:p-10 dark:border-white/10 dark:bg-[#111318]">
          <div className="space-y-4 lg:col-span-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Inside the real Settings switcher
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Store owners can switch business modes or configure custom hybrid flags directly from System Preferences — immediately adapting POS product cards, units, and navigation.
            </p>
            <div className="pt-2">
              <Link
                href="/trial"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Request Free Trial for Your Mode
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-xl lg:col-span-7 dark:border-white/10">
            <Image
              src="/screenshots/modes-dark.png"
              alt="InventoriMan System Preferences Business Mode Picker screenshot"
              width={1440}
              height={900}
              className="h-auto w-full object-cover"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
