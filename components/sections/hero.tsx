"use client"

import { useEffect, useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { usePageReady } from "@/components/motion/page-transition"
import { HeroLoader } from "@/components/sections/hero/hero-loader"
import { HeroMarquee } from "@/components/sections/hero/hero-marquee"
import { HeroMeta } from "@/components/sections/hero/hero-meta"
import { HeroPortrait } from "@/components/sections/hero/hero-portrait"
import { lockPageScroll } from "@/lib/page-scroll"

gsap.registerPlugin(ScrollTrigger)

let introHasPlayed = false
const introSessionKey = "portfolio-intro-played"

export function Hero() {
  const pageReady = usePageReady()
  const rootRef = useRef<HTMLElement>(null)
  const loaderRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    if (!pageReady) return
    const loader = loaderRef.current!
    try {
      introHasPlayed ||= sessionStorage.getItem(introSessionKey) === "true"
    } catch {
      // In-memory tracking still works when browser storage is unavailable.
    }
    if (introHasPlayed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      loader.style.display = "none"
      return
    }

    lockPageScroll(true)
    const context = gsap.context(() => {
      const progress = { value: 0 }
      gsap.set(loader, { visibility: "visible" })
      gsap.set("[data-intro-logo], [data-intro-nav], [data-intro-meta], [data-intro-row]", { opacity: 0 })
      gsap.set("[data-intro-portrait]", { clipPath: "inset(100% 0 0 0)" })

      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .to(progress, {
          value: 100,
          duration: 1.05,
          ease: "power2.inOut",
          onUpdate: () => {
            counterRef.current!.textContent = `${Math.round(progress.value)}%`
          },
        })
        .to(loader, {
          yPercent: -100,
          duration: 0.78,
          ease: "power4.inOut",
          onStart: () => lockPageScroll(false),
          onComplete: () => {
            introHasPlayed = true
            try {
              sessionStorage.setItem(introSessionKey, "true")
            } catch {}
            loader.style.display = "none"
          },
        })
        .fromTo("[data-intro-row]", { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, "-=0.2")
        .to("[data-intro-portrait]", { clipPath: "inset(0% 0 0 0)", duration: 0.95 }, "-=0.62")
        .to("[data-intro-logo]", { opacity: 1, duration: 0.5 }, "-=0.55")
        .to("[data-intro-nav]", { opacity: 1, duration: 0.45, stagger: 0.08 }, "-=0.42")
        .to("[data-intro-meta]", { opacity: 1, duration: 0.5, stagger: 0.08 }, "-=0.35")
    }, document.body)

    return () => {
      lockPageScroll(false)
      context.revert()
    }
  }, [pageReady])

  // The portrait drifts slightly slower than the page.
  useEffect(() => {
    if (!pageReady) return
    const media = gsap.matchMedia()
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to("[data-parallax]", {
        yPercent: 22,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true },
      })
    }, rootRef)
    return () => media.revert()
  }, [pageReady])

  return (
    <section ref={rootRef} aria-labelledby="hero-title" className="relative h-svh overflow-hidden bg-background">
      <HeroLoader loaderRef={loaderRef} counterRef={counterRef} />
      <h1 id="hero-title" className="sr-only">
        Lê Văn Thành An (Le Van Thanh An) — Software Developer, Hà Nội
      </h1>
      <HeroMarquee />
      <HeroPortrait />
      <HeroMeta />
    </section>
  )
}
