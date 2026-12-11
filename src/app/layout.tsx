import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
} from "next/font/google";
import "./globals.css";
import { ScrollProgressIndicator } from "@/components/BlueprintMotion";
import { MotionProvider } from "@/components/MotionPrimitives";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080D18",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: "Alif Salsabil Salam — Creative Web Developer Portfolio",
  description:
    "Editorial portfolio of Alif Salsabil Salam, Informatics Engineering student at Sriwijaya University building functional web applications and practical digital solutions.",
  keywords: [
    "Alif Salsabil Salam",
    "Web Developer",
    "Informatics Engineering",
    "Sriwijaya University",
    "TELLINTERN",
    "SIGAP UMKM",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#080D18] text-[#F4F7FC] font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-md focus:bg-[#2463EB] focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <ScrollProgressIndicator />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
