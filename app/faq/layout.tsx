import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Întrebări Frecvente despre GymBro.ro | GymBro.ro",
  description: "Răspunsuri despre calculatoarele GymBro, programele de antrenament, meal prep și cum folosești gratuit site-ul.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Întrebări Frecvente despre GymBro.ro | GymBro.ro",
    description: "Răspunsuri despre calculatoarele GymBro, programele de antrenament, meal prep și cum folosești gratuit site-ul.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
