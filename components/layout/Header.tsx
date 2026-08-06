'use client'

import Image from 'next/image'
import NextLink from 'next/link'
import { useState, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { ThemeSelector } from '../common/ThemeSelector'
import { LanguageSelector } from '../common/LanguageSelector'
import { Link } from '../ui/Link'
import { Tooltip } from '../ui/Tooltip'
import { useLanguage } from '@/hooks/useLanguage'
import { useClickOutside } from '@/hooks/useClickOutside'

const NAV_ITEMS = ['about', 'experience', 'projects', 'skills', 'contact'] as const

export function Header() {
    const { t } = useLanguage()
    const [menuOpen, setMenuOpen] = useState(false)
    const menuRef = useRef<HTMLDivElement>(null)

    useClickOutside(menuRef, () => setMenuOpen(false))

    const scrollToTop = (e: React.MouseEvent) => {
        e.preventDefault()
        const container = document.querySelector('.scroll-container')
        if (container) {
            container.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-[var(--bg)]/70 backdrop-blur-md transition-colors duration-300">
            <div className="mx-auto flex h-header w-full max-w-[120rem] items-center justify-between px-gutter xs:px-gutter-xs sm:px-gutter-sm md:px-gutter-md lg:px-gutter-lg xl:px-gutter-xl">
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
                        <Tooltip key={item} content={t(`tooltip.nav_${item}`)} side="bottom">
                            <Link
                                href={`#${item}`}
                                variant="nav"
                                size="md"
                            >
                                {t(`nav.${item}`)}
                                {i < NAV_ITEMS.length - 1 && (
                                    <span className="ml-inline text-[var(--neon-border)]">·</span>
                                )}
                            </Link>
                        </Tooltip>
                    ))}
                </nav>

                <div className="flex items-center gap-tight">
                    <Tooltip content={t('tooltip.theme')} side="bottom">
                        <ThemeSelector />
                    </Tooltip>
                    <Tooltip content={t('tooltip.language')} side="bottom">
                        <LanguageSelector />
                    </Tooltip>
                    <div ref={menuRef} className="relative md:hidden">
                        <Tooltip content={t('tooltip.mobile_menu')} side="bottom">
                            <button
                                type="button"
                                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                                aria-expanded={menuOpen}
                                aria-controls="mobile-nav"
                                onClick={() => setMenuOpen((v) => !v)}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--neon-border)] bg-[var(--accent-dim)] text-[var(--neon)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--accent)] hover:shadow-[0_0_20px_4px_var(--neon-glow)]"
                            >
                                {menuOpen ? <X size={18} /> : <Menu size={18} />}
                            </button>
                        </Tooltip>

                        {menuOpen && (
                            <nav
                                id="mobile-nav"
                                className="absolute right-0 top-11 z-50 w-52 overflow-hidden rounded-md border border-[var(--neon-border)] bg-[var(--card)] py-tight shadow-lg shadow-[var(--neon-glow)]/10 backdrop-blur-md"
                            >
                                {NAV_ITEMS.map((item) => (
                                    <Link
                                        key={item}
                                        href={`#${item}`}
                                        variant="nav"
                                        size="md"
                                        className="block w-full px-inset py-2.5 transition-all duration-200 hover:bg-[var(--accent-dim)] hover:text-[var(--neon)]"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        {t(`nav.${item}`)}
                                    </Link>
                                ))}
                            </nav>
                        )}
                    </div>
                </div>
            </div>
        </header>
    )
}
