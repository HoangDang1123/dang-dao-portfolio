'use client'

import { HeroBlob } from '@/components/three/HeroBlob'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { TypewriterText } from '@/components/common/TypewriterText'
import { RotatingSubtitle } from '@/components/common/RotatingSubtitle'
import { Reveal } from '@/components/common/Reveal'
import { ScrollIndicator } from '@/components/common/ScrollIndicator'
import { useLanguage } from '@/hooks/useLanguage'
import { DownloadIcon } from 'lucide-react'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <Section className="relative">
      <div className="flex flex-col items-start gap-8 lg:flex-row lg:gap-16 px-page">
        <div className="flex-1 max-w-4xl mt-20 space-y-4 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm font-medium text-[var(--muted)] backdrop-blur">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 animate-flicker rounded-full bg-accent" />
            </span>
            Full-time / Part-time / Freelance
          </span>

          <p>
            <TypewriterText
              text={t('section.hero.greeting')}
              withQuotes
              showCursor
              className="font-mono text-lg text-[var(--neon)]"
            />
          </p>
          <h1 className="font-display font-bold tracking-tight text-[var(--fg)] sm:text-4xl md:text-7xl text-gradient-to-r from-cyan-400 via-violet-500 to-pink-500">
            <TypewriterText
              text={t('section.hero.name')}
              startDelay={800}
            />
          </h1>
          <h2 className="min-h-[2rem] sm:text-base md:text-2xl font-bold">
            <RotatingSubtitle startDelay={1200} />
          </h2>
          <p className="max-w-prose font-sans text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            <TypewriterText
              text={t('section.hero.body')}
              startDelay={3600}
              speed={20}
            />
          </p>

          <Reveal delay={7000}>
            <Button
              variant="primary"
              size="lg"
              onClick={() => window.open('/cv.pdf', '_blank')}
              className='mt-card text-lg'
            >
              {t('section.hero.cv')}
              <DownloadIcon />
            </Button>
          </Reveal>

          <Reveal delay={7500}>
            <ScrollIndicator href="about" />
          </Reveal>
        </div>

        <Reveal className="shrink-0">
          <HeroBlob />
        </Reveal>
      </div>
    </Section>
  )
}
