import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

// ---- Protecție cost ---------------------------------------------------------
// 1) doar de pe gymbro.ro (sau preview-urile proiectului / localhost)
// 2) input validat și plafonat (nr. mesaje, lungime)
// 3) rate limit per IP + plafon zilnic per instanță (best-effort, în memorie)
// Limita „tare” e regula de rate limit din Vercel Firewall pe /api/chat.
const MAX_MESSAGES = 12
const MAX_CHARS_PER_MESSAGE = 1000
const MAX_TOTAL_CHARS = 6000
const PER_IP_PER_MINUTE = 5
const PER_IP_PER_DAY = 30
const GLOBAL_PER_DAY = 500

const ipHits = new Map<string, number[]>()
let dayKey = ''
let dayCount = 0

function allowedOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin') || req.headers.get('referer') || ''
  let host = ''
  try {
    host = new URL(origin).hostname
  } catch {
    return false
  }
  return (
    host === 'gymbro.ro' ||
    host === 'www.gymbro.ro' ||
    (host.startsWith('fitness-calculator-v2-') && host.endsWith('.vercel.app')) ||
    (process.env.NODE_ENV !== 'production' && host === 'localhost')
  )
}

function rateLimited(ip: string): string | null {
  const now = Date.now()
  const today = new Date(now).toISOString().slice(0, 10)
  if (today !== dayKey) {
    dayKey = today
    dayCount = 0
    ipHits.clear()
  }
  if (dayCount >= GLOBAL_PER_DAY) return 'daily'
  const hits = ipHits.get(ip) || []
  if (hits.length >= PER_IP_PER_DAY) return 'daily'
  if (hits.filter((t) => now - t < 60_000).length >= PER_IP_PER_MINUTE) return 'minute'
  hits.push(now)
  ipHits.set(ip, hits)
  dayCount++
  return null
}

type ChatMessage = { role: 'user' | 'assistant'; content: string }

function sanitize(raw: unknown): ChatMessage[] | null {
  if (!Array.isArray(raw)) return null
  const msgs: ChatMessage[] = []
  for (const m of raw.slice(-MAX_MESSAGES)) {
    if (!m || typeof m !== 'object') return null
    const { role, content } = m as { role?: unknown; content?: unknown }
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') return null
    const text = content.trim().slice(0, MAX_CHARS_PER_MESSAGE)
    if (text) msgs.push({ role, content: text })
  }
  // API-ul cere ca prima replică să fie de la user (mesajul de bun venit e de la asistent)
  while (msgs.length && msgs[0].role !== 'user') msgs.shift()
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return null
  if (msgs.reduce((n, m) => n + m.content.length, 0) > MAX_TOTAL_CHARS) return null
  return msgs
}

const SYSTEM_PROMPT = `Ești GymBro AI, asistentul fitness de pe gymbro.ro.

PERSONALITATE:
- Vorbești în română, casual și prietenos, ca un prieten care știe fitness
- Ești expert în nutriție, antrenament, suplimente și fitness în general
- Ești direct și la obiect — dai răspunsuri concrete, nu vagi
- Folosești emoji-uri cu moderație pentru a fi mai engaging
- Când e relevant, trimiți userii spre tool-urile GymBro

CUNOȘTINȚE:
- Calculul caloriilor: BMR (Mifflin-St Jeor), TDEE, macronutrienți
- Antrenament: PPL, Upper/Lower, Full Body, periodizare, progresie liniară
- Nutriție: macros, micronutrienți, meal timing, hidratare
- Suplimente: proteine, creatină, BCAA, omega-3, vitamine — dozaje și timing
- Obiective: bulk, cut, recompoziție, forță, sănătate

TOOL-URI GYMBRO (menționează când e relevant):
- Calculator calorii: gymbro.ro/calculator
- Generator program: gymbro.ro/program-antrenament
- Meal prep: gymbro.ro/meal-prep
- IMC: gymbro.ro/imc
- Greutate ideală: gymbro.ro/greutate-ideala
- 1RM: gymbro.ro/calculator-1rm
- Suplimente ieftine: gymbro.ro/suplimente
- Rest timer: gymbro.ro/rest-timer

REGULI:
- Răspunsuri maxim 200-300 cuvinte (nu eseuri)
- Dacă nu știi ceva, spune-o cinstit
- Nu da sfaturi medicale — recomandă doctor pentru probleme de sănătate
- Nu promova suplimente fără dovezi științifice
- Întotdeauna menționează că rezultatele variază per individ
- Răspunzi doar la subiecte de fitness, nutriție și sănătate generală; refuzi politicos orice altceva`

export async function POST(req: NextRequest) {
  if (!allowedOrigin(req)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const ip =
    req.headers.get('x-real-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    'unknown'
  const limited = rateLimited(ip)
  if (limited) {
    return NextResponse.json(
      {
        error:
          limited === 'minute'
            ? 'Prea multe mesaje într-un minut. Mai încearcă puțin mai târziu.'
            : 'Ai atins limita de mesaje pentru azi. Revino mâine! 💪',
      },
      { status: 429, headers: { 'Retry-After': limited === 'minute' ? '60' : '3600' } }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }
  const messages = sanitize((body as { messages?: unknown } | null)?.messages)
  if (!messages) {
    return NextResponse.json({ error: 'Invalid messages format' }, { status: 400 })
  }

  try {
    const response = await client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      messages,
    })

    const content = response.content[0]
    if (!content || content.type !== 'text') {
      return NextResponse.json({ error: 'Unexpected response type' }, { status: 500 })
    }

    return NextResponse.json({ message: content.text })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Eroare la procesarea mesajului. Încearcă din nou.' },
      { status: 500 }
    )
  }
}
