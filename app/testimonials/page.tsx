import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Testimonials } from '@/components/site/testimonials'

export const metadata: Metadata = {
  title: 'Family Feedback',
  description:
    'How Narendar Home Tuitions invites parents, students and tutors to share feedback in Bowenpally—with publication only by permission.'
}

export default function TestimonialsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Family feedback"
        title="Family feedback, shared with permission"
        description="We’ll feature a parent, student or tutor perspective here once they’ve agreed to share it. Each story should reflect a real experience."
        breadcrumbItems={[{ label: 'Family feedback' }]}
      />
      <Testimonials />
    </PageShell>
  )
}
