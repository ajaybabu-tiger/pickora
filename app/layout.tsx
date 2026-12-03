import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CompareDrawer } from '@/components/CompareDrawer';

export const metadata: Metadata = {
  title: 'SHREORA — Shop smarter, not harder.',
  description: 'A curated product discovery destination for modern shoppers. Discover smart gadgets, fashion, home essentials, lifestyle products and useful everyday finds.',
  keywords: ['shreora', 'product discovery', 'smart gadgets india', 'desk accessories', 'under 99 finds', 'home essentials', 'everyday finds'],
  authors: [{ name: 'SHREORA Editorial Team' }],
  metadataBase: new URL('https://shreora.in'),
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/assets/brand/favicon.svg', type: 'image/svg+xml' },
      { url: '/assets/brand/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/assets/brand/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/brand/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: [
      { url: '/assets/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'SHREORA — Shop smarter, not harder.',
    description: 'Discover products that make everyday life smarter, simpler and more interesting.',
    url: 'https://shreora.in',
    siteName: 'SHREORA',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SHREORA — Shop smarter, not harder.',
    description: 'Discover products that make everyday life smarter, simpler and more interesting.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'SHREORA',
              url: 'https://shreora.in',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://shreora.in/finds?q={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-brand-offwhite text-brand-charcoal selection:bg-brand-sage selection:text-brand-charcoal">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <CompareDrawer />
        <Footer />
      </body>
    </html>
  );
}
