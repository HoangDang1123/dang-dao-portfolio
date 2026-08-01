'use client'

import { useEffect, useRef } from 'react'

export function Cursor() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)')
    if (!mediaQuery.matches) return

    let frame = 0
    let x = -100
    let y = -100

    const move = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      glowRef.current?.classList.remove('opacity-0')

      if (!frame) {
        frame = window.requestAnimationFrame(() => {
          glowRef.current?.style.setProperty('transform', `translate3d(${x}px, ${y}px, 0)`)
          frame = 0
        })
      }
    }

    const leave = () => glowRef.current?.classList.add('opacity-0')
    const enter = () => glowRef.current?.classList.remove('opacity-0')

    window.addEventListener('mousemove', move)
    document.documentElement.addEventListener('mouseleave', leave)
    document.documentElement.addEventListener('mouseenter', enter)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
      document.documentElement.removeEventListener('mouseenter', enter)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="cursor-glow pointer-events-none fixed left-0 top-0 z-[9999] hidden opacity-0 transition-opacity duration-150 md:block"
    />
  )
}
