import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientHeader from "./components/ClientHeader";
import { GymBroChat } from "./components/GymBroChat";
import { CHAT_ENABLED } from "@/lib/features";
import FooterBanner from "./components/FooterBanner";
import ExitIntentPopup from "./components/ExitIntentPopup";
import CookieConsent from "./components/CookieConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://gymbro.ro'),
  title: "GymBro.ro - Platforma de Fitness All-in-One din România 🇷🇴",
  description: "Calculator calorii gratuit, programe de antrenament personalizate și meal prep în lei. Totul gratuit, fără cont. Creat pentru România.",
  keywords: "calculator calorii, program antrenament, meal prep, fitness romania, slabit, masa musculara, nutritie, gym, sala, BMR, TDEE, macronutrienti",
  authors: [{ name: "GymBro" }],
  creator: "GymBro",
  publisher: "GymBro",
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // './' = canonical self-referential pe fiecare rută (Next o rezolvă cu pathname-ul paginii)
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: "./",
    siteName: "GymBro.ro",
    title: "GymBro.ro - Platforma de Fitness All-in-One din România",
    description: "Calculator calorii gratuit, programe personalizate și meal prep în lei. Totul gratuit, fără cont. Creat pentru România. 💪",
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: "GymBro.ro – antrenament, nutriție și calculatoare fitness",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@gymbro_ro",
    creator: "@gymbro_ro",
    title: "GymBro.ro - Platforma de Fitness All-in-One din România",
    description: "Calculator calorii gratuit, programe personalizate și meal prep. Creat pentru România. 💪",
    images: ["/og-default.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <head>
        <meta name="google-site-verification" content="KAW2BhYs1OE4vBXi2oJZlZD5wV2nS680F1OZfPdwhek" />
        <meta name="msvalidate.01" content="6344903EC8E96B412B093C98F3AEAF3A" />
        {/* Schema.org: doar entități valabile pe tot site-ul */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://gymbro.ro/#website",
                  "name": "GymBro.ro",
                  "url": "https://gymbro.ro",
                  "inLanguage": "ro-RO",
                  "publisher": { "@id": "https://gymbro.ro/#organization" },
                },
                {
                  "@type": "Organization",
                  "@id": "https://gymbro.ro/#organization",
                  "name": "GymBro.ro",
                  "url": "https://gymbro.ro",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://gymbro.ro/logo.png",
                    "width": 512,
                    "height": 512,
                  },
                  "description": "Calculatoare fitness gratuite, programe de antrenament și ghiduri de nutriție pentru România.",
                },
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950`}
      >
        <ClientHeader />
        {children}
        <FooterBanner />
        <ExitIntentPopup />
        {CHAT_ENABLED && <GymBroChat />}
        <CookieConsent />
      </body>
    </html>
  );
}
