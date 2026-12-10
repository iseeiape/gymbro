import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yoga pentru Începători: Program de 15–20 de Minute | GymBro.ro",
  description: "Program de yoga blând pentru primii pași: 7 poziții de bază, fără echipament și fără experiență necesară.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Yoga pentru Începători: Program de 15–20 de Minute | GymBro.ro",
    description: "Program de yoga blând pentru primii pași: 7 poziții de bază, fără echipament și fără experiență necesară.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
