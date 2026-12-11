// Link-uri de afiliere, configurate DOAR din variabile de mediu (Vercel → Settings → Environment Variables).
// Cât timp o variabilă lipsește, linkul rămâne cel direct (nu inventăm coduri).
//
// Formate:
//  - template cu {url} (URL-ul destinație, encodat) – ex. Awin / Myprotein:
//      NEXT_PUBLIC_AFF_MYPROTEIN="https://www.awin1.com/cread.php?awinmid=MID&awinaffid=AFFID&ued={url}"
//  - eMAG prin Profitshare: deep link-ul generat în contul Profitshare, cu {url} în locul destinației:
//      NEXT_PUBLIC_AFF_EMAG="https://l.profitshare.ro/...{url}"
//  - iHerb: cod de recomandare, adăugat ca parametru:
//      NEXT_PUBLIC_IHERB_RCODE="ABC1234"

type Rule = { match: (host: string) => boolean; template?: string; param?: [string, string | undefined] }

const RULES: Rule[] = [
  { match: (h) => h.endsWith('emag.ro'), template: process.env.NEXT_PUBLIC_AFF_EMAG },
  { match: (h) => h.includes('myprotein.'), template: process.env.NEXT_PUBLIC_AFF_MYPROTEIN },
  { match: (h) => h.endsWith('iherb.com'), param: ['rcode', process.env.NEXT_PUBLIC_IHERB_RCODE] },
  { match: (h) => h.endsWith('allnutrition.ro'), template: process.env.NEXT_PUBLIC_AFF_ALLNUTRITION },
  { match: (h) => h.endsWith('fitshop.ro'), template: process.env.NEXT_PUBLIC_AFF_FITSHOP },
]

function ruleFor(url: string): Rule | undefined {
  try {
    const host = new URL(url).hostname
    return RULES.find((r) => r.match(host))
  } catch {
    return undefined
  }
}

/** URL-ul final (cu tracking dacă există cod configurat pentru magazin). */
export function affiliateUrl(url: string): string {
  const rule = ruleFor(url)
  if (!rule) return url
  if (rule.template && rule.template.includes('{url}')) {
    return rule.template.replace('{url}', encodeURIComponent(url))
  }
  if (rule.param && rule.param[1]) {
    const u = new URL(url)
    u.searchParams.set(rule.param[0], rule.param[1])
    return u.toString()
  }
  return url
}

/** true dacă linkul către acest URL ne aduce comision (pentru marcaj + rel="sponsored"). */
export function isAffiliate(url: string): boolean {
  return affiliateUrl(url) !== url
}

/** rel corect: sponsored doar pe linkurile afiliate, nofollow pe toate cele externe comerciale. */
export function outboundRel(url: string): string {
  return isAffiliate(url) ? 'sponsored nofollow noopener noreferrer' : 'nofollow noopener noreferrer'
}

/** Eveniment GA4 (se trimite doar dacă vizitatorul a acceptat cookie-urile și gtag e încărcat). */
export function trackOutbound(store: string, product: string) {
  if (typeof window === 'undefined') return
  const w = window as unknown as { gtag?: (...args: unknown[]) => void }
  w.gtag?.('event', 'affiliate_click', { store, product })
}
