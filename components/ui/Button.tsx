'use client'

import { type ButtonHTMLAttributes, forwardRef } from 'react'

const glow = 'hover:shadow-[0_0_20px_4px_var(--neon-glow)]'

const variants = {
  primary: `border-transparent bg-[var(--accent)] text-[var(--bg)] hover:bg-[var(--accent-hover)] ${glow}`,
  secondary: `border-[var(--neon-border)] bg-[var(--accent-dim)] text-[var(--neon)] hover:border-[var(--accent)] ${glow}`,
  ghost: `border-transparent text-[var(--muted)] hover:bg-[var(--accent-dim)] hover:text-[var(--neon)] ${glow}`,
  icon: `border-[var(--neon-border)] bg-[var(--accent-dim)] text-[var(--neon)] hover:border-[var(--accent)] ${glow}`,
} as const

const sizes = {
  sm: 'h-8 px-inset text-[11px]',
  md: 'h-9 px-4 text-xs',
  lg: 'h-10 px-5 text-sm',
  icon: 'h-9 w-9 text-sm',
} as const

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', ...props }, ref) => (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center gap-inline rounded-md border font-medium uppercase tracking-wider backdrop-blur-sm transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  ),
)

Button.displayName = 'Button'
