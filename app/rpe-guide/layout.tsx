import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ghid RPE pentru Începători: Scala Efortului Perceput | GymBro.ro",
  description: "Ce este RPE, cum folosești scala 1–10 și RIR ca să-ți dozezi greutățile la sală mai eficient și mai sigur.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Ghid RPE pentru Începători: Scala Efortului Perceput | GymBro.ro",
    description: "Ce este RPE, cum folosești scala 1–10 și RIR ca să-ți dozezi greutățile la sală mai eficient și mai sigur.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
