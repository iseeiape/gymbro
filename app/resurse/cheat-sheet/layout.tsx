import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cheat Sheet Calculatoare Fitness: Formule IMC, Calorii, 1RM | GymBro.ro",
  description: "Formule și valori de referință pentru IMC, calorii (BMR/TDEE), 1RM și greutate ideală, într-o singură pagină.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Cheat Sheet Calculatoare Fitness: Formule IMC, Calorii, 1RM | GymBro.ro",
    description: "Formule și valori de referință pentru IMC, calorii (BMR/TDEE), 1RM și greutate ideală, într-o singură pagină.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
