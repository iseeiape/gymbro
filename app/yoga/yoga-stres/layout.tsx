import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yoga pentru Stres: Program Restaurativ de 20 de Minute | GymBro.ro",
  description: "O practică yoga blândă, cu 7 poziții și exerciții de respirație, care calmează sistemul nervos și reduce stresul.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Yoga pentru Stres: Program Restaurativ de 20 de Minute | GymBro.ro",
    description: "O practică yoga blândă, cu 7 poziții și exerciții de respirație, care calmează sistemul nervos și reduce stresul.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
