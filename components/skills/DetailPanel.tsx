'use client'

import type { Skill } from '@/lib/data/skills'
import { useLanguage } from '@/hooks/useLanguage'

interface DetailPanelProps {
  skill: Skill | null
  categoryLabel: string
}

export function DetailPanel({ skill, categoryLabel }: DetailPanelProps) {
  const { t } = useLanguage()

  if (!skill) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)]">
          <svg
            className="h-8 w-8 text-[var(--muted)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59"
            />
          </svg>
        </div>
        <p className="text-sm text-[var(--muted)]">
          {t('section.skills.subtitle')}
        </p>
        <p className="mt-1 text-xs text-[var(--muted)]">
          {t('section.skills.click_hexagon')}
        </p>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col gap-5 transition-all duration-300">
      {/* Header with icon and name */}
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[var(--neon-border)] bg-[var(--card)] p-2 shadow-[0_0_16px_var(--neon-glow)]">
          <img
            src={skill.image}
            alt={skill.name}
            className="h-10 w-10 object-contain"
          />
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold text-[var(--fg)]">
            {skill.name}
          </h3>
          <span className="rounded-full border border-[var(--neon-border)] bg-[var(--accent-dim)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--neon)]">
            {categoryLabel}
          </span>
        </div>
      </div>

      {/* Description */}
      <div>
        <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          {t('section.skills.about')}
        </h4>
        <p className="text-sm leading-relaxed text-[var(--fg)]">
          {skill.description}
        </p>
      </div>

      {/* Key Features */}
      <div>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          {t('section.skills.key_features')}
        </h4>
        <ul className="space-y-1.5">
          {skill.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-[var(--fg)]">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--neon)]" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* Related Technologies */}
      <div className='mt-32'>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          {t('section.skills.related_tech')}
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {skill.relatedTech.map((tech, i) => (
            <span
              key={i}
              className="rounded-md border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-xs text-[var(--muted)] transition-colors hover:border-[var(--neon)] hover:text-[var(--neon)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
