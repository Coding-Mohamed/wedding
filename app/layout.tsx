import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Mohamed Hassan & Rahma Ali — Nikah-inbjudan",
  description: "Du är välkommen till nikahn av Mohamed Hassan & Rahma Ali — Lördag 25 april 2026, kl 13:00, Helsingforsgatan 2, Akalla",
  keywords: ["nikah", "inbjudan", "Mohamed Hassan", "Rahma Ali", "bröllop"],
  authors: [{ name: "Mohamed & Rahma" }],
  openGraph: {
    title: "Mohamed Hassan & Rahma Ali — Nikah-inbjudan",
    description: "Lördag 25 april · 2026 · Kl 13:00 · Helsingforsgatan 2, Akalla",
    type: "website",
    locale: "sv_SE",
  },
  twitter: {
    card: "summary",
    title: "Mohamed Hassan & Rahma Ali — Nikah",
    description: "Lördag 25 april · 2026 · Kl 13:00 · Helsingforsgatan 2, Akalla",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#e8ddd0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <head>
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="M & R Nikah" />
      </head>
      <body style={{ margin: 0, padding: 0, background: "#e8ddd0", overflow: "hidden" }}>{children}</body>
    </html>
  );
}
