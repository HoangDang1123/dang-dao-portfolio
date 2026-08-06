'use client'

import { useState, useMemo } from 'react'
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

/** Circumradius in px — 56 gives ~33% larger hexes than the original 42. */
const R = 56
/** Intra-cluster gap between adjacent hex edges in px (tight honeycomb). */
const GAP = 4

/** Category accent colors — used for hex borders to visually separate clusters. */
const CATEGORY_COLORS: Record<string, string> = {
  languages: '#3b82f6',
  frameworks: '#ef4444',
  databases: '#22c55e',
  tools: '#facc15',
  ai_tools: '#8b5cf6',
}
const SCALE_SM = 0.45
const SCALE_MD = 0.68

export default function Skills() {
  const { t } = useLanguage()
  const [selected, setSelected] = useState<Skill | null>(null)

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

  return (
    <Section id="skills" title={t('section.skills.title')}>
      <div className="mx-auto w-full max-w-[min(1600px,95vw)] flex-1">
        <p className="mb-8 font-sans text-sm text-[var(--muted)]">
          {t('section.skills.subtitle')}
        </p>

        <Reveal>
          <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:gap-10">

            {/* ── Honeycomb ── */}
            <div className="relative flex-1 overflow-hidden">
              {/* Subtle HUD grid */}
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

              {/* Mobile (< sm) */}
              <div
                className="flex sm:hidden"
                style={{ height: bounds.height * SCALE_SM }}
              >
                <div
                  className="origin-top-left"
                  style={{
                    width: bounds.width,
                    height: bounds.height,
                    transform: `scale(${SCALE_SM})`,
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

              {/* Tablet (sm–xl) */}
              <div
                className="hidden sm:flex xl:hidden"
                style={{ height: bounds.height * SCALE_MD }}
              >
                <div
                  className="origin-top-left"
                  style={{
                    width: bounds.width,
                    height: bounds.height,
                    transform: `scale(${SCALE_MD})`,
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

              {/* Desktop (xl+) */}
              <div
                className="hidden xl:flex"
                style={{ height: bounds.height }}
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

            {/* ── Detail panel ── */}
            <div className="w-full shrink-0 rounded-xl border border-[var(--border)] bg-[var(--card-solid)] p-5 sm:p-6 xl:h-[540px] xl:w-[380px] xl:overflow-y-auto">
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

/* ── Single honeycomb canvas — all hexagons on one continuous grid ── */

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
  /** Lookup table for quick skill access by id. */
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

        // Skill hexagon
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
