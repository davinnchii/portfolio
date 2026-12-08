import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Ivan Zayko, frontend developer';

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hero' });

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #fefbf6 0%, #ece9ff 55%, #f5f0ff 100%)',
          color: '#1a1a1a',
        }}
      >
        <div style={{ fontSize: 36, color: '#4f46e5', fontWeight: 600 }}>Frontend Developer</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 16, letterSpacing: '-0.02em' }}>Ivan Zayko</div>
        <div style={{ fontSize: 40, color: '#4a4a4a', marginTop: 24, maxWidth: 900 }}>{t('tagline')}</div>
      </div>
    ),
    size
  );
}
