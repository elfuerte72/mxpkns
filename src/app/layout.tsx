import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Lora } from "next/font/google";
import { bio } from "@/content/bio";

const serif = Lora({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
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
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${serif.variable} h-full`}>
      <body className="min-h-full bg-white text-black antialiased">
        {children}
      </body>
    </html>
  );
}
