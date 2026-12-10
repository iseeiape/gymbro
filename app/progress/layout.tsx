import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tracker Progres Fitness Gratuit | GymBro.ro",
  description: "Urmărește-ți greutatea și transformarea cu grafice simple, direct în browser. Gratuit, fără cont.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Tracker Progres Fitness Gratuit | GymBro.ro",
    description: "Urmărește-ți greutatea și transformarea cu grafice simple, direct în browser. Gratuit, fără cont.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
