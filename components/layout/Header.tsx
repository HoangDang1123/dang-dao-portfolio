'use client'

import Image from 'next/image'
import NextLink from 'next/link'
import { ThemeSelector } from '../common/ThemeSelector'
import { LanguageSelector } from '../common/LanguageSelector'
import { Link } from '../ui/Link'
import { useLanguage } from '@/hooks/useLanguage'

const NAV_ITEMS = ['about', 'experience', 'projects', 'skills', 'contact'] as const

export function Header() {
    const { t } = useLanguage()

    const scrollToTop = (e: React.MouseEvent) => {
        e.preventDefault()
        const container = document.querySelector('.scroll-container')
        if (container) {
            container.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-[var(--bg)]/70 backdrop-blur-md transition-colors duration-300">
            <div className="mx-auto flex h-header max-w-full items-center justify-between px-page">
                <NextLink
                    href="/"
                    onClick={scrollToTop}
                    className="group flex items-center gap-inline text-md transition-all duration-200 hover:drop-shadow-[0_0_8px_var(--neon-glow)]"
                >
                    <Image
                        src="/portrait-logo.svg"
                        alt="Dang Dao portrait"
                        width={32}
                        height={32}
                        priority
                        className="h-8 w-8 shrink-0"
                    />
                    <span className="font-bold tracking-wider text-[var(--fg)] transition-colors duration-200 group-hover:text-[var(--neon)]">
                        {t('site.logo')}
                    </span>
                    <span className="hidden text-[var(--muted)] sm:inline">&#x27A4;</span>
                </NextLink>

                <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-tight md:flex">
                    {NAV_ITEMS.map((item, i) => (
                        <Link
                            key={item}
                            href={`#${item}`}
                            variant="nav"
                            size="md"
                        >
                            {t(`nav.${item}`)}
                            {i < NAV_ITEMS.length - 1 && (
                                <span className="ml-inline text-[var(--neon-border)]">·</span>
                            )}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-tight">
                    <ThemeSelector />
                    <LanguageSelector />
                </div>
            </div>
        </header>
    )
}
