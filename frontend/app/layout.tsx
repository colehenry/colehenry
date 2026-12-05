import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

import { HeroConstellation } from "@/components/portfolio/hero-constellation";
import { CommandPalette } from "@/components/shell/command-palette";
import { Footer } from "@/components/shell/footer";
import { Header } from "@/components/shell/header";
import { Providers } from "@/components/providers";

import "./globals.css";
import "@/components/portfolio/portfolio.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://colehenry.dev"),
  title: {
    default: "Cole Henry | Forward Deployed Engineer",
    template: "%s · colehenry.dev",
  },
  description:
    "Forward Deployed Engineer at HappyRobot. Previously built AI and data products at Interscope Records (UMG). Building F1 analytics and AI at Lapwise.",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Cole Henry",
    title: "Cole Henry | Forward Deployed Engineer",
    description:
      "Forward Deployed Engineer at HappyRobot. AI and data products, from Interscope Records to F1 analytics at Lapwise.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Cole Henry | Forward Deployed Engineer",
    description:
      "Forward Deployed Engineer at HappyRobot. AI and data products, from Interscope Records to F1 analytics at Lapwise.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} bg-background font-sans noise flex min-h-svh flex-col antialiased`}
      >
        <Providers>
          <div className="relative isolate flex min-h-svh flex-col">
            <Header />
            <HeroConstellation />
            <main className="relative z-10 min-h-0 flex-1">{children}</main>
            <Footer />
            <CommandPalette />
          </div>
        </Providers>
      </body>
    </html>
  );
}
