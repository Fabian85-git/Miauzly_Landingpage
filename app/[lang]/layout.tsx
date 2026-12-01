import type React from "react"
import type { Metadata } from "next"
import { headers } from "next/headers"
import { notFound } from "next/navigation"
import { Geist, Geist_Mono, Modak } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LanguageProvider } from "@/contexts/language-context"
import Script from "next/script"
import "../globals.css"
import type { Language } from "@/lib/translations"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })
const modak = Modak({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
})

const siteUrl = "https://miauzly.ch"
const localizedPages: Record<string, { de: [string, string]; en: [string, string] }> = {
  "/": {
    de: ["Katzensitting Schweiz | Miauzly", "Finde liebevolle Katzensitter in deiner Nähe – für Ferien, Wochenendausflüge oder den Alltag. Miauzly verbindet Katzenfans in der Schweiz."],
    en: ["Cat Sitting in Switzerland | Miauzly", "Find caring cat sitters in your area—for vacations, weekend getaways, or everyday life. Connect with cat lovers across Switzerland."],
  },
  "/faq": {
    de: ["FAQ – Häufige Fragen | Miauzly", "Antworten auf häufige Fragen zu Katzensitting, Buchungen und Miauzly für Katzenhalter:innen und Katzensitter:innen."],
    en: ["FAQ – Frequently Asked Questions | Miauzly", "Answers to common questions about cat sitting, bookings and using Miauzly for cat owners and sitters."],
  },
  "/ueber-uns": {
    de: ["Über Miauzly | Katzensitting Schweiz", "Lerne das Team und die Idee hinter Miauzly kennen – der Schweizer Plattform von Katzenfans für Katzenfans."],
    en: ["About Miauzly | Cat Sitting Switzerland", "Meet the team and the story behind Miauzly, the Swiss platform created by cat lovers for cat lovers."],
  },
  "/verhaltenskodex": {
    de: ["Verhaltenskodex | Miauzly", "Unsere Grundsätze für eine sichere, respektvolle und vertrauensvolle Miauzly-Community – für Katzenhalter:innen und Sitter:innen."],
    en: ["Code of Conduct | Miauzly", "Our principles for a safe, respectful and trusted Miauzly community—for cat owners and sitters."],
  },
  "/agb": {
    de: ["Allgemeine Geschäftsbedingungen | Miauzly", "Die Allgemeinen Geschäftsbedingungen für die Nutzung der Miauzly-Plattform."],
    en: ["Terms and Conditions | Miauzly", "Terms and conditions for using the Miauzly platform."],
  },
  "/datenschutz": {
    de: ["Datenschutzerklärung | Miauzly", "Informationen zum Datenschutz und zur Verarbeitung personenbezogener Daten bei Miauzly."],
    en: ["Privacy Policy | Miauzly", "Information about privacy and the processing of personal data by Miauzly."],
  },
  "/impressum": {
    de: ["Impressum | Miauzly", "Kontakt- und Anbieterinformationen zu Miauzly und Studio 2311 GmbH."],
    en: ["Imprint | Miauzly", "Contact and provider information for Miauzly and Studio 2311 GmbH."],
  },
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: rawLang } = await params
  const lang: Language = rawLang === "en" ? "en" : "de"
  const requestHeaders = await headers()
  const requestPath = requestHeaders.get("x-miauzly-pathname") || `/${lang}`
  const pathWithoutLocale = requestPath.replace(/^\/(de|en)(?=\/|$)/, "") || "/"
  const route = localizedPages[pathWithoutLocale] || localizedPages["/"]
  const [title, description] = route[lang]
  const canonicalPath = `/${lang}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`
  const germanPath = `/de${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`
  const englishPath = `/en${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        de: germanPath,
        en: englishPath,
        "x-default": germanPath,
      },
    },
    openGraph: { title, description, url: canonicalPath, siteName: "Miauzly", locale: lang === "de" ? "de_CH" : "en_CH", type: "website" },
    robots: { index: true, follow: true },
  }
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ lang: string }>
}>) {
  const { lang: rawLang } = await params
  if (rawLang !== "de" && rawLang !== "en") notFound()
  const lang = rawLang as Language

  return (
    <html lang={lang}>
      <head>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-278ZJT0JD9" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-278ZJT0JD9');
          `}
        </Script>
      </head>
      <body className={`${geist.variable} ${geistMono.variable} ${modak.variable} font-sans antialiased`}>
        <LanguageProvider initialLanguage={lang}>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
