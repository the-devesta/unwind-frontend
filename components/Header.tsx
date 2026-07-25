'use client';

import React from 'react';
import { LucideDynamicIcon } from './LucideDynamicIcon';

interface HeaderProps {
  pageTitle: string;
  pageSub: string;
  openModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ pageTitle, pageSub, openModal }) => {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 20,
        background: 'var(--header-bg)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--line)',
        padding: '18px 38px',
        display: 'flex',
        alignItems: 'center',
        gap: '18px',
      }}
    >
      <div style={{ flex: 1 }}>
        <div className="fr" style={{ fontSize: '22px', fontWeight: 600, letterSpacing: '-.01em' }}>
          {pageTitle}
        </div>
        <div style={{ fontSize: '13px', color: 'var(--sage)' }}>{pageSub}</div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '11px', padding: '10px 14px', width: '240px', color: 'var(--muted)' }}>
        <LucideDynamicIcon name="search" />
        <span style={{ fontSize: '13.5px' }}>Search everything…</span>
      </div>

      <button
        style={{
          width: '42px',
          height: '42px',
          borderRadius: '11px',
          border: '1px solid var(--line)',
          background: 'var(--panel)',
          color: 'var(--text)',
          cursor: 'pointer',
          position: 'relative',
        }}
      >
        <LucideDynamicIcon name="bell" />
        <span
          style={{
            position: 'absolute',
            top: '9px',
            right: '10px',
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: 'var(--gold)',
          }}
        />
      </button>

      <button
        onClick={openModal}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '11px 18px',
          borderRadius: '11px',
          border: 'none',
          background: 'var(--gold)',
          color: 'var(--on-accent)',
          fontSize: '14px',
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'transform .18s cubic-bezier(.34,1.5,.5,1),background .2s',
        }}
      >
        <LucideDynamicIcon name="plus" />
        New client
      </button>
    </header>
  );
};
