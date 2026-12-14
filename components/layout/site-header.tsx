"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { TransitionLink } from "@/components/motion/page-transition"
import { useLanguage } from "@/contexts/language-context"

export function SiteHeader() {
  const pathname = usePathname()
  const { language, setLanguage, t } = useLanguage()

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [pathname])

  const navigation = [
    { href: "#about", label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ]

  return (
    <header
      className={`fixed top-0 left-0 z-40 flex w-full justify-between px-4 sm:px-6 md:px-[2.4rem] transition-[padding,background-color] duration-300 motion-reduce:transition-none ${
        scrolled
          ? "items-center border-b border-border bg-background/95 py-3 text-foreground backdrop-blur-sm"
          : "pointer-events-none items-start pt-4 sm:pt-6 md:pt-8 text-white mix-blend-difference"
      }`}
    >
      <TransitionLink
        href={pathname === "/" ? "#top" : "/"}
        aria-label="Le Van Thanh An — home"
        className="font-heading pointer-events-auto inline-flex flex-col text-lg sm:text-xl md:text-[2.2rem] leading-[0.84] font-bold tracking-[0.035em] uppercase"
        data-intro-logo
      >
        <span>Le Van</span>
        <span className="mt-[0.35rem] ml-1.5 sm:mt-[0.5rem] sm:ml-[0.8rem] md:mt-[0.6rem] md:ml-[1.05rem]">
          Thanh An
        </span>
      </TransitionLink>

      <div className={`pointer-events-auto flex items-center gap-2 sm:gap-4 md:gap-[2rem] ${scrolled ? "" : "pt-1 sm:pt-2 md:pt-[2.4rem]"}`}>
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-2 sm:gap-3 md:gap-[1.3rem] text-xs sm:text-sm md:text-[0.95rem] font-[320]"
        >
          {navigation.map((item) => (
            <TransitionLink
              key={item.href}
              href={pathname === "/" ? item.href : `/${item.href}`}
              className="relative leading-none after:absolute after:inset-x-0 after:-bottom-[0.35rem] after:h-px after:origin-right after:scale-x-0 after:bg-current after:content-[''] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100"
              data-intro-nav
            >
              {item.label}
            </TransitionLink>
          ))}
        </nav>

        <div className="flex items-center text-[11px] sm:text-xs tracking-wider font-mono">
          <button
            type="button"
            onClick={() => setLanguage("en")}
            className={`px-1.5 py-1 transition-opacity ${language === "en" ? "font-bold opacity-100 underline underline-offset-4" : "opacity-45 hover:opacity-80"}`}
            aria-label="Switch to English"
          >
            EN
          </button>
          <span className="opacity-30">/</span>
          <button
            type="button"
            onClick={() => setLanguage("vi")}
            className={`px-1.5 py-1 transition-opacity ${language === "vi" ? "font-bold opacity-100 underline underline-offset-4" : "opacity-45 hover:opacity-80"}`}
            aria-label="Chuyển sang Tiếng Việt"
          >
            VI
          </button>
        </div>
      </div>
    </header>
  )
}
