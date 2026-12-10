import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yoga pentru Flexibilitate și Mobilitate: Program de 30 de Minute | GymBro.ro",
  description: "7 poziții care cresc mobilitatea și eliberează tensiunea din spate și șolduri. Ideal dacă stai mult la birou.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Yoga pentru Flexibilitate și Mobilitate: Program de 30 de Minute | GymBro.ro",
    description: "7 poziții care cresc mobilitatea și eliberează tensiunea din spate și șolduri. Ideal dacă stai mult la birou.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
