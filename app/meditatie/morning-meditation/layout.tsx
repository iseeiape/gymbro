import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meditație de Dimineață de 5 Minute | GymBro.ro",
  description: "O meditație scurtă de dimineață pentru claritate și intenție, pas cu pas. Doar 5 minute.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Meditație de Dimineață de 5 Minute | GymBro.ro",
    description: "O meditație scurtă de dimineață pentru claritate și intenție, pas cu pas. Doar 5 minute.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
