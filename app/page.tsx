import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Projects } from "@/components/sections/project"
import { Services } from "@/components/sections/services"
import { Press } from "@/components/sections/press"
import { Footer } from "@/components/sections/footer"

export default function Page() {
  return (
    <>
      <main id="top" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Projects />
        <Press />
        <Services />
      </main>
      <Footer />
    </>
  )
}
