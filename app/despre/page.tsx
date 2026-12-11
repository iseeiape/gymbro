import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/mdx'
import { alimentPages } from '../alimente/data'
import { exercisePages } from '../exercitii/data'
import { Pill, Salad, Target, Calculator, Dumbbell } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Despre Dan | Bodybuilding, dieting, nutriție și suplimente – GymBro.ro',
  description: 'Sunt Dan, amator de bodybuilding, dieting, nutriție și suplimente, cu peste 10 ani de sală. GymBro.ro e proiectul meu: calculatoare gratuite, ghiduri și păreri sincere despre suplimente.',
  alternates: { canonical: 'https://gymbro.ro/despre' },
  openGraph: {
    images: ["/og-default.png"],
    title: 'Despre Dan, autorul GymBro.ro',
    description: 'Amator de bodybuilding, dieting, nutriție și suplimente. Calculatoare gratuite și ghiduri în română.',
    url: 'https://gymbro.ro/despre',
    type: 'profile',
  },
}

const profileSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: 'https://gymbro.ro/despre',
  inLanguage: 'ro-RO',
  mainEntity: {
    '@type': 'Person',
    '@id': 'https://gymbro.ro/despre#dan',
    name: 'Dan',
    url: 'https://gymbro.ro/despre',
    description: 'Amator de bodybuilding, dieting, nutriție și suplimente; autorul GymBro.ro.',
    knowsAbout: ['bodybuilding', 'dieting', 'nutriție', 'suplimente alimentare', 'antrenament de forță'],
    worksFor: { '@id': 'https://gymbro.ro/#organization' },
  },
}

const features = [
  {
    icon: Dumbbell,
    title: 'Bodybuilding',
    description:
      'Antrenament pentru masă musculară: split-uri, volum, progresie și cum îți alegi exercițiile pentru punctele slabe.',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    border: 'border-blue-500/30',
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-500/10',
  },
  {
    icon: Target,
    title: 'Dieting',
    description:
      'Deficit caloric, cut și bulk, slăbit fără să pierzi mușchi. Cu cifre, nu cu „mănâncă curat”.',
    gradient: 'from-yellow-500/20 to-orange-500/20',
    border: 'border-yellow-500/30',
    iconColor: 'text-yellow-400',
    iconBg: 'bg-yellow-500/10',
  },
  {
    icon: Salad,
    title: 'Nutriție',
    description:
      'Proteine, macronutrienți, meal prep și valori nutriționale pentru alimentele pe care le găsești în România.',
    gradient: 'from-green-500/20 to-emerald-500/20',
    border: 'border-green-500/30',
    iconColor: 'text-green-400',
    iconBg: 'bg-green-500/10',
  },
  {
    icon: Pill,
    title: 'Suplimente',
    description:
      'Ce are dovezi în spate și ce e doar marketing: creatină, whey, omega-3, dar și boosterele de testosteron.',
    gradient: 'from-purple-500/20 to-pink-500/20',
    border: 'border-purple-500/30',
    iconColor: 'text-purple-400',
    iconBg: 'bg-purple-500/10',
  },
]

// Cifre calculate din conținutul real al site-ului, nu scrise de mână
const stats = [
  { value: String(getAllPosts().length), label: 'Articole și ghiduri' },
  { value: String(alimentPages.length), label: 'Alimente cu valori nutriționale' },
  { value: String(exercisePages.length), label: 'Pagini de exerciții' },
]

export default function DesprePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* JSON-LD ProfilePage + Person */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-400 mb-6">
            <Dumbbell className="h-4 w-4 text-blue-400" />
            <span>Autorul GymBro.ro</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-blue-300 bg-clip-text text-transparent">
            Salut, sunt Dan
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Amator de bodybuilding, dieting, nutriție și suplimente. Merg la sală de peste
            10 ani, iar aici scriu ce am învățat: ce funcționează, ce e doar marketing și
            cum îți calculezi singur caloriile.
          </p>
        </div>
      </section>

      {/* Misiunea noastră */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              De ce GymBro.ro
            </h2>
            <div className="space-y-6 text-slate-300 text-base md:text-lg leading-relaxed">
              <p>
                GymBro.ro e proiectul meu personal. Nu sunt antrenor certificat și nici medic:
                sunt un amator care se antrenează de peste 10 ani și care citește mult despre
                bodybuilding, dieting, nutriție și suplimente.
              </p>
              <p>
                Aici pun ce folosesc și eu: calculatoare de calorii și macronutrienți, programe
                de antrenament, valori nutriționale pentru alimentele din România și păreri
                sincere despre suplimente, inclusiv despre cele care nu merită banii.
              </p>
              <p>
                Totul e gratuit și fără cont.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* De ce GymBro? */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">
            Despre ce <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">scriu</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className={`bg-gradient-to-br ${feature.gradient} border ${feature.border} rounded-2xl p-6 md:p-8 hover:scale-[1.02] transition-transform`}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.iconBg} mb-4`}>
                  <feature.icon className={`h-6 w-6 ${feature.iconColor}`} />
                </div>
                <h3 className="text-lg font-bold mb-3 text-white">{feature.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metodologia noastră */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/20 rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
              Cum lucrez
            </h2>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed text-center max-w-3xl mx-auto">
              Calculatoarele folosesc formule cunoscute: BMR cu ecuația Mifflin-St Jeor, TDEE cu
              factorii de activitate standard și macronutrienți adaptați obiectivului. Programele
              de antrenament se bazează pe progresie și volum controlat. Când scriu despre
              suplimente, mă uit la studii, nu la eticheta producătorului. Dacă găsești o
              greșeală, <Link href="/contact" className="underline text-blue-300 hover:text-blue-200">scrie-mi</Link> și o corectez.
            </p>
            <p className="mt-6 text-sm text-slate-400 leading-relaxed text-center max-w-3xl mx-auto">
              Informațiile de pe GymBro.ro sunt educaționale și nu înlocuiesc sfatul unui medic sau
              nutriționist, mai ales dacă ai o afecțiune, iei medicamente sau vrei să iei suplimente
              cu efect hormonal.
            </p>
          </div>
        </div>
      </section>

      {/* Cifrele noastre */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">
            Ce găsești pe site
          </h2>
          <div className="grid grid-cols-3 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 text-center hover:bg-white/8 transition-colors"
              >
                <div className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-400 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-10 md:p-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Gata să începi?
            </h2>
            <p className="text-slate-400 mb-8 text-base md:text-lg">
              Calculează-ți caloriile sau generează-ți un program de antrenament. Durează un minut.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/calculator"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-xl font-semibold transition-all shadow-lg hover:shadow-blue-500/25"
              >
                <Calculator className="h-5 w-5" />
                Calculator Calorii
              </Link>
              <Link
                href="/program-antrenament"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 rounded-xl font-semibold transition-all shadow-lg hover:shadow-purple-500/25"
              >
                <Dumbbell className="h-5 w-5" />
                Generator Program
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
