import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | GymBro.ro",
  description: "Scrie-ne pentru întrebări, sugestii sau colaborări legate de GymBro.ro.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Contact | GymBro.ro",
    description: "Scrie-ne pentru întrebări, sugestii sau colaborări legate de GymBro.ro.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
