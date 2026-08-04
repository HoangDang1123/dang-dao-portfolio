'use client'

import Hero from "@/ui/Hero"
import About from "@/ui/About"
import Contact from "@/ui/Contact"
import Experience from "@/ui/Experience"
import Projects from "@/ui/Projects"
import Skills from "@/ui/Skills"
import { Reveal } from "@/components/common/Reveal"

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[120rem] flex-col items-center px-gutter py-12 xs:px-gutter-xs xs:py-14 sm:px-gutter-sm sm:py-16 md:px-gutter-md lg:px-gutter-lg lg:py-page xl:px-gutter-xl">
      <Hero />
      <Reveal delay={200}><About /></Reveal>
      <Reveal delay={800}><Experience /></Reveal>
      <Reveal delay={600} className="w-full"><Projects /></Reveal>
      <Reveal delay={400} className="w-full"><Skills /></Reveal>
      <Reveal delay={1000}><Contact /></Reveal>
    </div>
  )
}
