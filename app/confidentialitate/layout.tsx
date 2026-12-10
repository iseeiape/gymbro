import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Politica de Confidențialitate | GymBro.ro",
  description: "Ce date colectează GymBro.ro, cum folosim cookie-urile și Google Analytics și ce drepturi ai.",
  robots: { index: false, follow: false },
}

export default function ConfidentialitatLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
