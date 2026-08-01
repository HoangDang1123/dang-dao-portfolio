'use client'

import { useLanguage } from '@/hooks/useLanguage'

interface ScrollIndicatorProps {
  href: string
}

export function ScrollIndicator({ href }: ScrollIndicatorProps) {
  const { t } = useLanguage()
  return (
    <a
      type="button"
      href={`#${href}`}
      className="flex flex-col items-center w-full mt-12 gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity duration-300 border-none bg-transparent outline-none focus:outline-none focus:opacity-100"
    >
      <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 dark:text-slate-500">
        {t('ui.scroll')}
      </span>
      <span className="w-6 h-10 rounded-full border-2 border-slate-300 dark:border-slate-700 flex items-start justify-center p-1.5">
        <span className="w-1 h-2 rounded-full bg-teal-500 dark:bg-teal-400 animate-bounce" />
      </span>
    </a>
  )
}
