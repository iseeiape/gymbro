import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Termeni și Condiții | GymBro.ro",
  description: "Termenii și condițiile de utilizare ale site-ului GymBro.ro.",
  robots: { index: false, follow: false },
}

export default function TermeniLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
