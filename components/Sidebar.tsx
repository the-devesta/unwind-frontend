'use client';

import React from 'react';
import { RouteType, RoleType } from '@/lib/types';
import { UnwindLogo } from './UnwindLogo';
import { LucideDynamicIcon } from './LucideDynamicIcon';

interface SidebarProps {
  route: RouteType;
  navigate: (route: RouteType, id?: string) => void;
  role: RoleType;
  setRole: (role: RoleType) => void;
  clientCount: number;
  userName: string;
  userInitials: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  route,
  navigate,
  role,
  setRole,
  clientCount,
  userName,
  userInitials,
}) => {
  const roleF = role === 'freelancer';

  const navMeta = [
    { route: 'dashboard' as RouteType, icon: 'layout-dashboard', label: 'Dashboard' },
    {
      route: 'clients' as RouteType,
      icon: 'users',
      label: 'Clients',
      badge: String(clientCount),
      badgeBg: 'var(--gold)',
      badgeColor: 'var(--on-accent)',
    },
    { route: 'clients' as RouteType, icon: 'file-text', label: 'Quotes' },
    { route: 'clients' as RouteType, icon: 'receipt', label: 'Invoices' },
    { route: 'clients' as RouteType, icon: 'git-branch', label: 'Delivery' },
    { route: 'clients' as RouteType, icon: 'shield-check', label: 'Maintenance' },
  ];

  const activeIdx = route === 'dashboard' ? 0 : 1;
  const navTop = `${activeIdx * 44}px`;

  return (
    <aside
      style={{
        width: '236px',
        flex: 'none',
        borderRight: '1px solid var(--line)',
        display: 'flex',
        flexDirection: 'column',
        padding: '22px 14px',
        animation: 'fadeIn .5s both',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '11px', padding: '6px 10px 24px' }}>
        <UnwindLogo width={27} height={27} strokeColor="var(--text)" dotColor="var(--gold)" />
        <span className="fr" style={{ fontWeight: 600, fontSize: '18px' }}>
          Unwind
        </span>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px', position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            height: '42px',
            borderRadius: '11px',
            background: 'var(--gold-soft)',
            border: '1px solid rgba(46,107,79,.3)',
            transform: `translateY(${navTop})`,
            transition: 'transform .4s cubic-bezier(.34,1.4,.5,1)',
            zIndex: 0,
          }}
        />
        {navMeta.map((n, i) => {
          const isSelected = i === activeIdx;
          return (
            <button
              key={i}
              onClick={() => navigate(n.route)}
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '11px 13px',
                borderRadius: '11px',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 500,
                textAlign: 'left',
                transition: 'color .25s',
                color: isSelected ? 'var(--gold)' : 'var(--sage)',
              }}
            >
              <LucideDynamicIcon name={n.icon} />
              <span style={{ flex: 1 }}>{n.label}</span>
              {n.badge && (
                <span
                  style={{
                    background: n.badgeBg,
                    color: n.badgeColor,
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '1px 8px',
                    borderRadius: '10px',
                  }}
                >
                  {n.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div style={{ flex: 1 }} />

      <div style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '13px', padding: '13px', marginBottom: '12px' }}>
        <div style={{ fontSize: '10.5px', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '9px' }}>
          Workspace
        </div>
        <div style={{ display: 'flex', background: 'var(--panel2)', borderRadius: '9px', padding: '3px', gap: '3px' }}>
          <button
            onClick={() => setRole('freelancer')}
            style={{
              flex: 1,
              padding: '7px',
              borderRadius: '7px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '12.5px',
              fontWeight: 600,
              transition: 'all .25s',
              background: roleF ? 'var(--gold)' : 'transparent',
              color: roleF ? 'var(--on-accent)' : 'var(--sage)',
            }}
          >
            Solo
          </button>
          <button
            onClick={() => setRole('agency')}
            style={{
              flex: 1,
              padding: '7px',
              borderRadius: '7px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '12.5px',
              fontWeight: 600,
              transition: 'all .25s',
              background: roleF ? 'transparent' : 'var(--gold)',
              color: roleF ? 'var(--sage)' : 'var(--on-accent)',
            }}
          >
            Studio
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 6px' }}>
        <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--gold)', color: 'var(--on-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '14px', flex: 'none' }}>
          {userInitials}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '13.5px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {userName}
          </div>
          <div style={{ fontSize: '11.5px', color: 'var(--muted)' }}>
            {roleF ? 'Solo · Free plan' : 'Studio · Team plan'}
          </div>
        </div>
        <LucideDynamicIcon name="settings" style={{ color: 'var(--muted)', cursor: 'pointer' }} />
      </div>
    </aside>
  );
};
