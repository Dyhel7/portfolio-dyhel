import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import AiChat from "./components/AiChat";
import { BOOT_SCRIPT } from "./components/boot-script";
import Intro from "./components/Intro";
import PortfolioHeader from "./components/PortfolioHeader";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://dyhel.my.id"),
  title: "Dyhel — Network Engineer Portfolio",
  description:
    "Portofolio Dyhel, NOC Support dan Network Engineer yang mempelajari MikroTik, GPON, FTTH, monitoring jaringan, dan OLT ZTE C320.",
  authors: [{ name: "Dyhel" }],
  openGraph: {
    title: "Dyhel — Network Engineer Portfolio",
    description:
      "Portofolio Network Engineer, MikroTik, GPON, FTTH, dan NOC Support.",
    type: "website",
    locale: "id_ID",
    siteName: "Dyhel Portfolio",
  },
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
      </body>
    </html>
  );
}
