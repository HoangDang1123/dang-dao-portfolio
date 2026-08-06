'use client'

import { useLanguage } from '@/hooks/useLanguage'
import { Tooltip } from '../ui/Tooltip'

interface ScrollIndicatorProps {
  href: string
}

export function ScrollIndicator({ href }: ScrollIndicatorProps) {
  const { t } = useLanguage()
  return (
    <Tooltip content={t('tooltip.scroll_down')} side="top" className='w-full'>
      <a
        type="button"
        href={`#${href}`}
        className="flex flex-col items-center w-full mt-8 gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity duration-300 border-none bg-transparent outline-none focus:outline-none focus:opacity-100"
      >
        <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {t('ui.scroll')}
        </span>
        <span className="w-5 h-8 rounded-xl border-2 border-slate-300 dark:border-slate-700 flex items-start justify-center p-1.5">
          <span className="w-1 h-1 bg-teal-500 dark:bg-teal-400 animate-bounce" />
        </span>
      </a>
    </Tooltip>
  )
}
