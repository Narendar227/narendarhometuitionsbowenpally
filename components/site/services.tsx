import {
  BookOpenCheck,
  GraduationCap,
  Home,
  PencilRuler,
  TrendingUp,
  UserRound,
} from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const SERVICES = [
  {
    icon: Home,
    title: 'One-to-one home tuition',
    desc: 'Learn in the comfort of home with focused lessons shaped around the student’s class, subjects and pace.'
  },
  {
    icon: UserRound,
    title: 'Subject-focused guidance',
    desc: 'Discuss the subjects that need attention and explore a tutor whose teaching experience fits the student’s requirements.'
  },
  {
    icon: GraduationCap,
    title: 'Individual learning support',
    desc: 'One learner and one tutor create space to ask questions, revisit tricky ideas and build confidence step by step.'
  },
  {
    icon: BookOpenCheck,
    title: 'Board and exam preparation',
    desc: 'Plan revision around the student’s syllabus, strengthen key topics and practise the formats used by their board.'
  },
  {
    icon: PencilRuler,
    title: 'Concepts, explained clearly',
    desc: 'Work through challenging ideas with guided examples, questions and practice that reinforces classroom learning.'
  },
  {
    icon: TrendingUp,
    title: 'Support where it is needed',
    desc: 'Focus sessions on topics the student finds difficult, while keeping their strengths and wider study goals in view.'
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Practical support for every learning goal"
          description="From steady subject support to focused exam revision, explore home tutoring shaped around the student’s needs and school curriculum."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <ScrollReveal
              key={service.title}
              delay={(i % 3) * 100}
              className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5"
            >
              <span
                className="absolute right-5 top-5 font-serif text-5xl font-semibold text-secondary transition-colors group-hover:text-gold/20"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="mb-5 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand/80 text-brand-foreground shadow-lg shadow-brand/20">
                <service.icon className="size-7" />
              </span>
              <h3 className="mb-2 text-xl font-semibold text-brand">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
