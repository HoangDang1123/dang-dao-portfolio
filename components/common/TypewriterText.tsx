'use client'

import { useState, useEffect, useRef } from 'react'

interface TypewriterTextProps {
  text: string
  speed?: number
  className?: string
  startDelay?: number
  withQuotes?: boolean
  showCursor?: boolean
}

export function TypewriterText({
  text,
  speed = 60,
  className,
  startDelay = 0,
  withQuotes = false,
  showCursor = false,
}: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState(0)
  const [started, setStarted] = useState(false)
  const startedRef = useRef(false)
  const ref = useRef<HTMLSpanElement>(null)
  const done = displayed >= text.length

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true
          setTimeout(() => setStarted(true), startDelay)
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [startDelay])

  useEffect(() => {
    if (!started || done) return
    const timer = setTimeout(() => setDisplayed((c) => c + 1), speed)
    return () => clearTimeout(timer)
  }, [started, displayed, text, speed, done])

  const content = (
    <>
      {text.slice(0, displayed)}
      {showCursor && !done && <span className="animate-pulse">|</span>}
    </>
  )

  return (
    <span ref={ref} className={className}>
      {content}
    </span>
  )
}
