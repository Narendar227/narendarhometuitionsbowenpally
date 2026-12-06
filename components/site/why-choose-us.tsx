import {
  Award,
  BadgeCheck,
  BrainCircuit,
  CalendarClock,
  ClipboardCheck,
  IndianRupee,
  UserRound,
  Users,
} from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const FEATURES = [
  {
    icon: Award,
    title: 'A thoughtful tutor match',
    desc: 'Share the student’s class, subjects and learning goals so we can discuss an appropriate tutor profile.'
  },
  {
    icon: BadgeCheck,
    title: 'Clear conversations',
    desc: 'Talk through the teaching requirement, schedule and expectations before deciding how to proceed.'
  },
  {
    icon: UserRound,
    title: 'One learner at a time',
    desc: 'Individual lessons leave space to ask questions and revisit topics without the pace of a group class.'
  },
  {
    icon: CalendarClock,
    title: 'A routine that works',
    desc: 'Share your preferred days and times so tuition can be planned around the family’s regular commitments.'
  },
  {
    icon: IndianRupee,
    title: 'Discuss fees upfront',
    desc: 'Include your expected monthly budget in the enquiry and discuss fees before tuition begins.'
  },
  {
    icon: BrainCircuit,
    title: 'Learn beyond memorising',
    desc: 'Build understanding through clear explanations, worked examples and practice with key ideas.'
  },
  {
    icon: ClipboardCheck,
    title: 'Keep goals in view',
    desc: 'Talk with the tutor about what the student is practising and which topics may need another look.',
  },
  {
    icon: Users,
    title: 'Lessons with a clear focus',
    desc: 'Use the learner’s syllabus, questions and priorities to guide what each session covers.',
  }
]

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="scroll-mt-20 bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A more personal way to learn"
          description="At-home lessons make it easier to focus on the student’s questions, curriculum and day-to-day learning needs."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <ScrollReveal
              key={feature.title}
              delay={(i % 4) * 80}
              className="group h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-brand/5"
            >
              <span className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <feature.icon className="size-6" />
              </span>
              <h3 className="mb-1.5 text-lg font-semibold text-brand">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
