import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yoga pentru Slăbire: Flow de 45 de Minute | GymBro.ro",
  description: "Flow-uri dinamice și poziții de forță pentru tonifiere și ardere de calorii. Program de yoga de 45 de minute, 8 poziții.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Yoga pentru Slăbire: Flow de 45 de Minute | GymBro.ro",
    description: "Flow-uri dinamice și poziții de forță pentru tonifiere și ardere de calorii. Program de yoga de 45 de minute, 8 poziții.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
