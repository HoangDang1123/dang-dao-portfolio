'use client'

import { useState, useMemo, useRef, useEffect } from 'react'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/common/Reveal'
import { useLanguage } from '@/hooks/useLanguage'
import { skillCategories, type Skill } from '@/lib/data/skills'
import {
  computeLayout,
  hexWidth,
  hexHeight,
  type HexCell,
} from '@/lib/hexGrid'
import { Hexagon } from '@/components/skills/Hexagon'
import { DetailPanel } from '@/components/skills/DetailPanel'
import { ScrollIndicator } from '@/components/common/ScrollIndicator'
import { Tooltip } from '@/components/ui/Tooltip'

const R = 56
const GAP = 4

const CATEGORY_COLORS: Record<string, string> = {
  languages: '#3b82f6',
  frameworks: '#ef4444',
  databases: '#22c55e',
  tools: '#facc15',
  ai_tools: '#8b5cf6',
}

export default function Skills() {
  const { t } = useLanguage()
  const [selected, setSelected] = useState<Skill | null>(null)
  const boardRef = useRef<HTMLDivElement>(null)
  const [boardWidth, setBoardWidth] = useState(0)

  const categoryLabels = useMemo(
    () => Object.fromEntries(skillCategories.map((c) => [c.id, t(c.labelKey)])),
    [t],
  )

  const selectedCategoryLabel = useMemo(() => {
    if (!selected) return ''
    const cat = skillCategories.find((c) =>
      c.skills.some((s) => s.id === selected.id),
    )
    return cat ? t(cat.labelKey) : ''
  }, [selected, t])

  const { cells, bounds } = useMemo(() => computeLayout(R, GAP), [])

  const w = hexWidth(R)
  const h = hexHeight(R)

  const scale = useMemo(() => {
    if (boardWidth <= 0) return 0.5
    return Math.min(1, boardWidth / bounds.width)
  }, [boardWidth, bounds.width])

  useEffect(() => {
    const el = boardRef.current
    if (!el) return

    const ro = new ResizeObserver(([entry]) => {
      setBoardWidth(entry.contentRect.width)
    })
    ro.observe(el)
    setBoardWidth(el.clientWidth)
    return () => ro.disconnect()
  }, [])

  return (
    <Section id="skills" title={t('section.skills.title')}>
      <div className="mx-auto w-full max-w-[min(1600px,95vw)] flex-1">
        <p className="mb-6 text-xs text-[var(--muted)] sm:mb-8 sm:text-sm">
          {t('section.skills.subtitle')}
        </p>

        <Reveal>
          <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:gap-10">

            {/* ── Honeycomb board ── */}
            <div ref={boardRef} className="relative flex-1 overflow-hidden">
              {/* HUD grid background */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: `
                    linear-gradient(var(--neon) 1px, transparent 1px),
                    linear-gradient(90deg, var(--neon) 1px, transparent 1px)
                  `,
                  backgroundSize: '48px 48px',
                }}
              />

              <div
                className="mx-auto"
                style={{
                  width: bounds.width * scale,
                  height: bounds.height * scale,
                }}
              >
                <div
                  className="origin-top-left"
                  style={{
                    width: bounds.width,
                    height: bounds.height,
                    transform: `scale(${scale})`,
                  }}
                >
                  <HoneycombCanvas
                    cells={cells}
                    bounds={bounds}
                    w={w}
                    h={h}
                    selected={selected}
                    onSelect={setSelected}
                    categoryLabels={categoryLabels}
                    t={t}
                  />
                </div>
              </div>
            </div>

            {/* ── Detail panel ── */}
            <div className="w-full shrink-0 rounded-xl border border-[var(--border)] bg-[var(--card-solid)] p-4 sm:p-6 min-h-[280px] xl:h-[540px] xl:w-[380px] xl:overflow-y-auto">
              <DetailPanel skill={selected} categoryLabel={selectedCategoryLabel} />
            </div>
          </div>
        </Reveal>

        <Reveal className='mt-10 sm:mt-16 lg:mt-20'>
          <ScrollIndicator href="contact" />
        </Reveal>
      </div>
    </Section>
  )
}

function HoneycombCanvas({
  cells,
  bounds,
  w,
  h,
  selected,
  onSelect,
  categoryLabels,
  t,
}: {
  cells: HexCell[]
  bounds: { x: number; y: number; width: number; height: number }
  w: number
  h: number
  selected: Skill | null
  onSelect: (s: Skill) => void
  categoryLabels: Record<string, string>
  t: (key: string) => string
}) {
  const skillMap = useMemo(() => {
    const map = new Map<string, Skill>()
    for (const cat of skillCategories) {
      for (const s of cat.skills) map.set(s.id, s)
    }
    return map
  }, [])

  return (
    <div className="relative h-full w-full">
      {cells.map((cell) => {
        const px = cell.x - bounds.x
        const py = cell.y - bounds.y

        if (cell.type === 'category') {
          return (
            <div
              key={`cat-${cell.categoryId}`}
              className="absolute"
              style={{ left: px - w / 2, top: py - h / 2 }}
            >
              <Tooltip content={t('tooltip.category_hexagon')} side="top">
                <Hexagon isCenter radius={R} categoryColor={CATEGORY_COLORS[cell.categoryId]}>
                  <span className="px-2 text-center text-[10px] font-bold uppercase leading-tight tracking-[0.12em] sm:text-[11px]" style={{ color: CATEGORY_COLORS[cell.categoryId] }}>
                    {categoryLabels[cell.categoryId]}
                  </span>
                </Hexagon>
              </Tooltip>
            </div>
          )
        }

        const skill = cell.skillId ? skillMap.get(cell.skillId) : undefined
        if (!skill) return null
        const isSelected = selected?.id === skill.id
        const catColor = CATEGORY_COLORS[cell.categoryId] ?? 'var(--neon)'

        return (
          <div
            key={skill.id}
            className="absolute"
            style={{ left: px - w / 2, top: py - h / 2 }}
          >
            <Tooltip content={t('tooltip.skill_hexagon')} side="top">
              <Hexagon
                radius={R}
                isSelected={isSelected}
                showRing={isSelected}
                categoryColor={catColor}
                onClick={() => onSelect(skill)}
              >
                <img
                  src={skill.image}
                  alt={skill.name}
                  className="mb-0.5 h-7 w-7 object-contain sm:h-8 sm:w-8"
                />
                <span className="max-w-[90%] truncate px-1 text-[8px] font-semibold leading-tight text-[#1e293b] sm:text-[9px]">
                  {skill.name}
                </span>
              </Hexagon>
            </Tooltip>
          </div>
        )
      })}
    </div>
  )
}
