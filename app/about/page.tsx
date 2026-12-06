import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { About } from '@/components/site/about'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Get to know Narendar Home Tuitions in Bowenpally, Hyderabad: a local home tuition service for families seeking one-to-one academic support.'
}

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title="A local approach to learning at home"
        description="Narendar Home Tuitions helps families in Bowenpally explore one-to-one support that fits a student’s subjects, class and routine."
        breadcrumbItems={[{ label: 'About Us' }]}
      />
      <About />
    </PageShell>
  )
}
