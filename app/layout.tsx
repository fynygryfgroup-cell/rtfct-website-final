import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import localFont from 'next/font/local'
import GlobalFrame from '@/components/GlobalFrame'
import './globals.css'

// Variable font (no fixed `weight` array) so arbitrary axis values such as the
// graduated wordmark weights (140/220/300/380/460) render precisely.
const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
})

// Licensed accent face (Just Creative), used only for the large banner eyebrow.
const justSansOutline = localFont({
  src: './fonts/just-sans-outline-regular.woff2',
  variable: '--font-just-outline',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'EXFCT',
  description: 'The Structural Layer for AI Coverage',
  openGraph: {
    title: 'EXFCT - The Structural Layer for AI Coverage',
    description: 'Real-time AI enforcement infrastructure. Active policy enforcement at inference time.',
    url: 'https://exfct.com',
    siteName: 'EXFCT',
    images: [
      {
        url: 'https://exfct.com/assets/slides/EXFCT-wordmark-white.svg',
        width: 800,
        height: 600,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EXFCT - The Structural Layer for AI Coverage',
    description: 'Real-time AI enforcement infrastructure. Active policy enforcement at inference time.',
    images: ['https://exfct.com/assets/slides/EXFCT-wordmark-white.svg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} ${montserrat.variable} ${justSansOutline.variable}`}>
        <GlobalFrame>
          {children}
        </GlobalFrame>
      </body>
    </html>
  )
}