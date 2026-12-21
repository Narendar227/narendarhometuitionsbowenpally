import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { MapSection } from '@/components/site/map-section'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Narendar Home Tuitions in Bowenpally to discuss private tutors, subject-wise tuition, school classes and current availability for your family.'
}

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Tell us what learning support you need"
        description="Share the student’s class, subjects and preferred schedule on WhatsApp or through the enquiry form to discuss home tutoring in Bowenpally."
        breadcrumbItems={[{ label: 'Contact Us' }]}
      />
      <MapSection />
    </PageShell>
  )
}
