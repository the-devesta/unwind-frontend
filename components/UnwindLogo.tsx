'use client';
import React from 'react';
import { getLogoPath } from '@/lib/initialData';

interface UnwindLogoProps {
  width?: number | string;
  height?: number | string;
  strokeColor?: string;
  dotColor?: string;
  animated?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const UnwindLogo: React.FC<UnwindLogoProps> = ({
  width = 34,
  height = 34,
  strokeColor = 'var(--text)',
  dotColor = '#C9A24B',
  animated = false,
  className = '',
  style = {},
}) => {
  const logoPath = getLogoPath();

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 100"
      className={className}
      style={style}
    >
      <path
        d={logoPath}
        fill="none"
        stroke={strokeColor}
        strokeWidth="8"
        strokeLinecap="round"
        style={
          animated
            ? {
                strokeDasharray: 540,
                animation: 'drawSpiral 1.4s cubic-bezier(.65,0,.35,1) both',
              }
            : { strokeDasharray: 540 }
        }
      />
      <circle
        cx="79"
        cy="72"
        r="5.4"
        fill={dotColor}
        style={
          animated
            ? {
                animation: 'popIn .45s cubic-bezier(.34,1.56,.6,1) 1.15s both',
              }
            : undefined
        }
      />
    </svg>
  );
};
