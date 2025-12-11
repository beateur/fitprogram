import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Analytics } from "@/components/analytics";
import { GDPRBanner } from "@/components/gdpr-banner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "FitProgram – Programme sportif IA sur-mesure",
    template: "%s | FitProgram",
  },
  description:
    "Génère ton programme sportif personnalisé en quelques secondes, avec vidéos et progression automatique. L'IA qui crée ton programme sur mesure.",
  keywords: [
    "fitness",
    "IA",
    "programme sportif",
    "musculation maison",
    "entraînement personnalisé",
    "coach digital",
    "perte de poids",
    "remise en forme",
  ],
  authors: [{ name: "FitProgram" }],
  creator: "FitProgram",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://fitprogram.ai"),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    title: "FitProgram – Coaching IA",
    description: "Ton programme sportif sur-mesure instantané.",
    siteName: "FitProgram",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FitProgram - Programme sportif IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FitProgram – Programme sportif IA",
    description: "Ton programme sportif sur-mesure instantané.",
    images: ["/og-image.jpg"],
    creator: "@fitprogram",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          {children}
          <GDPRBanner />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
