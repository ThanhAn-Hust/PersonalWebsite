"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react"
import gsap from "gsap"
import { scrollToTarget } from "@/lib/page-scroll"

const TransitionContext = createContext<((href: string) => void) | null>(null)
const PageReadyContext = createContext(true)

export function usePageReady() {
  return useContext(PageReadyContext)
}

// Black stripes cover the old page, the route swaps underneath, then they slide away.
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [readyPath, setReadyPath] = useState(pathname)
  const overlay = useRef<HTMLDivElement>(null)
  const previousPath = useRef(pathname)
  const busy = useRef(false)
  const hash = useRef("")
  const watchdog = useRef<number>(undefined)

  const panels = () => overlay.current!.querySelectorAll<HTMLElement>("[data-transition-panel]")
  const hide = () => {
    window.clearTimeout(watchdog.current)
    busy.current = false
    gsap.set(overlay.current, { visibility: "hidden" })
  }

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    scrollToTarget(hash.current || window.location.hash)
    hash.current = ""

    if (reduced) {
      hide()
      const frame = requestAnimationFrame(() => setReadyPath(pathname))
      return () => cancelAnimationFrame(frame)
    }

    // Back/Forward skip navigate(), so cover the page before it paints.
    gsap.killTweensOf(panels())
    gsap.set(overlay.current, { visibility: "visible" })
    gsap.set(panels(), { yPercent: 0 })
    const tween = gsap.to(panels(), {
      yPercent: 100,
      duration: 0.7,
      stagger: 0.035,
      delay: 0.08,
      ease: "power4.inOut",
      onStart: () => setReadyPath(pathname),
      onComplete: hide,
    })
    return () => {
      tween.kill()
    }
  }, [pathname])

  useEffect(() => () => window.clearTimeout(watchdog.current), [])

  const navigate = (href: string) => {
    if (busy.current) return
    const [path, fragment] = href.split("#")
    hash.current = fragment ? `#${fragment}` : ""
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(path, { scroll: false })
      return
    }
    busy.current = true
    watchdog.current = window.setTimeout(hide, 8000)
    gsap.set(overlay.current, { visibility: "visible" })
    gsap.fromTo(
      panels(),
      { yPercent: -100 },
      {
        yPercent: 0,
        duration: 0.5,
        stagger: 0.035,
        ease: "power4.inOut",
        onComplete: () => router.push(path, { scroll: false }),
      },
    )
  }

  return (
    <TransitionContext.Provider value={navigate}>
      <PageReadyContext.Provider value={readyPath === pathname}>{children}</PageReadyContext.Provider>
      <div
        ref={overlay}
        aria-hidden="true"
        className="invisible fixed inset-0 z-200 grid grid-cols-6 overflow-hidden md:grid-cols-12"
      >
        {Array.from({ length: 12 }, (_, index) => (
          <div
            key={index}
            data-transition-panel
            className={`h-full bg-black will-change-transform ${index > 5 ? "max-md:hidden" : ""}`}
          />
        ))}
      </div>
    </TransitionContext.Provider>
  )
}

export function TransitionLink({
  href,
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & { href: string }) {
  const navigate = useContext(TransitionContext)
  const pathname = usePathname()
  return (
    <Link
      {...props}
      href={href}
      onNavigate={(event) => {
        const path = href.split("#")[0]
        if (!navigate || path === "" || path === pathname) return
        event.preventDefault()
        navigate(href)
      }}
    >
      {children}
    </Link>
  )
}
