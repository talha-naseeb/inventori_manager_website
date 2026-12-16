"use client";

import dynamic from "next/dynamic";

const Hero3DStage = dynamic(() => import("./Hero3DStage").then((m) => m.Hero3DStage), {
  ssr: false,
  loading: () => (
    <div className="flex flex-col gap-4">
      <div className="h-[400px] w-full animate-pulse rounded-3xl border border-slate-200 bg-slate-100 sm:h-[460px] lg:h-[510px] dark:border-white/10 dark:bg-[#111318]" />
      <div className="h-9" />
    </div>
  ),
});

export function Hero3DStageClient() {
  return <Hero3DStage />;
}
