'use client'

import { ReactElement, useRef, useState } from 'react'
import { useTheme } from '@/hooks/useTheme'
import { useLanguage } from '@/hooks/useLanguage'
import { useClickOutside } from '@/hooks/useClickOutside'
import { Button } from '@/components/ui/Button'
import { MonitorIcon, MoonIcon, SunIcon } from 'lucide-react'

const ICONS = {
  light: <SunIcon size={16} />,
  dark: <MoonIcon size={16} />,
  system: <MonitorIcon size={16} />,
} as const;

const OPTIONS: { value: 'light' | 'dark' | 'system'; icon: ReactElement<any, any> }[] = [
  { value: 'light', icon: <SunIcon size={16} /> },
  { value: 'dark', icon: <MoonIcon size={16} /> },
  { value: 'system', icon: <MonitorIcon size={16} /> },
]

export function ThemeSelector() {
  const { theme, setTheme } = useTheme()
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useClickOutside(ref, () => setOpen(false))

  return (
    <div ref={ref} className="relative">
      <Button
        variant="icon"
        onClick={() => setOpen(!open)}
        title={t('theme.label')}
      >
        {ICONS[theme]}
      </Button>

      {open && (
        <div className="absolute right-0 top-11 z-50 w-28 overflow-hidden rounded-md border border-[var(--neon-border)] bg-[var(--card)] py-tight shadow-lg shadow-[var(--neon-glow)]/10 backdrop-blur-sm">
          {OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { setTheme(opt.value); setOpen(false) }}
              className={`flex w-full items-center gap-2.5 px-inset py-1.5 text-xs transition-all duration-200 ${theme === opt.value
                ? 'bg-[var(--accent-dim)] text-[var(--neon)]'
                : 'text-[var(--muted)] hover:bg-[var(--accent-dim)] hover:text-[var(--fg)] hover:shadow-[0_0_12px_2px_var(--neon-glow)]'
                }`}
            >
              <span className="w-4 text-center">{opt.icon}</span>
              <span>{t(`theme.${opt.value}`)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
