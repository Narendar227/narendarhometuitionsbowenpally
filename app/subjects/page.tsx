import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Curriculum } from '@/components/site/curriculum'

export const metadata: Metadata = {
  title: 'Subjects',
  description:
    'Explore home tuition by subject and school stage. Tell us the student’s class, board and learning priorities to discuss a suitable tutor.'
}

export default function SubjectsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Subjects"
        title="Subjects and school stages"
        description="From core school subjects to higher-study support, share what the learner is working on and we’ll discuss the next step."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Subjects' },
        ]}
      />
      <Curriculum />
    </PageShell>
  )
}
