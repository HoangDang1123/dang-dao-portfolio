'use client'

import { type SelectHTMLAttributes, forwardRef } from 'react'

const glow = 'transition-all duration-300 hover:shadow-[0_0_20px_4px_var(--neon-glow)] focus:shadow-[0_0_24px_6px_var(--neon-glow)]'

const variants = {
  primary: `border-[var(--neon-border)] bg-[var(--accent-dim)] hover:border-[var(--accent)] focus:border-[var(--accent)] focus:outline-none ${glow}`,
  ghost: `border-transparent bg-transparent hover:border-[var(--neon-border)] focus:border-[var(--accent)] focus:outline-none ${glow}`,
  outline: `border-[var(--neon-border)] bg-transparent hover:border-[var(--accent)] focus:border-[var(--accent)] focus:outline-none ${glow}`,
} as const

const selectBase = 'h-9 rounded-md border px-inset text-xs text-[var(--fg)] backdrop-blur-sm'

interface SelectOption {
  value: string
  label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  options: SelectOption[]
  placeholder?: string
  variant?: keyof typeof variants
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, placeholder, variant = 'primary', className = '', id, ...props }, ref) => {
    const selectId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="text-[11px] font-medium uppercase tracking-widest text-[var(--muted)]"
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={`${selectBase} ${variants[variant]} ${className}`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    )
  },
)

Select.displayName = 'Select'
