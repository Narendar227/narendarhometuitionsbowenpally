import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { WhyChooseUs } from '@/components/site/why-choose-us'

export const metadata: Metadata = {
  title: 'Why Choose Us',
  description:
    'Explore how one-to-one home tutoring can support school learning in Bowenpally, from subject-focused lessons to a schedule discussed around family needs.',
}

export default function WhyChooseUsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Why Choose Us"
        title="A home-tuition approach shaped around the learner"
        description="Start with the student’s subjects, syllabus and goals. We’ll talk through tutor availability and the kind of one-to-one support that may fit."
        breadcrumbItems={[{ label: 'Why Choose Us' }]}
      />
      <WhyChooseUs />
    </PageShell>
  )
}
