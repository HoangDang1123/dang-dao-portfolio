'use client'

import { type ReactNode, useState, useRef, useCallback, useEffect } from 'react'

interface TooltipProps {
  children: ReactNode
  content: string
  side?: 'top' | 'bottom' | 'left' | 'right'
  delay?: number
  className?: string
}

export function Tooltip({
  children,
  content,
  side = 'top',
  delay = 250,
  className = '',
}: TooltipProps) {
  const [visible, setVisible] = useState(false)
  const [actualSide, setActualSide] = useState(side)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const triggerRef = useRef<HTMLSpanElement>(null)

  const clear = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  const show = useCallback(() => {
    clear()
    timeoutRef.current = setTimeout(() => {
      setVisible(true)
      // Auto-reposition based on viewport
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect()
        const pad = 12
        let preferred = side

        if (side === 'top' && rect.top < 48) preferred = 'bottom'
        else if (side === 'bottom' && rect.bottom > window.innerHeight - 48) preferred = 'top'
        else if (side === 'left' && rect.left < pad) preferred = 'right'
        else if (side === 'right' && rect.right > window.innerWidth - pad) preferred = 'left'

        setActualSide(preferred)
      }
    }, delay)
  }, [clear, delay, side])

  const hide = useCallback(() => {
    clear()
    setVisible(false)
  }, [clear])

  useEffect(() => {
    return () => clear()
  }, [clear])

  const pos =
    actualSide === 'top'
      ? 'bottom-full left-1/2 -translate-x-1/2 mb-2.5'
      : actualSide === 'bottom'
        ? 'top-full left-1/2 -translate-x-1/2 mt-2.5'
        : actualSide === 'left'
          ? 'right-full top-1/2 -translate-y-1/2 mr-2.5'
          : 'left-full top-1/2 -translate-y-1/2 ml-2.5'

  const arrow =
    actualSide === 'top'
      ? 'bottom-full left-1/2 -translate-x-1/2 border-b-[var(--tooltip-bg)] border-x-transparent border-x-[5px] border-b-[5px]'
      : actualSide === 'bottom'
        ? 'top-full left-1/2 -translate-x-1/2 border-t-[var(--tooltip-bg)] border-x-transparent border-x-[5px] border-t-[5px]'
        : actualSide === 'left'
          ? 'right-full top-1/2 -translate-y-1/2 border-r-[var(--tooltip-bg)] border-y-transparent border-y-[5px] border-r-[5px]'
          : 'left-full top-1/2 -translate-y-1/2 border-l-[var(--tooltip-bg)] border-y-transparent border-y-[5px] border-l-[5px]'

  return (
    <span
      ref={triggerRef}
      className={`relative inline-flex ${className}`}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      <span
        role="tooltip"
        className={`
          pointer-events-none absolute z-[9999] whitespace-nowrap rounded-md
          border border-[var(--tooltip-border)] bg-[var(--tooltip-bg)] px-3 py-1.5
          font-sans text-[11px] leading-tight text-[var(--tooltip-fg)]
          shadow-lg shadow-black/10 backdrop-blur-md
          transition-all duration-200
          ${pos}
          ${visible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
        `}
        style={{ transitionDelay: visible ? '0ms' : '80ms' }}
      >
        {content}
        <span className={`absolute border-5 ${arrow}`} />
      </span>
    </span>
  )
}
