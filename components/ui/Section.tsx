'use client'

import type { ReactNode } from 'react'

interface SectionProps {
  id?: string
  title?: string
  children: ReactNode
  className?: string
  fullScreen?: boolean
}

export function Section({ id, title, children, className = '', fullScreen = false }: SectionProps) {
  return (
    <section
      id={id}
      className={`flex w-full flex-col scroll-mt-header ${
        fullScreen
          ? 'min-h-screen py-0'
          : 'min-h-screen py-section'
      } ${className}`}
    >
      {title && !fullScreen && (
        <div className="mb-8 flex items-center gap-3 self-start">
          <h2 className="text-2xl font-bold uppercase tracking-[0.25em] text-[var(--fg)] xs:text-3xl">
            {title}
          </h2>
          <span className="h-px flex-1 bg-[var(--neon-border)]" />
        </div>
      )}
      <div className="w-full flex-1 flex flex-col">
        {children}
      </div>
    </section>
  )
}
