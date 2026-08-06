'use client'

import { Section } from '@/components/ui/Section'
import { Briefcase, MapPin, Heart } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/common/Reveal'
import { ScrollIndicator } from '@/components/common/ScrollIndicator'
import { Tooltip } from '@/components/ui/Tooltip'

function BadgeCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode
  label: string
  value: string
}) {
  return (
    <div className="group flex w-full items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 transition-all duration-300 hover:border-[var(--neon)] hover:shadow-[0_0_20px_var(--neon-glow)]">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--neon)]/10 text-[var(--neon)] ring-1 ring-[var(--neon-border)] transition-all duration-300 group-hover:bg-[var(--neon)]/20 group-hover:ring-[var(--neon)]">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
          {label}
        </p>
        <p className="truncate text-sm font-semibold text-[var(--neon)] transition-colors duration-300">
          {value}
        </p>
      </div>
    </div>
  )
}

export default function About() {
  const { t } = useLanguage()

  return (
    <Section id="about" title={t('section.about.title')}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[30%_1fr] lg:gap-16">
        <div className="relative w-full overflow-hidden rounded-xl">
          <img
            src="/image/about-me.jpg"
            alt="Dang Dao"
            className="h-full w-full rounded-xl object-cover"
          />
        </div>
        <div className="flex flex-col justify-between px-0 sm:px-2 lg:px-block">
          <div className='space-y-5'>
            <h3 className="text-2xl font-bold tracking-tight xs:text-3xl sm:text-4xl">
              <span className="bg-gradient-to-r from-[var(--fg)] to-[var(--neon)] bg-clip-text text-transparent">
                {t('section.about.name')}
              </span>
            </h3>
            <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base text-justify">
              {t('section.about.text1')}
            </p>
            <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base text-justify">
              {t('section.about.text2')}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 pt-8 xs:grid-cols-2 sm:pt-10 md:grid-cols-3">
            <Tooltip content={t('tooltip.about_role')} side="top">
              <BadgeCard
                icon={<Briefcase size={16} />}
                label={t('section.about.role')}
                value={t('section.about.role_val')}
              />
            </Tooltip>
            <Tooltip content={t('tooltip.about_location')} side="top">
              <BadgeCard
                icon={<MapPin size={16} />}
                label={t('section.about.location')}
                value={t('section.about.location_val')}
              />
            </Tooltip>
            <Tooltip content={t('tooltip.about_status')} side="top">
              <BadgeCard
                icon={<Heart size={16} />}
                label={t('section.about.status')}
                value={t('section.about.status_val')}
              />
            </Tooltip>
          </div>

          <Reveal>
            <ScrollIndicator href="experience" />
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
