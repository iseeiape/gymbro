import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meditație Body Scan: Ghid Pas cu Pas | GymBro.ro",
  description: "Meditație body scan de 10–20 de minute pentru relaxare profundă și eliberarea tensiunii din corp.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Meditație Body Scan: Ghid Pas cu Pas | GymBro.ro",
    description: "Meditație body scan de 10–20 de minute pentru relaxare profundă și eliberarea tensiunii din corp.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
