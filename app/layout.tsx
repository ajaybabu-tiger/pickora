import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CompareDrawer } from '@/components/CompareDrawer';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://shreora.in';

export const metadata: Metadata = {
  title: 'SHREORA — Discover. Choose. Enjoy.',
  description: 'Explore handpicked gadgets, fashion, home essentials, lifestyle products and everyday finds that make life better.',
  keywords: ['shreora', 'product discovery', 'gadgets', 'fashion', 'home essentials', 'lifestyle finds', 'under 999 finds'],
  authors: [{ name: 'SHREORA Editorial Team' }],
  metadataBase: new URL(SITE_URL),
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
    title: 'SHREORA — Discover. Choose. Enjoy.',
    description: 'Explore handpicked gadgets, lifestyle essentials and everyday finds that make life better.',
    url: SITE_URL,
    siteName: 'SHREORA',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SHREORA — Discover. Choose. Enjoy.',
    description: 'Explore handpicked gadgets, lifestyle essentials and everyday finds that make life better.',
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
        <script src="https://quge5.com/88/tag.min.js" data-zone="322047" async data-cfasync="false" />
        <meta name="cuelinks-verification" content="VERIFY-CL-UBF3Z7WI" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'SHREORA',
              url: SITE_URL,
              potentialAction: {
                '@type': 'SearchAction',
                target: `${SITE_URL}/finds?q={search_term_string}`,
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-brand-canvas text-brand-plum selection:bg-brand-lavender selection:text-brand-plum">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <CompareDrawer />
        <Footer />
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              var cId = '341015';
              (function(d, t) {
                var s = document.createElement('script');
                s.type = 'text/javascript';
                s.async = true;
                s.src = (document.location.protocol == 'https:' ? 'https://cdn0.cuelinks.com/js/' : 'http://cdn0.cuelinks.com/js/') + 'cuelinksv2.js';
                document.getElementsByTagName('body')[0].appendChild(s);
              }());
            `,
          }}
        />
      </body>
    </html>
  );
}
