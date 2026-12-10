"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";

// GA4 se încarcă DOAR după acceptul explicit al vizitatorului (GDPR / ePrivacy).
// Fără accept: niciun script Google, niciun cookie _ga.
const GA_ID = "G-WMLW27K2BC";
const KEY = "gb_cookie_consent"; // "granted" | "denied"
export const OPEN_EVENT = "gb-open-cookie-settings";

export default function CookieConsent() {
  const [choice, setChoice] = useState<"granted" | "denied" | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "granted" || saved === "denied") setChoice(saved);
    else setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  const decide = (value: "granted" | "denied") => {
    localStorage.setItem(KEY, value);
    if (value === "denied" && choice === "granted") {
      // retragere consimțământ: ștergem cookie-urile GA deja puse și reîncărcăm fără GA
      document.cookie.split(";").forEach((c) => {
        const name = c.split("=")[0].trim();
        if (name.startsWith("_ga")) {
          document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname}`;
          document.cookie = `${name}=; Max-Age=0; path=/`;
        }
      });
      location.reload();
      return;
    }
    setChoice(value);
    setOpen(false);
  };

  return (
    <>
      {choice === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      )}

      {open && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Consimțământ cookie-uri"
          className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          <div className="mx-auto max-w-3xl rounded-2xl border border-white/15 bg-slate-900/95 backdrop-blur-md shadow-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-sm text-slate-200 leading-relaxed flex-1">
              Folosim cookie-uri Google Analytics doar ca să vedem ce pagini sunt utile. Le activăm numai dacă ești de acord.{" "}
              <Link href="/confidentialitate" className="underline text-blue-300 hover:text-blue-200">
                Detalii
              </Link>
            </p>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => decide("denied")}
                className="px-4 py-2 rounded-lg border border-white/20 text-sm text-slate-200 hover:bg-white/10 transition-colors"
              >
                Refuz
              </button>
              <button
                onClick={() => decide("granted")}
                className="px-4 py-2 rounded-lg bg-blue-600 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function CookieSettingsLink({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={className}
    >
      Setări cookie-uri
    </button>
  );
}
