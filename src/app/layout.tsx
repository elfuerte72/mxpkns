import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { bio } from "@/content/bio";

const body = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-body",
});

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: `${bio.name} · ${bio.title}`,
  description: bio.summary,
  metadataBase: new URL("https://mxpkns.vercel.app"),
  openGraph: {
    title: `${bio.name} · ${bio.title}`,
    description: bio.summary,
    locale: "ru_RU",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#04132a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      className={`${body.variable} ${display.variable} h-full`}
    >
      <body className="min-h-full bg-[#04132a] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
