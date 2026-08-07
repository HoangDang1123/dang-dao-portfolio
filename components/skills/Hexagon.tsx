'use client'

import { type ReactNode } from 'react'
import { POINTY_TOP_CLIP } from '@/lib/hexGrid'

export interface HexagonProps {
  isCenter?: boolean
  isSelected?: boolean
  showRing?: boolean
  radius: number
  categoryColor?: string
  children?: ReactNode
  onClick?: () => void
}

const SKILL_BG = 'linear-gradient(180deg, #ECEEF1 0%, #E2E4E8 35%, #D8DAE0 70%, #D0D3D9 100%)'
const SKILL_BG_SELECTED = 'linear-gradient(180deg, #E0FAF7 0%, #CCF5EF 35%, #B8EFE7 70%, #A4EAE0 100%)'

export function Hexagon({
  isCenter = false,
  isSelected = false,
  showRing = false,
  radius,
  categoryColor = 'var(--neon)',
  children,
  onClick,
}: HexagonProps) {
  const w = Math.sqrt(3) * radius
  const h = 2 * radius

  const fillBg = isCenter
    ? 'rgba(10,20,28,0.85)'
    : isSelected
      ? SKILL_BG_SELECTED
      : SKILL_BG

  return (
    <div
      className={`hex-hover-lift relative ${onClick ? 'cursor-pointer' : ''}`}
      style={{ width: w, height: h }}
      onClick={onClick}
    >
      {/* Selection ring */}
      {showRing && (
        <div
          className="hex-selected-ring absolute inset-0 z-0"
          style={{
            clipPath: POINTY_TOP_CLIP,
            background: categoryColor,
            opacity: 0.25,
            transform: 'scale(1.12)',
          }}
        />
      )}

      {/* Center pulse glow */}
      {isCenter && (
        <div
          className="hex-center-pulse absolute inset-0 z-0"
          style={{
            clipPath: POINTY_TOP_CLIP,
            background: categoryColor,
            opacity: 0.15,
            transform: 'scale(1.04)',
          }}
        />
      )}

      {/* Hex shape: border + fill */}
      <div
        className="absolute inset-0 z-10"
        style={{ clipPath: POINTY_TOP_CLIP }}
      >
        {/* Category-colored border */}
        <div className="absolute inset-0" style={{ background: categoryColor }} />

        {/* Metallic fill — 3px inset reveals border */}
        <div
          className="absolute inset-[3px]"
          style={{ clipPath: POINTY_TOP_CLIP, background: fillBg }}
        >
          {/* Sheen */}
          {!isCenter && (
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.15) 30%, transparent 60%)',
                opacity: 0.6,
              }}
            />
          )}

          {/* Content */}
          <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-1">
            {children}
          </div>
        </div>
      </div>

      {/* Hover glow */}
      {!isCenter && !isSelected && (
        <div
          className="hex-glow-layer absolute inset-0 z-20 pointer-events-none opacity-0 transition-opacity duration-200"
          style={{
            clipPath: POINTY_TOP_CLIP,
            filter: `drop-shadow(0 0 6px ${categoryColor}) drop-shadow(0 0 14px ${categoryColor})`,
          }}
        />
      )}
    </div>
  )
}
