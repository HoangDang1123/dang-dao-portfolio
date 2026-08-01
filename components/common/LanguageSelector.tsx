'use client'

import { useRef, useState } from 'react'
import { LANGUAGES } from '@/contexts/LanguageContext'
import { useLanguage } from '@/hooks/useLanguage'
import { useClickOutside } from '@/hooks/useClickOutside'
import { Button } from '@/components/ui/Button'

export function LanguageSelector() {
  const { lang, setLang } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const current = LANGUAGES.find((l) => l.code === lang)

  useClickOutside(ref, () => setOpen(false))

  return (
    <div ref={ref} className="relative">
      <Button
        variant="icon"
        onClick={() => setOpen(!open)}
        title={current?.name ?? lang.toUpperCase()}
      >
        {current?.label ?? lang.toUpperCase()}
      </Button>

      {open && (
        <div className="absolute right-0 top-11 z-50 max-h-60 w-40 overflow-y-auto rounded-md border border-[var(--neon-border)] bg-[var(--card)] py-tight shadow-lg shadow-[var(--neon-glow)]/10 backdrop-blur-sm">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code as typeof lang); setOpen(false) }}
               className={`flex w-full items-center gap-inline px-inset py-1.5 text-xs transition-all duration-200 ${
                lang === l.code
                  ? 'bg-[var(--accent-dim)] text-[var(--neon)]'
                  : 'text-[var(--muted)] hover:bg-[var(--accent-dim)] hover:text-[var(--fg)] hover:shadow-[0_0_12px_2px_var(--neon-glow)]'
              }`}
            >
              <span className="w-6 font-bold uppercase tracking-wider">{l.label}</span>
              <span className="truncate text-[10px] opacity-70">{l.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
