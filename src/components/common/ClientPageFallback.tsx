'use client';

import type { CSSProperties } from 'react';

const shellStyle: CSSProperties = {
  minHeight: 'calc(100vh - 140px)',
  display: 'grid',
  placeItems: 'center',
  padding: '24px',
};

const panelStyle: CSSProperties = {
  width: 'min(720px, 100%)',
  padding: '28px',
  borderRadius: '24px',
  border: '1px solid rgba(148, 163, 184, 0.18)',
  background: 'rgba(10, 22, 40, 0.78)',
  boxShadow: '0 24px 60px rgba(2, 6, 23, 0.42)',
};

const eyebrowStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 12px',
  borderRadius: '999px',
  background: 'rgba(56, 189, 248, 0.12)',
  color: '#67e8f9',
  fontWeight: 800,
  fontSize: '0.85rem',
};

const titleStyle: CSSProperties = {
  margin: '18px 0 8px',
  fontSize: '1.45rem',
  letterSpacing: '-0.04em',
};

const descStyle: CSSProperties = {
  margin: 0,
  color: '#94a3b8',
  lineHeight: 1.7,
};

export function ClientPageFallback({
  title = '화면을 준비하고 있습니다.',
  description = '클라이언트 렌더링 화면과 데이터를 불러오는 중입니다.',
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div style={shellStyle}>
      <div style={panelStyle}>
        <div style={eyebrowStyle}>CSR VIEW</div>
        <h2 style={titleStyle}>{title}</h2>
        <p style={descStyle}>{description}</p>
      </div>
    </div>
  );
}

export function ClientPageError({
  title = '데이터를 불러오지 못했습니다.',
  description = '새로고침 후 다시 시도하거나 로그인 상태를 확인해주세요.',
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div style={shellStyle}>
      <div style={{ ...panelStyle, border: '1px solid rgba(239, 68, 68, 0.34)' }}>
        <div style={{ ...eyebrowStyle, background: 'rgba(239, 68, 68, 0.12)', color: '#fca5a5' }}>ERROR</div>
        <h2 style={titleStyle}>{title}</h2>
        <p style={descStyle}>{description}</p>
      </div>
    </div>
  );
}
