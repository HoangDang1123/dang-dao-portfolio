'use client'

import type { ReactNode } from 'react'

interface ContactInfoCardProps {
  icon: ReactNode
  label: string
  value: string
  href: string
  target?: string
  rel?: string
}

const glow = 'transition-all duration-300 hover:shadow-[0_0_20px_4px(var(--neon-glow))]'

export function ContactInfoCard({ icon, label, value, href, target, rel }: ContactInfoCardProps) {
  const externalProps = target ? { target, rel } : {}

  return (
    <a
      href={href}
      {...externalProps}
      className={`group flex min-w-0 w-full max-w-[30rem] items-center gap-4 rounded-xl border border-[var(--neon-border)] bg-[var(--card)] p-4 shadow-sm backdrop-blur-sm transition-all hover:border-[var(--accent)] ${glow}`}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--neon-border)] bg-[var(--accent-dim)] text-[var(--accent)]">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <span className="mb-0.5 block font-mono text-[9px] uppercase tracking-wider text-[var(--muted)]">
          {label}
        </span>
        <span className="block truncate font-display text-sm font-medium text-[var(--fg)] transition-colors group-hover:text-[var(--neon)]">
          {value}
        </span>
      </div>
    </a>
  )
}
