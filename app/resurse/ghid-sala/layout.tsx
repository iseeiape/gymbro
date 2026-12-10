import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ghid pentru Începători la Sală | GymBro.ro",
  description: "Tot ce trebuie să știi ca să începi la sală: echipament, reguli, primul program de antrenament și nutriție de bază.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Ghid pentru Începători la Sală | GymBro.ro",
    description: "Tot ce trebuie să știi ca să începi la sală: echipament, reguli, primul program de antrenament și nutriție de bază.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
