import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yoga Acasă: Programe pentru Începători, Flexibilitate, Stres și Slăbire | GymBro.ro",
  description: "Programe de yoga gratuite pentru toate nivelurile: începători, flexibilitate, reducerea stresului și slăbire. Fără echipament.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Yoga Acasă: Programe pentru Începători, Flexibilitate, Stres și Slăbire | GymBro.ro",
    description: "Programe de yoga gratuite pentru toate nivelurile: începători, flexibilitate, reducerea stresului și slăbire. Fără echipament.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
