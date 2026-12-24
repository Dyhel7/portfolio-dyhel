import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import AiChat from "./components/AiChat";
import { BOOT_SCRIPT } from "./components/boot-script";
import Intro from "./components/Intro";
import PortfolioHeader from "./components/PortfolioHeader";
import { profile } from "./data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

/* Judul dan preview tiap halaman diatur di halamannya lewat pageMetadata. */
export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} (${profile.nickname})`,
  authors: [{ name: profile.name, url: profile.siteUrl }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${spaceMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body className="antialiased">
        <Intro />
        <PortfolioHeader />
        {children}
        <AiChat />
        <div className="crt" aria-hidden="true" />
      </body>
    </html>
  );
}
