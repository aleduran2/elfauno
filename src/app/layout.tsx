// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import { SITE } from '@/lib/data'

export const metadata: Metadata = {
  metadataBase: new URL('https://veterinariaelfauno.com.ar'),
  title: {
    default: 'Veterinaria El Fauno — La Plata | Urgencias 24 hs',
    template: '%s | Veterinaria El Fauno La Plata',
  },
  description:
    'Veterinaria en La Plata con atención de urgencias las 24 horas. Consultas, vacunación, cirugía, peluquería canina y venta de alimentos. Calle 56 Nº 1598 esq. 27.',
  keywords: [
    'veterinaria la plata',
    'veterinaria 24 horas la plata',
    'urgencias veterinarias la plata',
    'veterinario la plata',
    'peluquería canina la plata',
    'vacunación mascotas la plata',
    'el fauno veterinaria',
  ],
  authors: [{ name: 'Veterinaria El Fauno' }],
  openGraph: {
    title: 'Veterinaria El Fauno — La Plata | Urgencias 24 hs',
    description:
      'Atención veterinaria profesional en La Plata. Urgencias las 24 hs. Calle 56 Nº 1598 esq. 27.',
    url: 'https://veterinariaelfauno.com.ar',
    siteName: 'Veterinaria El Fauno',
    locale: 'es_AR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Veterinaria El Fauno — La Plata | Urgencias 24 hs',
    description: 'Atención veterinaria profesional en La Plata. Urgencias las 24 hs.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

// JSON-LD Structured Data — Local Business (VeterinaryCare)
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VeterinaryCare',
  name: SITE.name,
  description:
    'Veterinaria en La Plata con atención de urgencias las 24 horas.',
  url: 'https://veterinariaelfauno.com.ar',
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.province,
    postalCode: SITE.address.cp,
    addressCountry: 'AR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -34.9205,
    longitude: -57.9536,
  },
  openingHours: ['Mo-Fr 09:00-20:00', 'Sa 09:00-14:00'],
  priceRange: '$$',
  sameAs: [SITE.social.facebook],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es-AR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
