import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Services } from '@/components/site/services'
import { HowItWorks } from '@/components/site/how-it-works'

export const metadata: Metadata = {
  title: 'Home Tuition Services',
  description:
    'Explore home tuition options in Bowenpally, from subject-focused lessons and homework support to revision for school assessments.'
}

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title="One-to-one support for school learning"
        description="Discuss the student’s class, subjects and goals with us. We’ll help you explore a home-tuition arrangement that fits."
        breadcrumbItems={[{ label: 'Services' }]}
      />
      <Services />
      <HowItWorks />
    </PageShell>
  )
}
