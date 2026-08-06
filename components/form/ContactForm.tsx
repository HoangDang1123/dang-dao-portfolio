'use client'

import { useState } from 'react'
import { FormField } from './FormField'
import { useLanguage } from '@/hooks/useLanguage'
import { CircleCheckBigIcon, LoaderCircleIcon, SendHorizonalIcon } from 'lucide-react'
import { Button } from '../ui'
import { Tooltip } from '../ui/Tooltip'

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export function ContactForm() {
  const { t } = useLanguage()
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const validate = (): string | null => {
    if (!form.name) return 'Name is required'
    if (!form.email) return 'Email is required'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return 'Valid email is required'
    if (!form.subject) return 'Subject is required'
    if (!form.message) return 'Message is required'
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(false)

    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }

    setSending(true)
    try {
      // TODO: Integrate with API
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSuccess(true)
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setError(t('contact.form.error'))
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex h-full flex-col">
      <div className="flex-1 space-y-[0.8rem]">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <FormField
            label={t('contact.form.name')}
            name="name"
            value={form.name}
            onChange={handleChange}
            error={error && !form.name ? t('contact.form.name') : undefined}
          />
          <FormField
            label={t('contact.form.email')}
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            error={error && !form.email ? t('contact.form.email') : undefined}
          />
        </div>

        <FormField
          label={t('contact.form.subject')}
          name="subject"
          value={form.subject}
          onChange={handleChange}
          error={error && !form.subject ? t('contact.form.subject') : undefined}
        />

        <FormField
          label={t('contact.form.message')}
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          error={error && !form.message ? t('contact.form.message') : undefined}
        />
      </div>

      <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
        <Tooltip content={t('tooltip.send_message')} side="top">
          <Button
            type="submit"
            disabled={sending}
            className="flex px-6 py-3 active:translate-y-0 disabled:pointer-events-none disabled:opacity-50"
          >
            <span>{sending ? t('contact.form.sending') : t('contact.form.send')}</span>
            <span>
              {sending ? (
                <span className="flex items-center gap-0.5">
                  <span className="animate-bounce [animation-delay:0ms]">.</span>
                  <span className="animate-bounce [animation-delay:200ms]">.</span>
                  <span className="animate-bounce [animation-delay:400ms]">.</span>
                </span>
              ) : (
                <SendHorizonalIcon size={16} />
              )}
            </span>
          </Button>
        </Tooltip>

        {success && (
          <div className="flex w-full items-center gap-2 rounded-xl border border-[var(--neon-border)] bg-[var(--accent-dim)] p-3 text-xs font-medium text-[var(--accent)] sm:w-auto">
            <span className="material-icons text-sm"><CircleCheckBigIcon size={16} /></span>
            <span>{t('contact.form.success')}</span>
          </div>
        )}
      </div>
    </form>
  )
}
