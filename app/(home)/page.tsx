import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import { ArrowRight } from "lucide-react";
import { CookieSettingsLink } from "../components/CookieConsent";
import StarSky from "../components/StarSky";
import HeroCalculator from "../components/HeroCalculator";
import ToolsGrid, { type Tool } from "../components/ToolsGrid";
import { getAllPosts, getPostBySlug } from "@/lib/mdx";
import { alimentPages } from "../alimente/data";
import { exercisePages } from "../exercitii/data";

const display = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-space-grotesk", display: "swap" });

const tools: Tool[] = [
  { emoji: "📋", title: "Program de antrenament", description: "Full Body, Upper/Lower sau PPL, după nivel, zile și echipament.", href: "/program-antrenament", cat: "train" },
  { emoji: "🥗", title: "Meal prep", description: "Plan pe 7 zile cu listă de cumpărături și buget în lei.", href: "/meal-prep", cat: "nutr" },
  { emoji: "🔥", title: "Calculator calorii", description: "BMR, TDEE și macronutrienți, cu toate detaliile și export.", href: "/calculator", cat: "nutr" },
  { emoji: "🏋️", title: "Calculator 1RM", description: "Maximul estimat și tabelul de procente pentru seriile tale.", href: "/calculator-1rm", cat: "train" },
  { emoji: "📏", title: "Body fat %", description: "Procentul de grăsime cu metoda US Navy, din câteva măsurători.", href: "/body-fat", cat: "body" },
  { emoji: "⚖️", title: "Calculator IMC", description: "Indicele de masă corporală și ce înseamnă pentru tine.", href: "/imc", cat: "body" },
  { emoji: "🎯", title: "Greutate ideală", description: "Intervalul de greutate după formulele Devine, Robinson și Miller.", href: "/greutate-ideala", cat: "body" },
  { emoji: "💧", title: "Necesar de apă", description: "Cât să bei în funcție de greutate, activitate și temperatură.", href: "/calculator-apa", cat: "nutr" },
  { emoji: "⏱️", title: "Rest timer", description: "Pauza dintre serii, cu preset-uri pentru forță și hipertrofie.", href: "/rest-timer", cat: "train" },
  { emoji: "📈", title: "Tracker progres", description: "Greutatea și transformarea ta în grafice, salvate în browser.", href: "/progress", cat: "body" },
  { emoji: "💊", title: "Suplimente", description: "Proteină, creatină, omega-3: ce merită și de unde le iei.", href: "/suplimente", cat: "nutr" },
];

// Câte un ghid din fiecare pilon: bodybuilding, dieting, nutriție, suplimente
const GUIDE_SLUGS = [
  "deadlift-ghid-tehnica",
  "cum-sa-slabesti-fara-sa-pierzi-muschi",
  "cata-proteina-ai-nevoie-pe-zi",
  "creatina-monohidrat-ghid-complet",
  "bulk-vs-cut-ghid-complet-romania",
  "meal-prep-ieftin-romania-lidl-kaufland",
];

const CATEGORY_LABEL: Record<string, string> = {
  antrenament: "Antrenament",
  nutritie: "Nutriție",
  "nutriție": "Nutriție",
  suplimente: "Suplimente",
  slabire: "Dieting",
};

export default function LandingPage() {
  const postCount = getAllPosts().length;
  const guides = GUIDE_SLUGS.map((s) => getPostBySlug(s)).filter((p): p is NonNullable<typeof p> => !!p);

  const stats = [
    { value: tools.length, label: "unelte gratuite" },
    { value: postCount, label: "ghiduri" },
    { value: alimentPages.length, label: "alimente analizate" },
    { value: exercisePages.length, label: "pagini de exerciții" },
  ];

  return (
    <div className={`${display.variable} relative min-h-screen bg-[#05040d] text-white font-sans`}>
      <StarSky />

      <main className="relative z-10">
        {/* Hero: titlul + calculatorul direct în pagină */}
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1fr_minmax(0,500px)] lg:gap-14 lg:px-8 lg:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-white/[0.04] px-3.5 py-1.5 text-sm text-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              Gratuit · Fără cont · În română
            </span>
            <h1 className="font-display mt-6 text-[42px] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Calculator calorii și antrenament,{" "}
              <span className="bg-gradient-to-r from-violet-300 to-emerald-300 bg-clip-text text-transparent">pe cifrele tale</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
              Află-ți caloriile și macronutrienții chiar aici, apoi generează-ți programul de antrenament și meal prep-ul pe
              aceleași cifre. Ghiduri despre bodybuilding, dieting, nutriție și suplimente, scrise de cineva care chiar merge la sală.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/program-antrenament" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold hover:border-emerald-400/60 hover:text-emerald-200 transition-colors">
                Program de antrenament <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/meal-prep" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold hover:border-emerald-400/60 hover:text-emerald-200 transition-colors">
                Meal prep <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/blog" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold hover:border-emerald-400/60 hover:text-emerald-200 transition-colors">
                Ghiduri <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <dl className="mt-12 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-bold">{s.value}</dd>
                  <dd className="text-sm text-slate-500">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <HeroCalculator />
        </section>

        {/* Unelte */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <ToolsGrid tools={tools} />
        </section>

        {/* Autorul */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-violet-500/[0.12] to-emerald-400/[0.06] p-7 text-center md:grid-cols-[auto_1fr_auto] md:gap-8 md:p-9 md:text-left">
            <div className="font-display mx-auto grid h-20 w-20 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#c4b5fd,#8b5cf6_45%,#1e1b4b)] text-3xl font-bold shadow-[0_0_40px_rgba(139,92,246,0.5)]" aria-hidden="true">
              D
            </div>
            <div>
              <h2 className="font-display mb-2 text-2xl font-bold">Salut, sunt Dan</h2>
              <p className="max-w-2xl leading-relaxed text-slate-400">
                Amator de bodybuilding, dieting, nutriție și suplimente, cu peste 10 ani de sală. Aici pun ce folosesc și eu:
                calculatoare, programe și păreri sincere despre suplimente, inclusiv despre cele care nu merită banii.
              </p>
            </div>
            <Link href="/despre" className="mx-auto inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold hover:border-emerald-400/60 hover:text-emerald-200 transition-colors">
              Despre mine <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Ghiduri */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Ghiduri de citit întâi</h2>
            <Link href="/blog" className="text-sm text-violet-300 hover:text-violet-200">Toate cele {postCount} de ghiduri →</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <Link key={g.slug} href={`/blog/${g.slug}`} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-emerald-400/50">
                <div className="text-xs uppercase tracking-[0.1em] text-emerald-300">{CATEGORY_LABEL[g.category] ?? g.category}</div>
                <h3 className="mt-2.5 mb-3 text-lg font-semibold leading-snug">{g.title}</h3>
                <div className="text-sm text-slate-500">{g.readingTime} min citire</div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="col-span-2 md:col-span-1">
              <div className="font-display mb-3 text-xl font-bold">GymBro<span className="text-emerald-400">.ro</span></div>
              <p className="text-sm text-slate-500">Calculatoare fitness gratuite, programe de antrenament și ghiduri de nutriție, în română. Scris de Dan.</p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Unelte</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/calculator" className="hover:text-white">Calculator calorii</Link></li>
                <li><Link href="/program-antrenament" className="hover:text-white">Program de antrenament</Link></li>
                <li><Link href="/meal-prep" className="hover:text-white">Meal prep</Link></li>
                <li><Link href="/yoga" className="hover:text-white">Yoga</Link></li>
                <li><Link href="/meditatie" className="hover:text-white">Meditație</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Resurse</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/blog" className="hover:text-white">Ghiduri</Link></li>
                <li><Link href="/exercitii" className="hover:text-white">Exerciții</Link></li>
                <li><Link href="/alimente" className="hover:text-white">Alimente</Link></li>
                <li><Link href="/despre" className="hover:text-white">Despre</Link></li>
                <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/termeni" className="hover:text-white">Termeni și condiții</Link></li>
                <li><Link href="/confidentialitate" className="hover:text-white">Confidențialitate</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                <li><CookieSettingsLink className="hover:text-white" /></li>
              </ul>
            </div>
          </div>
          <p className="border-t border-white/10 pt-8 text-sm text-slate-500">© 2026 GymBro.ro</p>
        </div>
      </footer>
    </div>
  );
}
