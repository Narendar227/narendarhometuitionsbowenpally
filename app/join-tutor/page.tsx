import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { JoinTutorForm } from '@/components/site/join-tutor-form'

export const metadata: Metadata = {
  title: 'Join as Tutor',
  description:
    'Tell us about your teaching subjects, experience and preferred areas using the tutor enquiry form for Narendar Home Tuitions.'
}

export default function JoinTutorPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Join as Tutor"
        title="Share your tutor profile"
        description="Tell us about your qualifications, subjects and availability. Your details will open in WhatsApp so you can send your enquiry to our team."
        breadcrumbItems={[{ label: 'Join as Tutor' }]}
      />
      <section className="bg-secondary/40 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <JoinTutorForm />
        </div>
      </section>
    </PageShell>
  )
}
