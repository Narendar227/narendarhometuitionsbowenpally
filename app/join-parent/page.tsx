import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { JoinParentForm } from '@/components/site/join-parent-form'

export const metadata: Metadata = {
  title: 'Join as Parent',
  description:
    'Tell Narendar Home Tuitions about your child’s class, subjects and schedule to discuss private tutor availability in Bowenpally and nearby areas.'
}

export default function JoinParentPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Join as Parent"
        title="Find a home tutor for your learner"
        description="Tell us the learner’s grade, subjects, locality and ideal lesson times. We’ll review your enquiry and discuss the next steps together."
        breadcrumbItems={[{ label: 'Join as Parent' }]}
      />
      <section className="bg-secondary/40 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <JoinParentForm />
        </div>
      </section>
    </PageShell>
  )
}
