"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";

const KEY = "mac_cookie_consent"; // "accepted" | "rejected"

export function CookieConsent({
  gaId,
  gtmId,
  pixelId,
}: {
  gaId: string;
  gtmId: string;
  pixelId: string;
}) {
  const [consent, setConsent] = useState<string | null>("pending");
  const hasTracking = Boolean(gaId || gtmId || pixelId);

  useEffect(() => {
    setConsent(localStorage.getItem(KEY));
  }, []);

  function choose(value: "accepted" | "rejected") {
    localStorage.setItem(KEY, value);
    setConsent(value);
  }

  if (!hasTracking) return null;

  return (
    <>
      {consent === "accepted" && (
        <>
          {gtmId && (
            <Script id="gtm-init" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
            </Script>
          )}
          {gaId && (
            <>
              <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
              <Script id="ga-init" strategy="afterInteractive">
                {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
              </Script>
            </>
          )}
          {pixelId && (
            <Script id="meta-pixel-init" strategy="afterInteractive">
              {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
            </Script>
          )}
        </>
      )}

      {consent === null && (
        <div
          role="dialog"
          aria-label="Aviso de cookies"
          className="fixed inset-x-3 bottom-[84px] z-50 mx-auto max-w-xl rounded-2xl border border-ice-200 bg-white p-5 shadow-lift lg:bottom-6"
        >
          <p className="text-sm leading-relaxed text-slate-600">
            Usamos cookies de medição para entender como o site é usado e melhorar o atendimento.
            Você pode aceitar ou recusar. Saiba mais na{" "}
            <Link href="/politica-de-privacidade" className="font-semibold text-mac-sky-600 underline">
              política de privacidade
            </Link>
            .
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="h-10 rounded-xl bg-mac-sky-500 px-4 text-sm font-semibold text-white hover:bg-mac-sky-600"
            >
              Aceitar
            </button>
            <button
              type="button"
              onClick={() => choose("rejected")}
              className="h-10 rounded-xl border border-ice-200 px-4 text-sm font-semibold text-mac-navy-700 hover:bg-ice-100"
            >
              Recusar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
