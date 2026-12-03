import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'SHREORA — Discover. Choose. Enjoy.';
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
          background: 'linear-gradient(135deg, #EADFFD 0%, #FFF8FC 50%, #F6DCE9 100%)',
          color: '#30283A',
          padding: '72px 84px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <svg width="56" height="56" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M9 2H20.5L18.2 5.8H12.2C8.0 5.8 6.4 8.3 6.4 11.4C6.4 14.5 8.8 16.5 13.7 17.5L16.7 18.1C18.7 18.5 19.8 19.5 19.8 20.6C19.8 21.8 18.5 22.6 16.2 22.6H4.2L2 20.4V9L9 2Z"
              fill="#30283A"
            />
            <path
              d="M23 30H11.5L13.8 26.2H19.8C24.0 26.2 25.6 23.7 25.6 20.6C25.6 17.5 23.2 15.5 18.3 14.5L15.3 13.9C13.3 13.5 12.2 12.5 12.2 11.4C12.2 10.2 13.5 9.4 15.8 9.4H24.6L30 14.4V23L23 30Z"
              fill="#8B70C9"
            />
            <path
              d="M25.8 1.4L27.0 4.5L30.1 5.7L27.0 6.9L25.8 10.0L24.6 6.9L21.5 5.7L24.6 4.5L25.8 1.4Z"
              fill="#8B70C9"
            />
          </svg>
          <span style={{ fontSize: '32px', fontWeight: 800, letterSpacing: '0.16em', color: '#30283A' }}>
            SHREORA
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '880px' }}>
          <div style={{ fontSize: '64px', fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.02em', color: '#30283A' }}>
            Discover Products You&apos;ll Love.
          </div>
          <div style={{ fontSize: '28px', color: '#8B70C9', fontWeight: 700 }}>
            Discover. Choose. Enjoy.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid #C9B6EE',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#716B7B',
          }}
        >
          <span>Handpicked Gadgets, Fashion, Home &amp; Everyday Finds</span>
          <span style={{ color: '#8B70C9', fontWeight: 700 }}>shreora.in</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
