'use client'

import { type AnchorHTMLAttributes, forwardRef } from 'react'

const variants = {
    primary:
        'text-[var(--accent)] underline decoration-[var(--accent-dim)] underline-offset-2 transition-all duration-200 hover:text-[var(--accent-hover)] hover:decoration-[var(--accent)] hover:drop-shadow-[0_0_20px_var(--neon-glow)]',
    muted:
        'text-[var(--muted)] underline decoration-transparent underline-offset-2 transition-all duration-200 hover:text-[var(--neon)] hover:decoration-[var(--neon-border)] hover:drop-shadow-[0_0_20px_var(--neon-glow)]',
    nav: 'uppercase tracking-[0.15em] text-[var(--muted)] transition-all duration-200 hover:text-[var(--neon)] hover:drop-shadow-[0_0_20px_var(--neon-glow)]',
    button:
        'inline-flex items-center justify-center gap-2 rounded-md border border-[var(--neon-border)] bg-[var(--accent-dim)] px-4 text-xs font-medium uppercase tracking-wider text-[var(--neon)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--accent)] hover:shadow-[0_0_20px_4px_var(--neon-glow)]',
    icon: 'border-[var(--neon-border)] bg-[var(--accent-dim)] text-[var(--neon)] inline-flex h-9 w-9 items-center justify-center rounded-md text-sm backdrop-blur-sm transition-all duration-300 hover:border-[var(--accent)] hover:shadow-[0_0_20px_4px_var(--neon-glow)]',
} as const

const sizes = {
    sm: 'text-[11px]',
    md: 'text-xs',
    lg: 'text-sm',
} as const

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    variant?: keyof typeof variants
    size?: keyof typeof sizes
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
    ({ variant = 'primary', size = 'md', className = '', ...props }, ref) => (
        <a
            ref={ref}
            className={`${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        />
    ),
)

Link.displayName = 'Link'
