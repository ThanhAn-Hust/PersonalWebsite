"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/contexts/language-context"

const metaClassName = "flex items-center gap-2 text-xs tracking-[-0.015em] uppercase md:text-sm"

function HanoiClock() {
  const [time, setTime] = useState("--:--:--")
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
    const update = () => setTime(format.format(new Date()))
    update()
    const interval = window.setInterval(update, 1000)
    return () => window.clearInterval(interval)
  }, [])
  return <time>{time}</time>
}

export function HeroMeta() {
  const { t } = useLanguage()

  return (
    <div className="absolute inset-x-4 bottom-4 z-50 flex flex-wrap justify-between gap-2 sm:inset-x-6 md:inset-x-10">
      <div className={metaClassName} data-intro-meta>
        <span>{t.hero.based}</span>
        <span aria-hidden="true">•</span>
        <HanoiClock />
      </div>
      <div className={metaClassName} data-intro-meta>
        <span className="relative flex size-2" aria-hidden="true">
          <span className="absolute inset-0 animate-[status-pulse_2s_linear_infinite] rounded-full bg-[#34b85a]/70 motion-reduce:animate-none" />
          <span className="relative size-full rounded-full bg-[#34b85a]" />
        </span>
        <span>{t.hero.status}</span>
      </div>
    </div>
  )
}
