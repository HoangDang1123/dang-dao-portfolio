'use client'

import { type InputHTMLAttributes, type TextareaHTMLAttributes, useId } from 'react'

interface FormFieldShared {
  label: string
  error?: string
}

type AsInput = FormFieldShared & InputHTMLAttributes<HTMLInputElement> & { rows?: never }
type AsTextarea = FormFieldShared & TextareaHTMLAttributes<HTMLTextAreaElement> & { rows: number }

type FormFieldProps = AsInput | AsTextarea

const glow = 'transition-all duration-300 hover:shadow-[0_0_20px_4px_var(--neon-glow)] focus:shadow-[0_0_24px_6px_var(--neon-glow)]'

const fieldBase =
  'w-full rounded-xl border bg-[var(--accent-dim)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--muted)] backdrop-blur-sm transition-all focus:outline-none'
const fieldError = 'border-red-500'
const fieldNormal = `border-[var(--neon-border)] hover:border-[var(--accent)] focus:border-[var(--accent)] ${glow}`

export function FormField(props: FormFieldProps) {
  const { label, error, ...rest } = props
  const autoId = useId()
  const id = (rest as Record<string, unknown>).id as string | undefined ?? autoId

  const className = `${fieldBase} ${error ? fieldError : fieldNormal} ${(rest as Record<string, string>).className ?? ''}`

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-display text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
      >
        {label}
      </label>

      {'rows' in rest ? (
        <textarea id={id} className={`${className} resize-none`} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input id={id} className={className} {...(rest as InputHTMLAttributes<HTMLInputElement>)} />
      )}

      <div className="mt-1 h-5">
        {error && (
          <span className="font-mono text-xs text-red-500">{error}</span>
        )}
      </div>
    </div>
  )
}
