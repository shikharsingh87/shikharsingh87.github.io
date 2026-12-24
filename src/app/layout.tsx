import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import './globals.css';
import { GtmNoScript, GtmScript } from '@/components/Analytics';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.fullName} | AI and automation projects`, template: `%s | ${SITE.fullName}` },
  description: SITE.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: `${SITE.fullName} | AI and automation projects`,
    description: SITE.description,
    url: '/',
    siteName: `${SITE.fullName} — AI & Automation Portfolio`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.fullName} | AI and automation projects`,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: '#05080f',
  width: 'device-width',
  initialScale: 1,
};

// Applies a saved theme before first paint, so there is no flash.
const THEME_SCRIPT = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <GtmNoScript />
        {children}
        <GtmScript />
      </body>
    </html>
  );
}
