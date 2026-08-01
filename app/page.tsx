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
        <div className="flex min-h-screen flex-col items-center px-page py-page">
            <Hero />
            <Reveal delay={200}><About /></Reveal>
            <Reveal delay={800}><Experience /></Reveal>
            <Reveal delay={600} className="w-full"><Projects /></Reveal>
            <Reveal delay={400}><Skills /></Reveal>
            <Reveal delay={1000}><Contact /></Reveal>
        </div>
    )
}
