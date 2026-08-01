'use client'

import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/common/Reveal'
import { useLanguage } from '@/hooks/useLanguage'
import { experiences } from '@/lib/data/experience'
import { Calendar, Building2 } from 'lucide-react'
import { ScrollIndicator } from '@/components/common/ScrollIndicator'

function formatDate(dateStr: string): string {
    const [year, month] = dateStr.split('-')
    const date = new Date(parseInt(year), parseInt(month) - 1)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function TimelineCard({ entry, index }: { entry: (typeof experiences)[0]; index: number }) {
    const { t } = useLanguage()
    const isLeft = index % 2 === 0

    return (
        <div className="relative grid grid-cols-[1fr_48px_1fr] items-start">
            <div className={`${isLeft ? 'pr-8' : ''} ${!isLeft ? 'opacity-0 pointer-events-none' : ''}`}>
                {isLeft && (
                    <Reveal delay={index * 150}>
                        <div className="group rounded-xl border border-[var(--border)] bg-[var(--card)] p-8 transition-all duration-500 hover:border-[var(--neon)] hover:shadow-[0_0_30px_var(--neon-glow)]">
                            <div className="mb-3 flex items-center gap-2 text-xs text-[var(--muted)]">
                                <Calendar size={12} />
                                <span className="font-mono">
                                    {formatDate(entry.startDate)} —{' '}
                                    {entry.current ? t('section.experience.present') : formatDate(entry.endDate!)}
                                </span>
                            </div>
                            <h3 className="text-base font-bold text-[var(--fg)] transition-colors duration-300 group-hover:text-[var(--neon)]">
                                {t(`section.experience.data.${entry.id}.role`)}
                            </h3>
                            <div className="mb-3 flex items-center gap-2 text-sm text-[var(--neon)]">
                                <Building2 size={13} />
                                <span className="font-semibold">{t(`section.experience.data.${entry.id}.company`)}</span>
                            </div>
                            <p className="mb-4 text-xs leading-relaxed text-[var(--muted)]">
                                {t(`section.experience.data.${entry.id}.description`)}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {entry.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-md border border-[var(--neon-border)] bg-[var(--neon)]/5 px-2 py-0.5 text-[10px] font-medium text-[var(--neon)] transition-all duration-300 group-hover:border-[var(--neon)] group-hover:bg-[var(--neon)]/10 group-hover:shadow-[0_0_8px_var(--neon-glow)]"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                )}
            </div>

            <div className="flex flex-col items-center">
                <div
                    className={`relative z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 ${entry.current
                        ? 'border-[var(--neon)] bg-[var(--neon)] shadow-[0_0_16px_var(--neon-glow)]'
                        : 'border-[var(--neon-border)] bg-[var(--bg)] hover:border-[var(--neon)]'
                        }`}
                >
                    {entry.current && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--neon)] opacity-30" />
                    )}
                </div>
                {index < experiences.length - 1 && (
                    <div className="h-full min-h-[120px] w-px bg-gradient-to-b from-[var(--neon)]/40 via-[var(--neon-border)] to-transparent" />
                )}
            </div>

            <div className={`${!isLeft ? 'pl-8' : ''} ${isLeft ? 'opacity-0 pointer-events-none' : ''}`}>
                {!isLeft && (
                    <Reveal delay={index * 150}>
                        <div className="group rounded-xl border border-[var(--border)] bg-[var(--card)] p-8 transition-all duration-500 hover:border-[var(--neon)] hover:shadow-[0_0_30px_var(--neon-glow)]">
                            <div className="mb-3 flex items-center gap-2 text-xs text-[var(--muted)]">
                                <Calendar size={12} />
                                <span className="font-mono">
                                    {formatDate(entry.startDate)} —{' '}
                                    {entry.current ? t('section.experience.present') : formatDate(entry.endDate!)}
                                </span>
                            </div>
                            <h3 className="text-base font-bold text-[var(--fg)] transition-colors duration-300 group-hover:text-[var(--neon)]">
                                {t(`section.experience.data.${entry.id}.role`)}
                            </h3>
                            <div className="mb-3 flex items-center gap-2 text-sm text-[var(--neon)]">
                                <Building2 size={13} />
                                <span className="font-semibold">{t(`section.experience.data.${entry.id}.company`)}</span>
                            </div>
                            <p className="mb-4 text-xs leading-relaxed text-[var(--muted)]">
                                {t(`section.experience.data.${entry.id}.description`)}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {entry.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-md border border-[var(--neon-border)] bg-[var(--neon)]/5 px-2 py-0.5 text-[10px] font-medium text-[var(--neon)] transition-all duration-300 group-hover:border-[var(--neon)] group-hover:bg-[var(--neon)]/10 group-hover:shadow-[0_0_8px_var(--neon-glow)]"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                )}
            </div>
        </div>
    )
}

export default function Experience() {
    const { t } = useLanguage()

    return (
        <Section id="experience" title={t('section.experience.title')}>
            <div className="relative px-page">
                {experiences.map((entry, i) => (
                    <TimelineCard key={entry.id} entry={entry} index={i} />
                ))}

                <Reveal>
                    <ScrollIndicator href="projects" />
                </Reveal>
            </div>
        </Section>
    )
}
