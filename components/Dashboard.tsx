'use client';

import React from 'react';
import { Client, RouteType } from '@/lib/types';
import { STAGE_NAMES, STAGE_COLORS, short } from '@/lib/initialData';
import { LucideDynamicIcon } from './LucideDynamicIcon';

interface DashboardProps {
  userFirst: string;
  dashSub: string;
  count: number;
  clients: Client[];
  navigate: (route: RouteType, id?: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  userFirst,
  dashSub,
  count,
  clients,
  navigate,
}) => {
  const c = count;

  const stats = [
    {
      icon: 'users',
      label: 'Active clients',
      value: String(Math.round(6 * c)),
      trend: '+2',
      trendIcon: 'trending-up',
      trendColor: 'var(--green)',
      delay: '0ms',
    },
    {
      icon: 'wallet',
      label: 'Outstanding',
      value: '₹' + Math.round(162500 * c).toLocaleString('en-IN'),
      trend: '2 due',
      trendIcon: 'clock',
      trendColor: 'var(--gold)',
      delay: '80ms',
    },
    {
      icon: 'file-text',
      label: 'Quotes pending',
      value: String(Math.round(2 * c)),
      trend: 'send',
      trendIcon: 'arrow-up-right',
      trendColor: 'var(--green)',
      delay: '160ms',
    },
    {
      icon: 'trending-up',
      label: 'Booked this month',
      value: '₹' + (4.6 * c).toFixed(1) + 'L',
      trend: '+18%',
      trendIcon: 'trending-up',
      trendColor: 'var(--green)',
      delay: '240ms',
    },
  ];

  const ringByStage = [
    'rgba(157,171,159,.4)',
    'rgba(111,165,136,.4)',
    'rgba(62,125,87,.4)',
    'rgba(46,107,79,.4)',
    'rgba(78,158,119,.4)',
    'rgba(111,184,148,.4)',
  ];

  const pipeline = STAGE_NAMES.map((name, idx) => {
    const cs = clients
      .filter((x) => x.stage === idx)
      .map((x, j) => ({
        id: x.id,
        company: x.company,
        desc: x.desc,
        valueShort: short(x.value),
        delay: `${idx * 40 + j * 60 + 200}ms`,
      }));
    return {
      name,
      dot: STAGE_COLORS[idx],
      ring: ringByStage[idx],
      clients: cs,
      delay: `${idx * 60}ms`,
    };
  });

  const attention = [
    {
      id: 'kettle',
      tag: 'OVERDUE',
      icon: 'alert-circle',
      tone: 'rgba(232,137,111,.16)',
      toneText: 'var(--red)',
      label: '₹42,500 overdue',
      sub: 'Kettle & Co · 5 days past due',
      delay: '300ms',
    },
    {
      id: 'northwind',
      tag: 'TO SEND',
      icon: 'file-text',
      tone: 'var(--gold-soft)',
      toneText: 'var(--gold)',
      label: 'Quote ready to send',
      sub: 'Northwind Labs · drafted by AI',
      delay: '390ms',
    },
    {
      id: 'meridian',
      tag: 'TO REVIEW',
      icon: 'message-square',
      tone: 'rgba(127,199,155,.16)',
      toneText: 'var(--green)',
      label: 'Client left a comment',
      sub: 'Meridian Studio · warmer hero photo',
      delay: '480ms',
    },
  ];

  const activity = [
    {
      icon: 'git-commit',
      who: 'Meridian Studio',
      action: 'staging deploy — homepage ready to review',
      time: '3h ago',
      delay: '200ms',
    },
    {
      icon: 'check-circle-2',
      who: 'Atlas Freight',
      action: 'signed the contract, advance paid',
      time: 'Yesterday',
      delay: '270ms',
    },
    {
      icon: 'rocket',
      who: 'Kettle & Co',
      action: 'store launched on Shopify',
      time: 'Jul 2',
      delay: '340ms',
    },
    {
      icon: 'shield-check',
      who: 'Saffron Kitchen',
      action: 'SLA met — menu update in 6h',
      time: 'Yesterday',
      delay: '410ms',
    },
    {
      icon: 'user-plus',
      who: 'Bloom Interiors',
      action: 'added as a new lead',
      time: '2 days ago',
      delay: '480ms',
    },
  ];

  return (
    <div style={{ animation: 'fadeIn .4s both' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 className="fr" style={{ fontWeight: 500, fontSize: 'clamp(34px,3.8vw,52px)', lineHeight: 1, letterSpacing: '-.02em', margin: 0 }}>
          <span className="rev">
            <span style={{ animationDelay: '.05s' }}>Welcome</span>
          </span>{' '}
          <span className="rev">
            <span style={{ animationDelay: '.12s' }}>back,</span>
          </span>{' '}
          <span className="rev">
            <span style={{ animationDelay: '.19s', color: 'var(--gold)', fontStyle: 'italic' }}>{userFirst}.</span>
          </span>
        </h1>
        <div style={{ fontSize: '15px', color: 'var(--sage)', marginTop: '10px', animation: 'riseIn .5s .3s both' }}>
          {dashSub}
        </div>
      </div>

      {/* Stats row with 3D tilt */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '15px', marginBottom: '34px' }}>
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              background: 'var(--panel)',
              border: '1px solid var(--line)',
              borderRadius: '16px',
              padding: '22px',
              animation: 'cardIn .6s cubic-bezier(.16,1,.3,1) both',
              animationDelay: s.delay,
              transition: 'transform .3s cubic-bezier(.34,1.4,.5,1),border-color .3s',
              transformStyle: 'preserve-3d',
            }}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - r.left) / r.width - 0.5;
              const y = (e.clientY - r.top) / r.height - 0.5;
              e.currentTarget.style.transform = `perspective(800px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg) translateY(-4px)`;
              e.currentTarget.style.borderColor = 'rgba(201,162,75,.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.borderColor = 'var(--line)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'var(--gold-soft)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <LucideDynamicIcon name={s.icon} />
              </span>
              <span style={{ fontSize: '12px', fontWeight: 600, color: s.trendColor, display: 'flex', alignItems: 'center', gap: '3px' }}>
                <LucideDynamicIcon name={s.trendIcon} />
                {s.trend}
              </span>
            </div>
            <div className="fr" style={{ fontSize: '34px', fontWeight: 600, letterSpacing: '-.02em', lineHeight: 1 }}>
              {s.value}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--sage)', marginTop: '6px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Main Grid: Pipeline + Attention & Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 316px', gap: '26px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div className="fr" style={{ fontSize: '19px', fontWeight: 600 }}>
              The pipeline
            </div>
            <div style={{ fontSize: '13px', color: 'var(--muted)' }}>Lead → long after launch</div>
          </div>

          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'absolute',
                top: '19px',
                left: '3%',
                right: '3%',
                height: '2px',
                background: 'var(--line)',
                transform: 'scaleX(0)',
                transformOrigin: 'left',
                animation: 'growW .9s cubic-bezier(.16,1,.3,1) .2s both',
              }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '8px', position: 'relative' }}>
              {pipeline.map((col) => (
                <div key={col.name} style={{ animation: 'riseIn .5s cubic-bezier(.16,1,.3,1) both', animationDelay: col.delay }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '9px', marginBottom: '14px' }}>
                    <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: col.dot, border: '3px solid var(--bg)', boxShadow: `0 0 0 1px ${col.ring}` }} />
                    <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--text)', letterSpacing: '.02em' }}>{col.name}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minHeight: '50px' }}>
                    {col.clients.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => navigate('detail', c.id)}
                        style={{
                          textAlign: 'left',
                          background: 'var(--panel)',
                          border: '1px solid var(--line)',
                          borderTop: `2px solid ${col.dot}`,
                          borderRadius: '11px',
                          padding: '11px',
                          cursor: 'pointer',
                          transition: 'transform .2s cubic-bezier(.34,1.4,.5,1),background .2s,border-color .2s',
                          animation: 'popIn .45s cubic-bezier(.34,1.4,.6,1) both',
                          animationDelay: c.delay,
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.transform = 'translateY(-4px)';
                          e.currentTarget.style.background = 'var(--panel2)';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.transform = 'none';
                          e.currentTarget.style.background = 'var(--panel)';
                        }}
                      >
                        <div style={{ fontWeight: 600, fontSize: '12.5px', lineHeight: 1.2, marginBottom: '5px' }}>{c.company}</div>
                        <div style={{ fontSize: '11px', color: 'var(--muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.desc}</div>
                        <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--gold)', marginTop: '8px' }}>{c.valueShort}</div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="fr" style={{ fontSize: '19px', fontWeight: 600, margin: '34px 0 16px' }}>
            Needs you
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '13px' }}>
            {attention.map((a) => (
              <div
                key={a.id}
                onClick={() => navigate('detail', a.id)}
                style={{
                  background: 'var(--panel)',
                  border: '1px solid var(--line)',
                  borderRadius: '14px',
                  padding: '16px',
                  cursor: 'pointer',
                  transition: 'border-color .25s,transform .25s',
                  animation: 'riseIn .5s cubic-bezier(.16,1,.3,1) both',
                  animationDelay: a.delay,
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = 'var(--gold)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'var(--line)';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '9px' }}>
                  <span style={{ width: '26px', height: '26px', borderRadius: '8px', background: a.tone, color: a.toneText, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px' }}>
                    <LucideDynamicIcon name={a.icon} />
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '.05em', color: a.toneText }}>{a.tag}</span>
                </div>
                <div style={{ fontSize: '14.5px', fontWeight: 600, color: 'var(--text)' }}>{a.label}</div>
                <div style={{ fontSize: '12.5px', color: 'var(--sage)', marginTop: '3px' }}>{a.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="fr" style={{ fontSize: '19px', fontWeight: 600, marginBottom: '16px' }}>
            Activity
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {activity.map((e) => (
              <div key={e.who + e.time} style={{ display: 'flex', gap: '12px', padding: '11px 0', borderBottom: '1px solid var(--line)', animation: 'fadeIn .5s both', animationDelay: e.delay }}>
                <span style={{ width: '30px', height: '30px', borderRadius: '9px', background: 'var(--panel)', border: '1px solid var(--line)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', flex: 'none' }}>
                  <LucideDynamicIcon name={e.icon} />
                </span>
                <div style={{ fontSize: '13px', lineHeight: 1.45, color: 'var(--text)' }}>
                  <b style={{ fontWeight: 600 }}>{e.who}</b> <span style={{ color: 'var(--sage)' }}>{e.action}</span>
                  <span style={{ display: 'block', color: 'var(--muted)', fontSize: '11.5px', marginTop: '2px' }}>{e.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
