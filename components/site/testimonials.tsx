import { Quote } from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const TESTIMONIALS = [
  { name: 'Parents', role: 'An invitation to share', quote: 'Tell us what mattered most when arranging lessons for your family. We’ll publish your words only after you approve them.', initials: 'P' },
  { name: 'Students', role: 'An invitation to share', quote: 'Share which subjects you are working on and what helps you feel ready to learn. Your perspective will appear here only with your permission.', initials: 'S' },
  { name: 'Tutors', role: 'An invitation to share', quote: 'Let families know what you value about clear communication and thoughtful lesson planning. We’ll ask before publishing any comment.', initials: 'T' },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Family feedback"
          title="A space for genuine learning stories"
          description="Parents, students and tutors can share their perspective here. We’ll ask for permission before publishing any feedback."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal
              key={t.name}
              delay={(i % 3) * 100}
              className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5"
            >
              <Quote className="size-8 text-gold" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">“{t.quote}”</p>
              <p className="mt-5 text-xs font-medium text-muted-foreground">
                Shared only with the contributor’s approval
              </p>
              <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                <span className="flex size-11 items-center justify-center rounded-full bg-brand font-semibold text-brand-foreground">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
