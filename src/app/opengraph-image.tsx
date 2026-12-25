import { ImageResponse } from 'next/og';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';
export const alt = `${SITE.fullName} — ${SITE.role}`;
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
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #08080A 0%, #121318 60%, #1f1407 100%)',
          color: '#F4F4F5',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            fontSize: 22,
            color: '#F59E0B',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontWeight: 700,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: '#F59E0B',
            }}
          />
          {SITE.fullName} · {SITE.role}
        </div>

        <div
          style={{
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            maxWidth: '980px',
          }}
        >
          {SITE.headline}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.14)',
            paddingTop: '28px',
            fontSize: 22,
            color: '#A1A1AA',
          }}
        >
          <span>12 Shipped AI &amp; Web Systems · Jio Financial Services</span>
          <span style={{ color: '#F59E0B', fontWeight: 700 }}>shikharsingh87.github.io</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
