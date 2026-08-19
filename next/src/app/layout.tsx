import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Archivo, IBM_Plex_Mono } from "next/font/google";

import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { PROFILE } from "@/lib/content";
import "./globals.css";

/* One family for display and body, at a single weight. The width axis carries
   the personality that a weight axis normally would. */
/* No `weight` here on purpose: next/font rejects `axes` alongside an explicit
   weight list, and the width axis is the whole point of this choice. */
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kaikenk.github.io"),
  title: {
    default: "Dhruv Menon — Low-latency trading infrastructure",
    template: "%s · Dhruv Menon",
  },
  description:
    "Dhruv Menon builds back-end systems for low-latency trading — exchange connectivity, order entry and market data — and researches sentiment-aware arbitrage.",
  keywords: [
    "low-latency trading",
    "back-end engineer",
    "market data",
    "order entry",
    "exchange connectivity",
    "C++",
    "Rust",
    "FastAPI",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: "Dhruv Menon — Low-latency trading infrastructure",
    description:
      "Exchange connectivity, order entry and market data. Plus research on sentiment-aware forex arbitrage.",
    url: "https://kaikenk.github.io",
    siteName: PROFILE.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhruv Menon — Low-latency trading infrastructure",
    description:
      "Exchange connectivity, order entry and market data. Plus research on sentiment-aware forex arbitrage.",
  },
};

export const viewport: Viewport = {
  themeColor: "#141416",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${archivo.variable} ${plexMono.variable}`}
    >
      <head>
        {/* Reveals start hidden and are brought in by script. With no script,
            show everything. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body className="crt">
        <a
          href="#main"
          className="mono sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-blaze focus:bg-ink focus:px-4 focus:py-3 focus:text-blaze"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main">{children}</main>
        <SiteFooter />
        <Script id="uxsniff" strategy="afterInteractive">
          {`(function(u,x,s,n,i,f){
  u.ux=u.ux||function(){(u.ux.q=u.ux.q||[]).push(arguments)};
  i=x.getElementsByTagName('head')[0]; f=x.createElement('script');f.async=1; f.src=s+n;
  i.appendChild(f);
})(window,document,'https://api.uxsniff.com/cdn/js/uxsnf_track','.js');`}
        </Script>
      </body>
    </html>
  );
}
