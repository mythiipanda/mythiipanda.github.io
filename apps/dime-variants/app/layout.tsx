import type { Metadata, Viewport } from "next";
import { EB_Garamond, IBM_Plex_Sans, Instrument_Sans, Instrument_Serif, Inter, JetBrains_Mono, Martian_Mono, Newsreader, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif-face", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", axes: ["wdth"], display: "swap" });
const mono = Martian_Mono({ subsets: ["latin"], variable: "--font-code", axes: ["wdth"], display: "swap" });
const jbmono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const garamond = EB_Garamond({ subsets: ["latin"], variable: "--font-garamond", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-news", display: "swap" });

const url = "https://mythiipanda.github.io/dime-site/";
const title = "Dime: the open-source NBA analyst";
const description =
  "Ask the basketball question. Dime shows the work. Dime writes the SQL and runs it against a local warehouse with the in-progress 2026-27 season. Every figure comes with its source rows.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://mythiipanda.github.io"),
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Dime", type: "website" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { colorScheme: "light", width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${plex.variable} ${serif.variable} ${sans.variable} ${mono.variable} ${jbmono.variable} ${inter.variable} ${grotesk.variable} ${garamond.variable} ${newsreader.variable}`}>
      <body>{children}</body>
    </html>
  );
}
