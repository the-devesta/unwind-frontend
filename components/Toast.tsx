'use client';

import React from 'react';
import { LucideDynamicIcon } from './LucideDynamicIcon';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '28px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 120,
        background: 'var(--forest)',
        border: '1px solid rgba(201,162,75,.3)',
        color: 'var(--cream)',
        padding: '15px 24px',
        borderRadius: '13px',
        fontSize: '14px',
        fontWeight: 500,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        boxShadow: '0 20px 50px -14px rgba(0,0,0,.7)',
        animation: 'popIn .4s cubic-bezier(.34,1.5,.6,1) both',
      }}
    >
      <LucideDynamicIcon name="check-circle-2" style={{ color: 'var(--gold)' }} />
      {message}
    </div>
  );
};
