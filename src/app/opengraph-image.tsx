import { ImageResponse } from 'next/og';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';
export const alt = `${SITE.fullName} — AI and automation projects`;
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
          background: 'linear-gradient(135deg, #05080f 0%, #0c1322 55%, #071921 100%)',
          color: '#f5f7fa',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            fontSize: 22,
            color: '#5eead4',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontWeight: 700,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: '#5eead4',
            }}
          />
          {SITE.fullName} · {SITE.role}
        </div>

        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: '-0.035em',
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
            color: '#9dabc0',
          }}
        >
          <span>12 AI &amp; Automation Case Studies · Google Cloud + Gemini</span>
          <span style={{ color: '#5eead4', fontWeight: 700 }}>shikharsingh87.github.io</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
