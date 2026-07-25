'use client';

import React from 'react';
import { CurtainType } from '@/lib/types';
import { UnwindLogo } from './UnwindLogo';

interface CurtainOverlayProps {
  curtain: CurtainType;
  label: string;
}

export const CurtainOverlay: React.FC<CurtainOverlayProps> = ({ curtain, label }) => {
  const styleMap: Record<CurtainType, React.CSSProperties> = {
    idle: { transform: 'translateX(-101%)', transition: 'none' },
    cover: { transform: 'translateX(0)', transition: 'transform .5s cubic-bezier(.76,0,.24,1)' },
    reveal: { transform: 'translateX(101%)', transition: 'transform .5s cubic-bezier(.76,0,.24,1)' },
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'var(--curtain-bg)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '22px',
        pointerEvents: 'none',
        ...styleMap[curtain],
      }}
    >
      <UnwindLogo width={84} height={84} strokeColor="#F0EDE2" dotColor="var(--gold)" animated />
      <span className="fr" style={{ fontSize: '15px', letterSpacing: '.06em', color: 'var(--cream)', opacity: 0.85 }}>
        {label}
      </span>
    </div>
  );
};
