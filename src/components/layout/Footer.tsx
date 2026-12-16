import Image from "next/image";
import Link from "next/link";
import { Globe, Smartphone, ShieldCheck } from "lucide-react";

const PRODUCT_LINKS = [
  { href: "/features", label: "Modules & Abilities" },
  { href: "/industries", label: "12 Business Modes" },
  { href: "/why-us", label: "Why InventoriMan" },
  { href: "/mobile", label: "Mobile Owner App" },
  { href: "/trial", label: "Start Free Trial" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-[#09090b]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/logo-icon.png"
                alt="InventoriMan logo"
                width={36}
                height={36}
                className="rounded-xl"
              />
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                InventoriMan
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              An offline-first desktop POS and adaptive inventory engine paired with cloud sync and an owner mobile companion — engineered for shops around the world.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Globe size={14} className="text-blue-600 dark:text-blue-400" aria-hidden="true" />
                Worldwide Release Coming Soon
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone size={14} className="text-amber-500" aria-hidden="true" />
                Desktop + Mobile Companion
              </span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Platform</h2>
            <ul className="space-y-2.5">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Architecture Promise</h2>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#111318]">
              <div className="flex items-start gap-3">
                <ShieldCheck size={20} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <div className="space-y-1.5 text-sm">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    100% Offline Checkout Guarantee
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Local SQLite transactions never wait on the cloud. Sync resumes automatically when connectivity returns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-white/10 dark:text-slate-400">
          <p>© 2026 InventoriMan. Built for global retail and hospitality.</p>
          <p>Windows · macOS · Mobile Companion (Coming Soon)</p>
        </div>
      </div>
    </footer>
  );
}
