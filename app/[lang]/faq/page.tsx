"use client"

import { LocalizedLink } from "@/components/localized-link"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"
import { LanguageToggle } from "@/components/language-toggle"
import { LogoWhite } from "@/components/logo-white"
import { useLanguage } from "@/contexts/language-context"

export default function FAQPage() {
  const { language } = useLanguage()

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 border-b border-gray-800 bg-gray-900/95 backdrop-blur-md">
        <div className="relative mx-auto min-h-[90px] max-w-7xl px-4 py-4 md:min-h-[150px]">
          <LocalizedLink href="/" className="absolute left-6 top-6 h-[60px] w-[60px] md:left-9 md:top-9 md:h-[100px] md:w-[100px]" aria-label="miauzly home">
            <LogoWhite />
          </LocalizedLink>
          <div className="absolute right-6 top-6 md:right-9 md:top-9">
            <LanguageToggle />
          </div>
        </div>
      </header>
      <main>
        <div className="mx-auto max-w-6xl px-6 pt-8 md:px-10">
          <LocalizedLink href="/" className="text-sm text-[#5f5f5f] transition-colors hover:text-[#2D2D2D]">
            ← {language === "en" ? "Back to miauzly" : "Zurück zu miauzly"}
          </LocalizedLink>
        </div>
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
