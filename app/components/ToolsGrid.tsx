"use client";

import { useState } from "react";
import Link from "next/link";

export type Tool = { title: string; description: string; href: string; emoji: string; cat: "nutr" | "train" | "body" };

const TABS = [
  { v: "all", label: "Toate" },
  { v: "nutr", label: "Nutriție" },
  { v: "train", label: "Antrenament" },
  { v: "body", label: "Corp" },
] as const;

export default function ToolsGrid({ tools }: { tools: Tool[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["v"]>("all");
  const shown = tools.filter((t) => tab === "all" || t.cat === tab);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">Unelte gratuite</h2>
        <div role="tablist" aria-label="Filtrează uneltele" className="flex gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1">
          {TABS.map((t) => (
            <button
              key={t.v}
              role="tab"
              aria-selected={tab === t.v}
              onClick={() => setTab(t.v)}
              className={`rounded-lg px-3.5 py-2 text-sm transition-colors ${tab === t.v ? "bg-violet-500/25 text-white" : "text-slate-300 hover:text-white"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((t, i) => {
          const green = i % 2 === 1;
          return (
            <Link
              key={t.href}
              href={t.href}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all hover:-translate-y-0.5 hover:bg-white/[0.07] hover:border-violet-400/40"
            >
              <div className={`mb-4 grid h-11 w-11 place-items-center rounded-xl text-xl ${green ? "bg-emerald-400/15" : "bg-violet-500/15"}`} aria-hidden="true">
                {t.emoji}
              </div>
              <h3 className="mb-1.5 text-lg font-semibold text-white">{t.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{t.description}</p>
              <div className={`mt-4 text-sm ${green ? "text-emerald-300" : "text-violet-300"} group-hover:translate-x-1 transition-transform`}>Deschide →</div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
