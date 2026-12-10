import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meditație și Tehnici de Respirație pentru Stres și Somn | GymBro.ro",
  description: "Tehnici de respirație și meditații ghidate pentru claritate mentală, mai puțin stres și somn mai bun. Începe cu 5 minute pe zi.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Meditație și Tehnici de Respirație pentru Stres și Somn | GymBro.ro",
    description: "Tehnici de respirație și meditații ghidate pentru claritate mentală, mai puțin stres și somn mai bun. Începe cu 5 minute pe zi.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
