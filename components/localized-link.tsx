"use client"

import Link, { type LinkProps } from "next/link"
import type { ReactNode, AnchorHTMLAttributes } from "react"
import { useLanguage } from "@/contexts/language-context"

type LocalizedLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
  href: string
  children: ReactNode
} & Pick<LinkProps, "replace" | "scroll" | "prefetch">

export function LocalizedLink({ href, children, ...props }: LocalizedLinkProps) {
  const { language } = useLanguage()
  const localizedHref = href.startsWith("/") ? `/${language}${href === "/" ? "" : href}` : href

  return (
    <Link href={localizedHref} {...props}>
      {children}
    </Link>
  )
}
