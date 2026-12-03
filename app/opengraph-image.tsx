import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'SHREORA — Discover Better. Shop Smarter.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#F8F8F5',
          color: '#171A19',
          padding: '72px 84px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top Row: Brand Lockup */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <svg
            width="56"
            height="56"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 2H20.5L18.2 5.8H12.2C8.0 5.8 6.4 8.3 6.4 11.4C6.4 14.5 8.8 16.5 13.7 17.5L16.7 18.1C18.7 18.5 19.8 19.5 19.8 20.6C19.8 21.8 18.5 22.6 16.2 22.6H4.2L2 20.4V9L9 2Z"
              fill="#171A19"
            />
            <path
              d="M23 30H11.5L13.8 26.2H19.8C24.0 26.2 25.6 23.7 25.6 20.6C25.6 17.5 23.2 15.5 18.3 14.5L15.3 13.9C13.3 13.5 12.2 12.5 12.2 11.4C12.2 10.2 13.5 9.4 15.8 9.4H24.6L30 14.4V23L23 30Z"
              fill="#167A56"
            />
            <path
              d="M25.8 1.4L27.0 4.5L30.1 5.7L27.0 6.9L25.8 10.0L24.6 6.9L21.5 5.7L24.6 4.5L25.8 1.4Z"
              fill="#167A56"
            />
          </svg>
          <span
            style={{
              fontSize: '32px',
              fontWeight: 800,
              letterSpacing: '0.16em',
              color: '#171A19',
            }}
          >
            SHREORA
          </span>
        </div>

        {/* Editorial Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '880px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: '#171A19',
            }}
          >
            Curated Gadgets, Home Essentials &amp; Useful Everyday Finds.
          </div>
          <div style={{ fontSize: '26px', color: '#167A56', fontWeight: 700 }}>
            Shop smarter, not harder.
          </div>
        </div>

        {/* Bottom Accent Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid #DDE9E1',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#171A19',
            opacity: 0.7,
          }}
        >
          <span>Verified Pricing • Honest Pros &amp; Cons • Editorial Guides</span>
          <span style={{ color: '#167A56', fontWeight: 700 }}>shreora.in</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
