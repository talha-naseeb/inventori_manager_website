import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cloud, Monitor, Smartphone } from "lucide-react";
import { MOBILE_APP_CAPABILITIES } from "@/data/productData";
import { MobileAppPreview } from "@/components/mobile/MobileAppPreview";
import { CloudSupabaseConnector } from "@/components/home/CloudSupabaseConnector";

export const metadata: Metadata = {
  title: "Mobile Owner App",
  description:
    "View your store's synced sales, profits, purchase orders, and stock alerts from anywhere in the world with the InventoriMan mobile companion app.",
};

export default function MobileAppPage() {
  return (
    <div className="tech-grid-bg py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3.5 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
              <Smartphone size={14} aria-hidden="true" />
              Included Companion · iOS & Android
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Your store in your pocket, wherever you travel
            </h1>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Your desktop POS stays 100% offline-first at the counter. Whenever it connects, encrypted delta sync updates your store cloud — so you can inspect sales, staff activity, and inventory from anywhere in the world.
            </p>

            <div className="space-y-4 pt-2">
              {MOBILE_APP_CAPABILITIES.map((cap) => (
                <div key={cap.title} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald-500" aria-hidden="true" />
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      {cap.title}
                    </h2>
                    <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                      {cap.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/trial"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Request Early Access (Desktop + Mobile)
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MobileAppPreview />
          </div>
        </div>

        {/* Desktop -> Cloud -> Mobile Flow */}
        <section className="rounded-3xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-[#111318]">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            How offline desktop data reaches your phone safely
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Monitor,
                step: "1. Counter Terminal",
                desc: "Sales write immediately to local SQLite and enter a UUID v4 sync queue — zero waiting on Wi-Fi.",
              },
              {
                icon: Cloud,
                step: "2. Isolated Store Cloud",
                desc: "Background sync pushes delta changes scoped strictly to your store_id with Supabase Row-Level Security.",
              },
              {
                icon: Smartphone,
                step: "3. Owner Mobile App",
                desc: "Read-only owner dashboard mirrors the exact POS numbers and stamps every screen with 'Last synced HH:MM'.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.step}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Icon size={19} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {card.step}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <CloudSupabaseConnector />
      </div>
    </div>
  );
}
