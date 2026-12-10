import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { LoadingScreen } from "@/components/interface/LoadingScreen";
import { Navbar } from "@/components/interface/Navbar";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Project Odyssey — Sarthak Verma | Software Engineer & AI Builder",
    template: "%s | Project Odyssey",
  },
  description:
    "Project Odyssey — Interactive portfolio of Sarthak Verma, 3rd-year B.Tech CSE student at SRMIST building AI analytics models, full-stack platforms, and data automation pipelines.",
  openGraph: {
    title: "Project Odyssey — Sarthak Verma | Software Engineer & AI Builder",
    description:
      "Interactive developer universe showcasing Shineora, Elize AI, Morphed Studios, and engineering experience.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050811",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-void text-ink-primary odyssey-grid-bg antialiased">
        <LoadingScreen />
        <Navbar />
        <main id="main-content" className="min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </body>
    </html>
  );
}
