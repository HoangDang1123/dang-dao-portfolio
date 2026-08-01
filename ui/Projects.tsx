'use client'

import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/common/Reveal'
import { useLanguage } from '@/hooks/useLanguage'
import { projects } from '@/lib/data/projects'
import { ExternalLink } from 'lucide-react'
import { GitHubIcon } from '@/components/icons'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ScrollIndicator } from '@/components/common/ScrollIndicator'

const PROJECT_GRADIENTS = [
  'from-cyan-500/20 via-blue-500/20 to-violet-500/20',
  'from-violet-500/20 via-purple-500/20 to-pink-500/20',
  'from-emerald-500/20 via-teal-500/20 to-cyan-500/20',
  'from-amber-500/20 via-orange-500/20 to-red-500/20',
] as const

function getSlotStyle(distance: number) {
  const absD = Math.abs(distance)

  if (absD > 2) {
    return {
      x: distance * 260,
      scale: 0.72,
      rotateY: distance > 0 ? -18 : 18,
      opacity: 0,
      zIndex: 1,
    }
  }

  const x =
    absD === 0
      ? 0
      : absD === 1
        ? distance * 360
        : distance * 260

  const scale =
    absD === 0
      ? 1
      : absD === 1
        ? 0.75
        : 0.60

  const rotateY =
    absD === 0
      ? 0
      : distance < 0
        ? 36
        : -36

  const opacity = 1

  const zIndex = 50 - absD * 10

  return { x, scale, rotateY, opacity, zIndex }
}

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const { t } = useLanguage()

  return (
    <div className="group relative h-full w-full transition-transform duration-300 ease-out hover:scale-[1.03]">
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card-solid)] transition-[border-color,box-shadow] duration-200 ease-out hover:border-[var(--neon)] hover:shadow-[0_0_18px_var(--neon-glow)]">
        <div className={`relative h-80 overflow-hidden bg-gradient-to-br ${PROJECT_GRADIENTS[index % PROJECT_GRADIENTS.length]}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--neon)_0%,transparent_70%)] opacity-10" />
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 0%, transparent 60%)',
            }}
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="mb-2 text-sm font-bold text-[var(--fg)] transition-colors duration-300 group-hover:text-[var(--neon)]">
            {t(`section.projects.data.${project.id}.title`)}
          </h3>
          <p className="mb-4 text-xs leading-relaxed text-[var(--muted)]">
            {t(`section.projects.data.${project.id}.description`)}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.technologies.slice(3).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--neon-border)] bg-[var(--neon)]/5 px-2 py-0.5 text-[10px] font-medium text-[var(--neon)] transition-all duration-300 group-hover:border-[var(--neon)] group-hover:bg-[var(--neon)]/10"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-[var(--neon)] transition-all duration-200 hover:gap-2.5 hover:text-[var(--accent-hover)]"
              >
                <ExternalLink size={12} />
                {t('section.projects.view_project')}
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-[var(--muted)] transition-all duration-200 hover:gap-2.5 hover:text-[var(--neon)]"
              >
                <GitHubIcon className="h-3 w-3" />
                {t('section.projects.source_code')}
              </a>
            )}
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 50%, rgba(255,255,255,0.01) 100%)',
          }}
        />
      </div>
    </div>
  )
}

export default function Projects() {
  const { t } = useLanguage()
  const viewportRef = useRef<HTMLDivElement>(null)
  const dragStartRef = useRef<number | null>(null)
  const suppressClickRef = useRef(false)
  const wheelDistanceRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(Math.floor(projects.length / 2))

  const moveTo = useCallback((nextIndex: number) => {
    setActiveIndex((nextIndex + projects.length) % projects.length)
  }, [])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const onWheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
      event.preventDefault()
      wheelDistanceRef.current += delta

      if (Math.abs(wheelDistanceRef.current) < 36) return
      moveTo(activeIndex + (wheelDistanceRef.current > 0 ? 1 : -1))
      wheelDistanceRef.current = 0
    }

    viewport.addEventListener('wheel', onWheel, { passive: false })
    return () => viewport.removeEventListener('wheel', onWheel)
  }, [activeIndex, moveTo])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    suppressClickRef.current = false
    dragStartRef.current = event.clientX
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current
    dragStartRef.current = null
    if (start === null) return

    const distance = event.clientX - start
    if (Math.abs(distance) >= 40) {
      suppressClickRef.current = true
      moveTo(activeIndex + (distance < 0 ? 1 : -1))
    }
  }

  const handleCardClick = (event: React.MouseEvent<HTMLDivElement>, projectIndex: number) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      event.preventDefault()
      return
    }
    if ((event.target as HTMLElement).closest('a')) return
    if (projectIndex !== activeIndex) moveTo(projectIndex)
  }

  return (
    <Section id="projects" title={t('section.projects.title')}>
      <div className="relative px-page">
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartRef.current = null
            suppressClickRef.current = false
          }}
          className="relative h-[min(600px,80vh)] touch-pan-y select-none overflow-hidden [perspective:1400px]"
          aria-label="Project carousel"
        >
          {projects.map((project, i) => {
            const raw = i - activeIndex
            const distance =
              ((((raw + projects.length / 2) % projects.length) + projects.length) % projects.length) -
              projects.length / 2
            const style = getSlotStyle(distance)

            return (
              <div
                key={project.id}
                onClick={(event) => handleCardClick(event, i)}
                className="absolute left-1/2 top-1/2 w-[min(380px,66vw)] h-[min(560px,70vh)] transition-[transform,opacity] duration-500 ease-out [transform-style:preserve-3d]"
                style={{
                  transform: `translate(-50%, -50%) translateX(${style.x}px) scale(${style.scale}) rotateY(${style.rotateY}deg)`,
                  opacity: style.opacity,
                  zIndex: style.zIndex,
                  pointerEvents: style.opacity === 0 ? 'none' : 'auto',
                  willChange: 'transform, opacity',
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[calc(100%+40px)] h-6 w-[90%] -translate-x-1/2 rounded-[50%] bg-[var(--neon-glow)] blur-xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[calc(100%+16px)] h-56 w-[110%]"
                  style={{
                    transform: 'translateX(-50%) rotateX(90deg)',
                    transformOrigin: 'top',
                    background:
                      'linear-gradient(to bottom, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.25) 45%, rgba(255,255,255,0) 85%)',
                    filter: 'blur(24px)',
                  }}
                />
                <ProjectCard project={project} index={i} />
              </div>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center gap-2" aria-label="Current project">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => moveTo(index)}
              aria-label={`Show project ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              className={`h-1 rounded-full transition-all duration-300 ${index === activeIndex ? 'w-4 bg-[var(--neon)] shadow-[0_0_10px_var(--neon-glow)]' : 'w-1 bg-[var(--muted)]/35 hover:bg-[var(--neon)]/70'}`}
            />
          ))}
        </div>

        <Reveal>
          <ScrollIndicator href="contact" />
        </Reveal>
      </div>
    </Section>
  )
}
