import Image from "next/image"

export function HeroPortrait() {
  return (
    <div
      data-parallax
      className="absolute top-1/2 left-1/2 z-20 aspect-[2/3] w-[min(72vw,38svh,26rem)] -translate-x-1/2 -translate-y-1/2"
    >
      <div data-intro-portrait className="relative size-full overflow-hidden bg-primary/10 shadow-2xl">
        <Image
          src="/images/portrait.jpg"
          alt="Lê Văn Thành An tại Hội nghị AOTULE 2026, Bangkok"
          fill
          preload
          sizes="(max-width: 768px) 72vw, 416px"
          className="object-cover"
        />
      </div>
    </div>
  )
}
