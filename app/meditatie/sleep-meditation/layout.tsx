import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meditație pentru Somn: Adormi Mai Ușor | GymBro.ro",
  description: "Meditație ghidată de 15–20 de minute pentru relaxare profundă și un somn mai bun, fără efort.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Meditație pentru Somn: Adormi Mai Ușor | GymBro.ro",
    description: "Meditație ghidată de 15–20 de minute pentru relaxare profundă și un somn mai bun, fără efort.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
