"use client"

import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { Reveal } from "@/components/motion/reveal"
import { useLanguage } from "@/contexts/language-context"

const articles = [
  {
    href: "https://soict.hust.edu.vn/dau-an-sinh-vien-truong-cntttt-tai-hoi-nghi-aotule-2026.html",
    source: "SoICT – HUST",
    year: "2026",
    image: "/images/aotule-2026.jpg",
    title: "Dấu ấn sinh viên Trường CNTT&TT tại Hội nghị AOTULE 2026",
    summary: {
      en: "I attended the AOTULE 2026 student conference at Chulalongkorn University, Bangkok, with the HUST delegation. Article by the HUST School of ICT, in Vietnamese.",
      vi: "Tôi tham dự Hội nghị Sinh viên AOTULE 2026 tại Đại học Chulalongkorn, Bangkok, cùng đoàn Đại học Bách khoa Hà Nội. Bài đăng của Trường CNTT&TT.",
    },
  },
]

export function Press() {
  const { language } = useLanguage()

  return (
    <section aria-labelledby="press-title" className="px-4 sm:px-6 md:px-10 pb-28 md:pb-48">
      <Reveal>
        <h2 id="press-title" className="border-b border-border pb-4 sm:pb-5 text-xs sm:text-sm uppercase">
          ({language === "vi" ? "Báo chí" : "In the news"})
        </h2>
      </Reveal>
      {articles.map((article) => (
        <Reveal key={article.href}>
          <a href={article.href} target="_blank" rel="noopener noreferrer" className="group grid gap-4 border-b border-border py-8 md:grid-cols-[1fr_2fr_auto] md:gap-10 md:py-12 focus-visible:outline-2 focus-visible:outline-offset-4">
            <p className="text-xs tracking-[0.12em] uppercase text-foreground/55">{article.source} · {article.year}</p>
            <div>
              <Image src={article.image} alt={article.title} width={1400} height={788} className="mb-6 h-auto w-full max-w-2xl" />
              <h3 lang="vi" className="text-[clamp(1.25rem,2.4vw,2.5rem)] leading-[1.3] font-medium tracking-[-0.035em] transition-colors group-hover:text-primary/65">{article.title}</h3>
              <p className="mt-4 max-w-2xl text-sm md:text-base leading-relaxed font-light text-foreground/70">{article.summary[language]}</p>
            </div>
            <ArrowUpRight aria-hidden="true" className="size-6 md:size-10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none" />
          </a>
        </Reveal>
      ))}
    </section>
  )
}
