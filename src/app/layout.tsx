import "./globals.css";
import "@fontsource-variable/oswald/wght.css";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import { bio } from "@/content/bio";

const sans = IBM_Plex_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-body",
});

const serif = Source_Serif_4({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-serif",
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
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      className={`${sans.variable} ${serif.variable} h-full overflow-x-clip`}
    >
      <body className="min-h-full bg-[#0a1f47] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
