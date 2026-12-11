"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ACTIVITY_LEVELS, calculateCalories, type Goal, type Sex } from "@/lib/calories";

const GOALS: { v: Goal; label: string }[] = [
  { v: "lose", label: "Slăbire" },
  { v: "maintain", label: "Menținere" },
  { v: "gain", label: "Masă" },
];

function Seg<T extends string>({ value, options, onChange, label }: { value: T; options: { v: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-xl bg-white/[0.04] p-1 border border-white/10">
      {options.map((o) => (
        <button
          key={o.v}
          type="button"
          role="radio"
          aria-checked={value === o.v}
          onClick={() => onChange(o.v)}
          className={`flex-1 rounded-lg py-2 text-sm transition-colors ${value === o.v ? "bg-violet-600 text-white shadow" : "text-slate-400 hover:text-white"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Slider({ id, label, value, min, max, unit, onChange }: { id: string; label: string; value: number; min: number; max: number; unit: string; onChange: (n: number) => void }) {
  return (
    <div className="grid grid-cols-[88px_1fr_64px] items-center gap-3 text-sm">
      <label htmlFor={id} className="text-slate-300">{label}</label>
      <input id={id} type="range" min={min} max={max} value={value} onChange={(e) => onChange(+e.target.value)} className="w-full accent-emerald-400" />
      <output htmlFor={id} className="text-right font-mono text-white">{value} {unit}</output>
    </div>
  );
}

export default function HeroCalculator() {
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState(30);
  const [weight, setWeight] = useState(80);
  const [height, setHeight] = useState(175);
  const [activity, setActivity] = useState("1.55");
  const [goal, setGoal] = useState<Goal>("lose");

  const r = useMemo(
    () => calculateCalories({ sex, age, weight, height, activity: parseFloat(activity), goal }),
    [sex, age, weight, height, activity, goal]
  );
  const kcalP = r.macros.protein * 4, kcalC = r.macros.carbs * 4, kcalF = r.macros.fats * 9;
  const tot = kcalP + kcalC + kcalF || 1;
  const details = `/calculator?sex=${sex}&age=${age}&kg=${weight}&cm=${height}&act=${activity}&goal=${goal}`;

  return (
    <div className="relative rounded-3xl border border-violet-400/25 bg-slate-950/75 backdrop-blur-md p-5 sm:p-6 shadow-[0_0_0_1px_rgba(139,92,246,0.08),0_30px_90px_-30px_rgba(139,92,246,0.7)]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-white">Calculator calorii</h2>
        <span className="text-xs text-slate-500">ecuația Mifflin-St Jeor</span>
      </div>

      <div className="space-y-3.5">
        <Seg<Sex> label="Sex" value={sex} onChange={setSex} options={[{ v: "male", label: "Bărbat" }, { v: "female", label: "Femeie" }]} />
        <Slider id="hc-age" label="Vârstă" value={age} min={16} max={80} unit="ani" onChange={setAge} />
        <Slider id="hc-kg" label="Greutate" value={weight} min={40} max={160} unit="kg" onChange={setWeight} />
        <Slider id="hc-cm" label="Înălțime" value={height} min={140} max={215} unit="cm" onChange={setHeight} />
        <div className="grid grid-cols-[88px_1fr] items-center gap-3 text-sm">
          <label htmlFor="hc-act" className="text-slate-300">Activitate</label>
          <select id="hc-act" value={activity} onChange={(e) => setActivity(e.target.value)} className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-white">
            {ACTIVITY_LEVELS.map((a) => <option key={a.value} value={a.value}>{a.short}</option>)}
          </select>
        </div>
        <Seg<Goal> label="Obiectiv" value={goal} onChange={setGoal} options={GOALS} />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2.5" aria-live="polite">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="text-[11px] uppercase tracking-wider text-slate-500">BMR</div>
          <div className="font-mono text-xl text-white">{r.bmr}</div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="text-[11px] uppercase tracking-wider text-slate-500">Mentenanță</div>
          <div className="font-mono text-xl text-white">{r.tdee}</div>
        </div>
        <div className="rounded-xl border border-emerald-400/40 bg-emerald-400/10 p-3">
          <div className="text-[11px] uppercase tracking-wider text-emerald-300">Țintă / zi</div>
          <div className="font-mono text-xl text-emerald-300">{r.target}</div>
        </div>
      </div>

      <div className="mt-4 flex h-2.5 overflow-hidden rounded-full" aria-hidden="true">
        <i className="block bg-violet-500 transition-all" style={{ width: `${(kcalP / tot) * 100}%` }} />
        <i className="block bg-emerald-400 transition-all" style={{ width: `${(kcalC / tot) * 100}%` }} />
        <i className="block bg-amber-400 transition-all" style={{ width: `${(kcalF / tot) * 100}%` }} />
      </div>
      <div className="mt-2 flex justify-between font-mono text-xs text-slate-400">
        <span><span className="text-violet-300">●</span> Proteine {r.macros.protein} g</span>
        <span><span className="text-emerald-300">●</span> Carbo {r.macros.carbs} g</span>
        <span><span className="text-amber-300">●</span> Grăsimi {r.macros.fats} g</span>
      </div>

      <Link href={details} className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-violet-700 py-3 text-sm font-semibold text-white hover:from-violet-500 hover:to-violet-600 transition-colors">
        Vezi planul complet <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
