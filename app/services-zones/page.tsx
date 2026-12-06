import { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Areas } from '@/components/site/areas'

export const metadata: Metadata = {
  title: 'Home Tuition Areas in Bowenpally',
  description:
    'Check current home-tutor availability in Bowenpally, Old Bowenpally, Ferozguda, Balanagar, Hasmathpet and nearby localities.',
  keywords: [
    'service zones',
    'coverage areas',
    'Hyderabad neighborhoods',
    'home tuition areas',
    'Narendar Home Tuitions',
  ],
}

export default function ServiceZonesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Service Zones"
        title="Home tuition around Bowenpally"
        description="Share your locality to check whether a private tutor is currently available in Bowenpally, Old Bowenpally, Ferozguda, Balanagar, Hasmathpet or a nearby area."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Service Zones' },
        ]}
      />
      <Areas isHomepage={false} />
    </PageShell>
  )
}
