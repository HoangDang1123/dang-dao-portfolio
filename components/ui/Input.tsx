'use client'

import { type InputHTMLAttributes, forwardRef } from 'react'

const glow = 'transition-all duration-300 hover:shadow-[0_0_20px_4px_var(--neon-glow)] focus:shadow-[0_0_24px_6px_var(--neon-glow)]'

const variants = {
  primary: `border-[var(--neon-border)] bg-[var(--accent-dim)] hover:border-[var(--accent)] focus:border-[var(--accent)] focus:outline-none ${glow}`,
  ghost: `border-transparent bg-transparent hover:border-[var(--neon-border)] focus:border-[var(--accent)] focus:outline-none ${glow}`,
  outline: `border-[var(--neon-border)] bg-transparent hover:border-[var(--accent)] focus:border-[var(--accent)] focus:outline-none ${glow}`,
} as const

const inputBase = 'h-9 rounded-md border px-inset text-xs text-[var(--fg)] placeholder:text-[var(--muted)] backdrop-blur-sm'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  variant?: keyof typeof variants
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, variant = 'primary', className = '', id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-[11px] font-medium uppercase tracking-widest text-[var(--muted)]"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`${inputBase} ${variants[variant]} ${className}`}
          {...props}
        />
      </div>
    )
  },
)

Input.displayName = 'Input'
