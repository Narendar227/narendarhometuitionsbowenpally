'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { WHATSAPP_URL } from './site-data'

export function FloatingButtons() {
  const [formVisible, setFormVisible] = useState(false)

  useEffect(() => {
    const forms = Array.from(document.querySelectorAll('form'))
    if (!forms.length) return

    const media = window.matchMedia('(max-width: 767px)')
    const updateVisibility = () => {
      const formInView = forms.some((form) => {
        const bounds = form.getBoundingClientRect()
        return bounds.bottom > 0 && bounds.top < window.innerHeight
      })
      setFormVisible(media.matches && formInView)
    }
    const observer = new IntersectionObserver(updateVisibility, { threshold: 0 })
    forms.forEach((form) => observer.observe(form))
    media.addEventListener('change', updateVisibility)
    updateVisibility()

    return () => {
      observer.disconnect()
      media.removeEventListener('change', updateVisibility)
    }
  }, [])

  return (
    <div
      className={cn(
        'fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6',
        formVisible && 'max-md:hidden',
      )}
    >
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt=""
          width="28"
          height="28"
          aria-hidden="true"
          className="size-8 rounded-full bg-white p-0.5"
        />
      </a>
    </div>
  )
}
