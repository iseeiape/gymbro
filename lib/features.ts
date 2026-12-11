// Comutatoare din variabile de mediu (Vercel → Environment Variables). Implicit: oprit.
// Chat-ul AI consumă credit Anthropic: îl pornești cu NEXT_PUBLIC_CHAT_ENABLED=true după ce ai credit.
export const CHAT_ENABLED = process.env.NEXT_PUBLIC_CHAT_ENABLED === 'true'
