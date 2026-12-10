import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Respirația 4-7-8: Cum Se Face și Când Ajută | GymBro.ro",
  description: "Tehnica de respirație 4-7-8 explicată pas cu pas: calmează sistemul nervos și te ajută să adormi mai ușor.",
  openGraph: {
    images: ["/og-default.png"],
    title: "Respirația 4-7-8: Cum Se Face și Când Ajută | GymBro.ro",
    description: "Tehnica de respirație 4-7-8 explicată pas cu pas: calmează sistemul nervos și te ajută să adormi mai ușor.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
