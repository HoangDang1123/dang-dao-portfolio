'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import { useLanguage } from '@/hooks/useLanguage'

const gradientStyle = {
  backgroundImage: 'linear-gradient(90deg, #00d2ff, #9d4edd, #ff007f)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
} as const

interface RotatingSubtitleProps {
  startDelay?: number
}

export function RotatingSubtitle({ startDelay = 0 }: RotatingSubtitleProps) {
  const { t } = useLanguage()
  const subtitles = useMemo(() => t('section.hero.roles').split('|'), [t])

  const indexRef = useRef(0)
  const displayedRef = useRef(0)
  const phaseRef = useRef<'idle' | 'typing' | 'pause'>('idle')
  const prevSubtitlesRef = useRef(subtitles)

  const [renderTick, setRenderTick] = useState(0)

  useEffect(() => {
    if (prevSubtitlesRef.current !== subtitles) {
      prevSubtitlesRef.current = subtitles
      indexRef.current = 0
      displayedRef.current = 0
      phaseRef.current = 'idle'
    }

    const phase = phaseRef.current

    if (phase === 'idle') {
      const id = setTimeout(() => {
        phaseRef.current = 'typing'
        setRenderTick((t) => t + 1)
      }, startDelay)
      return () => clearTimeout(id)
    }

    const text = subtitles[indexRef.current]
    if (!text) return

    let delay: number

    if (phase === 'typing') {
      if (displayedRef.current >= text.length) {
        delay = 2000
        phaseRef.current = 'pause'
      } else {
        delay = 80
        displayedRef.current++
      }
    } else if (phase === 'pause') {
      indexRef.current = (indexRef.current + 1) % subtitles.length
      displayedRef.current = 0
      phaseRef.current = 'typing'
      delay = 80
    } else {
      phaseRef.current = 'typing'
      delay = 80
    }

    const id = setTimeout(() => {
      setRenderTick((t) => t + 1)
    }, delay)

    return () => clearTimeout(id)
  }, [renderTick, subtitles, startDelay])

  const currentText = subtitles[indexRef.current]
  const count = displayedRef.current

  return (
    <span style={gradientStyle}>
      {currentText.slice(0, count)}
      <span className="animate-pulse" style={{ WebkitTextFillColor: '#00d2ff', color: '#00d2ff' }}>_</span>
    </span>
  )
}
