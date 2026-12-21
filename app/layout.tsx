import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const siteUrl = 'https://narendarhometuitions.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Home Tuition in Bowenpally | Narendar Home Tuitions',
    template: '%s | Narendar Home Tuitions',
  },
  description:
    'Explore one-to-one home tuition in Bowenpally, Hyderabad. Narendar Home Tuitions helps families discuss subject-wise support, school curricula and tutor availability.',
  keywords: [
    'home tuition Hyderabad',
    'home tutors Bowenpally',
    'home tuition Bowenpally',
    'private tutors Hyderabad',
    'CBSE tuition Hyderabad',
    'ICSE home tuition Hyderabad',
    'home tuition in Balanagar',
    'one on one tutoring Bowenpally',
    'Narendar Home Tuitions Bowenpally',
    'home tutors in Old Bowenpally',
    'tutors near Suchitra',
  ],
  authors: [{ name: 'Narendar Home Tuitions' }],
  creator: 'Narendar Home Tuitions',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Narendar Home Tuitions',
    title: 'Home Tuition in Bowenpally | Narendar Home Tuitions',
    description:
      'Ask about home tuition in Bowenpally, Hyderabad. Share your student’s class, subjects, board, locality and schedule to discuss tutoring availability with Narendar Home Tuitions.',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Narendar%20Home%20Tuitions%20Bowenpally%20Logo-o0UlohrAJea4qj4dKlr7rllP4EW3oO.png',
        width: 1536,
        height: 1024,
        alt: 'Narendar Home Tuitions logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Home Tuition in Bowenpally | Narendar Home Tuitions',
    description:
      'Enquire about private home tutors and one-to-one tutoring in Bowenpally. Share your student’s class, subjects and preferred schedule.',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Narendar%20Home%20Tuitions%20Bowenpally%20Logo-o0UlohrAJea4qj4dKlr7rllP4EW3oO.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#07327f',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteUrl}#business`,
  name: 'Narendar Home Tuitions',
  image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Narendar%20Home%20Tuitions%20Bowenpally%20Logo-o0UlohrAJea4qj4dKlr7rllP4EW3oO.png',
  url: siteUrl,
  telephone: '+91-6304079622',
  slogan: 'Learn Today, Lead Tomorrow',
  description:
    'Home tuition enquiries for families in Bowenpally, Hyderabad, including nearby North Hyderabad and Secunderabad neighborhoods.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'FF9M+9G, Bowenpally',
    addressLocality: 'Bowenpally',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  areaServed: [
    'Bowenpally',
    'Old Bowenpally',
    'New Bowenpally',
    'Ferozguda',
    'Balanagar',
    'Hasmathpet',
    'Tadbund',
    'Suchitra',
    'Kompally',
  ],
  priceRange: '₹₹',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '08:00',
    closes: '21:00',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
