"use client"

import { useLanguage } from "@/contexts/language-context"

const animations = [
  "animate-[marquee-left_60s_linear_infinite]",
  "animate-[marquee-right_70s_linear_infinite]",
  "animate-[marquee-left_55s_linear_infinite]",
]

function MarqueeGroup({ word }: { word: string }) {
  return (
    <span className="flex flex-none">
      {Array.from({ length: 6 }, (_, index) => (
        <span
          key={index}
          className="font-heading inline-block flex-none pr-[0.25em] text-[length:var(--marquee-size)] leading-[0.9] font-bold whitespace-nowrap uppercase"
        >
          {word}
        </span>
      ))}
    </span>
  )
}

export function HeroMarquee() {
  const { t } = useLanguage()

  return (
    <div aria-hidden="true" data-hero-marquee className="pointer-events-none absolute inset-x-0 top-[15svh] bottom-[7svh] grid grid-rows-3 [--marquee-size:clamp(4rem,min(20vw,20svh),16rem)]">
      {t.hero.words.map((word, index) => (
        <div
          key={index}
          data-intro-row
          className={`relative flex min-w-0 items-center overflow-hidden ${index === 0 ? "z-30 text-black" : index === 1 ? "z-10 text-primary" : "z-10 text-black"}`}
        >
          <div className={`flex w-max flex-none will-change-transform motion-reduce:animate-none ${animations[index]}`}>
            <MarqueeGroup word={word} />
            <MarqueeGroup word={word} />
          </div>
        </div>
      ))}
    </div>
  )
}
