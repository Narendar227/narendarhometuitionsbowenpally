'use client'

import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const FAQS = [
  { q: 'How do I enquire about a home tutor?', a: 'Use the parent enquiry form or contact us by phone or WhatsApp. Include the student’s class, subjects, locality and a convenient time to talk so we can understand what you’re looking for.' },
  { q: 'Which school subjects can I ask about?', a: 'You can enquire about mathematics, sciences, languages, social studies, commerce and other subjects listed on our subjects page. Let us know the learner’s grade and priorities; we’ll confirm what support is available.' },
  { q: 'Can you help with CBSE, ICSE or Telangana State Board?', a: 'Yes, share the student’s board and current syllabus when you get in touch. We’ll discuss the requirement and whether a tutor with relevant subject and curriculum experience is available.' },
  { q: 'Do you serve Old Bowenpally and Balanagar?', a: 'We hear from families in Old Bowenpally, Balanagar, Ferozguda, Hasmathpet and surrounding neighbourhoods. Contact us with your exact locality and we’ll check current availability.' },
  { q: 'What information should I share about the student?', a: 'A class or grade, the subjects they’re studying, topics where they want extra help, and preferred lesson times are a useful starting point. You can add any other learning goals in your message.' },
  { q: 'How are tutors considered for a request?', a: 'We discuss the student’s curriculum, subjects, schedule and location first. Those details help us look for a tutor whose teaching background and availability may suit the enquiry.' },
  { q: 'Can lessons be arranged around our schedule?', a: 'Share the days and times that work for your family. Lesson timing depends on the tutor’s availability, so we’ll discuss a schedule before anything is confirmed.' },
  { q: 'How can I reach Narendar Home Tuitions?', a: 'Call or message us using the contact details on this site, or send the parent enquiry form. Include your preferred callback time if you’d like us to follow up by phone.' },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
      >
        <span className="text-base font-semibold text-brand">{q}</span>
        <span
          className={cn(
            'inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors',
            open ? 'bg-brand text-brand-foreground' : 'bg-secondary text-brand',
          )}
        >
          {open ? <Minus className="size-4" /> : <Plus className="size-4" />}
        </span>
      </button>
      <div
        className={cn(
          'grid transition-all duration-300 ease-out',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{a}</p>
        </div>
      </div>
    </div>
  )
}

export function Faq() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <section id="faq" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Helpful details on tutor enquiries, subjects, boards and arranging lessons at home."
          className="mx-auto"
        />

        <div className="mt-12 flex flex-col gap-4">
          {FAQS.map((faq, i) => (
            <ScrollReveal key={faq.q} delay={(i % 4) * 60}>
              <FaqItem q={faq.q} a={faq.a} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
