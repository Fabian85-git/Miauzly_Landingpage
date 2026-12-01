"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (typeof translations)[Language]
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children, initialLanguage }: { children: React.ReactNode; initialLanguage: Language }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage)
  const pathname = usePathname()
  const router = useRouter()

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    const routeWithoutLocale = pathname.replace(/^\/(de|en)(?=\/|$)/, "")
    router.push(`/${lang}${routeWithoutLocale}`)
  }

  const t = translations[language]

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
