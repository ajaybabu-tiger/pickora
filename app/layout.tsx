import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CompareDrawer } from '@/components/CompareDrawer';

export const metadata: Metadata = {
  title: 'PICKORA — Shop smarter, not harder.',
  description: 'A curated product discovery destination for Indian online shoppers. Discover smart gadgets, desk setups, everyday carry, lifestyle essentials and worthwhile deals.',
  keywords: ['pickora', 'useful finds', 'smart gadgets india', 'desk accessories', 'under 999 finds', 'product discovery', 'everyday carry india'],
  authors: [{ name: 'PICKORA Editorial Team' }],
  metadataBase: new URL('https://pickora.in'),
  openGraph: {
    title: 'PICKORA — Shop smarter, not harder.',
    description: 'Discover products that make everyday life smarter, simpler and more interesting.',
    url: 'https://pickora.in',
    siteName: 'PICKORA',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PICKORA — Shop smarter, not harder.',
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
              name: 'PICKORA',
              url: 'https://pickora.in',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://pickora.in/finds?q={search_term_string}',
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
