'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const container = document.querySelector('.scroll-container')
    if (!container) return

    const onScroll = () => {
      setVisible(container.scrollTop > 400)
    }

    onScroll()
    container.addEventListener('scroll', onScroll, { passive: true })
    return () => container.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    document.querySelector('.scroll-container')?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={scrollToTop}
      className={`fixed bottom-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-md border border-[var(--neon-border)] bg-[var(--card)] text-[var(--neon)] shadow-lg shadow-[var(--neon-glow)]/10 backdrop-blur-sm transition-all duration-300 hover:border-[var(--accent)] hover:shadow-[0_0_20px_4px_var(--neon-glow)] sm:bottom-6 sm:right-6 ${visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'}`}
    >
      <ArrowUp size={18} />
    </button>
  )
}
