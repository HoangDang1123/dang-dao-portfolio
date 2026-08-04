'use client'

import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/common/Reveal'
import { useLanguage } from '@/hooks/useLanguage'
import { skillCategories } from '@/lib/data/skills'

export default function Skills() {
  const { t } = useLanguage()

  return (
    <Section id="skills" title={t('section.skills.title')}>
      <div className="mx-auto w-full max-w-[min(1600px,95vw)] flex-1">
        <p className="mb-10 font-sans text-sm text-[var(--muted)]">
          {t('section.skills.subtitle')}
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, i) => (
            <Reveal key={category.id} delay={i * 100}>
              <div className="group h-full rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 transition-all duration-500 hover:border-[var(--neon)] hover:shadow-[0_0_30px_var(--neon-glow)] sm:p-6">
                <h3 className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--neon)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon)]" />
                  {t(category.labelKey)}
                </h3>

                <ul className="space-y-4">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.id}
                      title={skill.description}
                      className="cursor-default"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={skill.image}
                          alt={skill.name}
                          className="h-8 w-8 shrink-0 rounded-md bg-[var(--bg)] object-contain p-1"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="truncate text-sm font-medium text-[var(--fg)]">
                              {skill.name}
                            </span>
                            <span className="font-mono text-xs text-[var(--muted)]">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg)]">
                            <div
                              className="h-full rounded-full bg-[var(--neon)] transition-[width] duration-700 ease-out group-hover:bg-[var(--neon)]"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
