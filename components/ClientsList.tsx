'use client';

import React from 'react';
import { Client, RouteType } from '@/lib/types';
import { STAGE_NAMES, STAGE_COLORS, fmt } from '@/lib/initialData';
import { LucideDynamicIcon } from './LucideDynamicIcon';

interface ClientsListProps {
  clients: Client[];
  navigate: (route: RouteType, id?: string) => void;
}

export const ClientsList: React.FC<ClientsListProps> = ({ clients, navigate }) => {
  const statusStyle = (st: string) => {
    switch (st) {
      case 'On track':
        return ['rgba(127,199,155,.15)', 'var(--green)'];
      case 'Overdue':
        return ['rgba(232,137,111,.16)', 'var(--red)'];
      case 'Awaiting you':
        return ['var(--gold-soft)', 'var(--gold)'];
      case 'New':
        return ['rgba(157,171,159,.16)', 'var(--sage)'];
      default:
        return ['rgba(127,199,155,.15)', 'var(--green)'];
    }
  };

  return (
    <div style={{ animation: 'fadeIn .4s both' }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2.4fr 1.2fr 1fr 1.1fr 40px',
            padding: '0 20px 14px',
            fontSize: '11px',
            letterSpacing: '.08em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            fontWeight: 600,
            borderBottom: '1px solid var(--line)',
          }}
        >
          <span>Client</span>
          <span>Stage</span>
          <span>Value</span>
          <span>Status</span>
          <span />
        </div>

        {clients.map((c, i) => {
          const ss = statusStyle(c.status);
          const stageName = STAGE_NAMES[c.stage] || 'Lead';
          const stageColor = STAGE_COLORS[c.stage] || STAGE_COLORS[0];

          return (
            <div
              key={c.id}
              onClick={() => navigate('detail', c.id)}
              style={{
                display: 'grid',
                gridTemplateColumns: '2.4fr 1.2fr 1fr 1.1fr 40px',
                alignItems: 'center',
                padding: '18px 20px',
                borderBottom: '1px solid var(--line)',
                cursor: 'pointer',
                transition: 'background .2s,padding-left .25s',
                animation: 'riseIn .5s cubic-bezier(.16,1,.3,1) both',
                animationDelay: `${i * 55}ms`,
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'var(--panel)';
                e.currentTarget.style.paddingLeft = '28px';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.paddingLeft = '20px';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '11px',
                    background: 'var(--gold-soft)',
                    color: 'var(--gold)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '14px',
                    flex: 'none',
                  }}
                >
                  {c.initials}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '15px', lineHeight: 1.3 }}>{c.company}</div>
                  <div style={{ fontSize: '12.5px', color: 'var(--muted)', lineHeight: 1.3 }}>{c.name}</div>
                </div>
              </div>

              <div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontSize: '13px', fontWeight: 600, color: stageColor }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: stageColor }} />
                  {stageName}
                </span>
              </div>

              <div className="fr" style={{ fontWeight: 600, fontSize: '16px' }}>
                {fmt(c.value)}
              </div>

              <div>
                <span style={{ fontSize: '12.5px', fontWeight: 600, padding: '5px 12px', borderRadius: '20px', background: ss[0], color: ss[1] }}>
                  {c.status}
                </span>
              </div>

              <div style={{ color: 'var(--muted)', textAlign: 'right' }}>
                <LucideDynamicIcon name="arrow-right" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
