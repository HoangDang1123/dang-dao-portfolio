'use client'

import { Section } from '@/components/ui/Section'
import { ContactForm, ContactInfoCard } from '@/components/form'
import { EmailIcon, LinkedInIcon, GitHubIcon } from '@/components/icons'
import { useLanguage } from '@/hooks/useLanguage'
import { Tooltip } from '@/components/ui/Tooltip'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <Section id="contact" title={t('section.contact.title')}>
      <div className="mx-auto">
        <div className="mb-4 flex items-center gap-4">
          <h2 className="font-display font-bold tracking-tight text-[var(--fg)] sm:text-xl">
            {t('contact.title')}
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-[var(--neon)]/30 to-transparent" />
        </div>

        <p className="mb-16 font-sans text-sm text-[var(--muted)] sm:text-sm">
          {t('contact.subtitle')}
        </p>

        <div className="grid grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-20 xl:px-60">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div>
              <h3 className="mb-3 font-display text-lg font-bold text-[var(--fg)]">
                {t('contact.info.title')}
              </h3>
              <p className="max-w-[30rem] font-sans text-sm leading-relaxed text-[var(--muted)]">
                {t('contact.info.text')}
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <Tooltip content={t('tooltip.contact_email')} side="right">
                <ContactInfoCard
                  icon={<EmailIcon className="h-5 w-5" />}
                  label={t('contact.info.email')}
                  value="dangdao.working1123@gmail.com"
                  href="mailto:dangdao.working1123@gmail.com"
                />
              </Tooltip>
              <Tooltip content={t('tooltip.contact_linkedin')} side="right">
                <ContactInfoCard
                  icon={<LinkedInIcon className="h-5 w-5" />}
                  label={t('contact.info.linkedin')}
                  value="linkedin.com/in/dang-dao"
                  href="https://www.linkedin.com/in/dang-dao"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              </Tooltip>
              <Tooltip content={t('tooltip.contact_github')} side="right">
                <ContactInfoCard
                  icon={<GitHubIcon className="h-5 w-5" />}
                  label={t('contact.info.github')}
                  value="https://github.com/HoangDang1123"
                  href="https://github.com/HoangDang1123"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              </Tooltip>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </Section>
  )
}
