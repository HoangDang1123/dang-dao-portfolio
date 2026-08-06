'use client'

import Image from 'next/image'
import { useLanguage } from '@/hooks/useLanguage'
import { Tooltip } from '../ui/Tooltip'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-[var(--neon-border)] bg-[var(--bg)]/70 transition-colors duration-300 pt-footer pb-12">
      <div className="mx-auto flex w-full max-w-[120rem] flex-col items-center justify-between gap-6 px-gutter xs:px-gutter-xs sm:flex-row sm:px-gutter-sm md:px-gutter-md lg:px-gutter-lg xl:px-gutter-xl">

        <Tooltip content={t('tooltip.footer_logo')} side="top">
          <button className="flex cursor-pointer items-center gap-2 border-none bg-transparent text-left outline-none focus:text-[var(--neon)]" type="button">
            <Image
              src="/portrait-logo.svg"
              alt="Dang Dao portrait"
              width={28}
              height={28}
              className="h-7 w-7 shrink-0"
            />
            <span className="font-display text-xs font-semibold uppercase tracking-tight text-[var(--muted)]">
              Hoang Dang Dao
            </span>
          </button>
        </Tooltip>

        <p className="text-center font-mono text-[10px] text-[var(--muted)] sm:text-xs">
          {t('footer.text')} © 2026. All rights reserved.
        </p>

      </div>
    </footer >
  )
}
