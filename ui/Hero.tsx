'use client'

import { HeroBlob } from '@/components/three/HeroBlob'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { TypewriterText } from '@/components/common/TypewriterText'
import { RotatingSubtitle } from '@/components/common/RotatingSubtitle'
import { Reveal } from '@/components/common/Reveal'
import { ScrollIndicator } from '@/components/common/ScrollIndicator'
import { Tooltip } from '@/components/ui/Tooltip'
import { useLanguage } from '@/hooks/useLanguage'
import { DownloadIcon, EyeIcon } from 'lucide-react'
import { useCallback } from 'react'

export default function Hero() {
  const { t } = useLanguage()

  const handleDownloadCV = useCallback(() => {
    const link = document.createElement('a')
    link.href = '/DaoHoangDang_SoftwareEngineer_CV.pdf'
    link.download = 'DaoHoangDang_SoftwareEngineer_CV.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }, [])

  const handleViewCV = useCallback(() => {
    window.open('/DaoHoangDang_SoftwareEngineer_CV.pdf', '_blank')
  }, [])

  return (
    <Section className="relative">
      <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex-1 w-full mt-16 space-y-4 text-center lg:mt-20 lg:text-left">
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
          <h1 className="font-display font-bold tracking-tight text-[var(--fg)] text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gradient-to-r from-cyan-400 via-violet-500 to-pink-500">
            <TypewriterText
              text={t('section.hero.name')}
              startDelay={800}
            />
          </h1>
          <h2 className="min-h-[2rem] text-xl font-bold sm:text-2xl md:text-3xl">
            <RotatingSubtitle startDelay={1200} />
          </h2>
          <p className="max-w-prose font-sans text-sm leading-relaxed text-[var(--muted)] sm:text-base text-justify">
            <TypewriterText
              text={t('section.hero.body')}
              startDelay={3600}
              speed={20}
            />
          </p>

          <Reveal delay={7000} className="w-full sm:w-auto">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Tooltip content={t('tooltip.download_cv')} side="top">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleDownloadCV}
                  className='w-full text-base sm:w-auto sm:text-lg'
                >
                  {t('section.hero.cv')}
                  <DownloadIcon />
                </Button>
              </Tooltip>
              <Tooltip content={t('tooltip.view_cv')} side="top">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={handleViewCV}
                  className='w-full text-base sm:w-auto sm:text-lg'
                >
                  {t('section.hero.view_cv')}
                  <EyeIcon />
                </Button>
              </Tooltip>
            </div>
          </Reveal>

          <Reveal delay={7500} className='mt-10 sm:mt-16 lg:mt-20'>
            <ScrollIndicator href="about" />
          </Reveal>
        </div>

        <Reveal className="w-full shrink-0 lg:w-auto">
          <HeroBlob />
        </Reveal>
      </div>
    </Section>
  )
}
