import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Box Breathing: Tehnica de Respirație 4-4-4-4 | GymBro.ro",
  description: "Cum faci box breathing pas cu pas: respirația în pătrat pentru calm și concentrare în situații stresante. 5 minute.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Box Breathing: Tehnica de Respirație 4-4-4-4 | GymBro.ro",
    description: "Cum faci box breathing pas cu pas: respirația în pătrat pentru calm și concentrare în situații stresante. 5 minute.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
