import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import './globals.css';
import { GtmNoScript, GtmScript } from '@/components/Analytics';
import { RevealObserver } from '@/components/RevealObserver';
import { ScrollTracker } from '@/components/ScrollTracker';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.fullName} | AI Transformation & MarTech Lead — Dubai, UAE & Mumbai`,
    template: `%s | ${SITE.fullName}`,
  },
  description: SITE.description,
  authors: [{ name: SITE.fullName, url: SITE.url }],
  creator: SITE.fullName,
  keywords: [
    'Shikhar Singh',
    'Head of AI Transformation Dubai',
    'Head of MarTech Dubai',
    'AI Transformation Lead UAE',
    'Digital Growth Leader Abu Dhabi',
    'Fintech Platform Lead Dubai',
    'Applied AI',
    'Digital Automation',
    'Jio Financial Services',
    'Google Cloud',
    'Vertex AI',
    'Gemini',
    'GA4',
    'Google Tag Manager',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: { canonical: '/' },
  openGraph: {
    title: `${SITE.fullName} | ${SITE.role}`,
    description: SITE.description,
    url: '/',
    siteName: `${SITE.fullName} — Portfolio 2026`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.fullName} | ${SITE.role}`,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: '#08080A',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth" data-theme="dark">
      <body className="arch-grid relative min-h-screen selection:bg-amberAccent/30 selection:text-white">
        <GtmNoScript />
        {/* Ambient warm amber directional glows */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-40 right-[-6%] h-[560px] w-[560px] rounded-full bg-amberDeep/10 blur-[140px]" />
          <div className="absolute -left-48 top-[42%] h-[500px] w-[500px] rounded-full bg-amberAccent/10 blur-[150px]" />
        </div>
        <ScrollTracker />
        <RevealObserver />
        {children}
        <GtmScript />
      </body>
    </html>
  );
}
