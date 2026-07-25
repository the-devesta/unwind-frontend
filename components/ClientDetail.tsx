'use client';

import React, { useState } from 'react';
import { Client, RouteType, AIStatusType } from '@/lib/types';
import { STAGE_NAMES, STAGE_ICONS, fmt } from '@/lib/initialData';
import { LucideDynamicIcon } from './LucideDynamicIcon';

interface ClientDetailProps {
  client: Client;
  navigate: (route: RouteType) => void;
  flash: (msg: string) => void;
}

export const ClientDetail: React.FC<ClientDetailProps> = ({ client, navigate, flash }) => {
  const [aiStatus, setAiStatus] = useState<AIStatusType>('idle');

  const curStageName = STAGE_NAMES[client.stage] || 'Lead';

  const steps = STAGE_NAMES.map((name, idx) => {
    const done = idx < client.stage;
    const isCur = idx === client.stage;
    return {
      name,
      icon: done ? 'check' : STAGE_ICONS[idx],
      flex: idx < 5 ? '1' : '0 0 auto',
      line: idx < 5,
      bg: done ? 'var(--gold)' : isCur ? 'var(--gold)' : 'var(--panel)',
      color: done || isCur ? 'var(--on-accent)' : 'var(--muted)',
      border: done || isCur ? 'var(--gold)' : 'var(--line)',
      labelColor: isCur ? 'var(--gold)' : 'var(--sage)',
      fill: done ? '100%' : '0%',
      delay: `${idx * 90}ms`,
      anim: isCur
        ? 'popIn .5s cubic-bezier(.34,1.5,.6,1) both, pulseRing 2.4s ease-out 1s infinite'
        : 'popIn .45s cubic-bezier(.34,1.5,.6,1) both',
    };
  });

  const invStyle = (st: string) => {
    switch (st) {
      case 'Paid':
        return ['rgba(127,199,155,.15)', 'var(--green)'];
      case 'Overdue':
        return ['rgba(232,137,111,.16)', 'var(--red)'];
      case 'Sent':
        return ['var(--gold-soft)', 'var(--gold)'];
      case 'Draft':
        return ['rgba(157,171,159,.16)', 'var(--sage)'];
      default:
        return ['rgba(127,199,155,.15)', 'var(--green)'];
    }
  };

  const aiGenerate = () => {
    setAiStatus('thinking');
    setTimeout(() => {
      setAiStatus('done');
    }, 1500);
  };

  const aiSend = () => {
    setAiStatus('idle');
    flash(`Quote sent to ${client.name}`);
  };

  const aiLines = [
    { label: 'Discovery & UX (2 wks)', amount: '₹95,000', delay: '0ms' },
    { label: 'Build — 4 dashboards', amount: '₹2,60,000', delay: '90ms' },
    { label: 'QA + handover', amount: '₹65,000', delay: '180ms' },
  ];

  return (
    <div style={{ animation: 'fadeIn .4s both' }}>
      <button
        onClick={() => navigate('clients')}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '7px',
          background: 'none',
          border: 'none',
          color: 'var(--sage)',
          fontSize: '13.5px',
          fontWeight: 600,
          cursor: 'pointer',
          marginBottom: '22px',
          padding: 0,
          transition: 'color .2s',
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.color = 'var(--gold)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.color = 'var(--sage)';
        }}
      >
        <LucideDynamicIcon name="arrow-left" />
        All clients
      </button>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', marginBottom: '30px' }}>
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'var(--gold-soft)',
            color: 'var(--gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '23px',
            flex: 'none',
            animation: 'popIn .5s cubic-bezier(.34,1.5,.6,1) both',
          }}
        >
          {client.initials}
        </div>
        <div style={{ flex: 1 }}>
          <h1 className="fr" style={{ fontSize: '34px', fontWeight: 600, letterSpacing: '-.02em', margin: 0, lineHeight: 1 }}>
            {client.company}
          </h1>
          <div style={{ fontSize: '14.5px', color: 'var(--sage)', marginTop: '8px' }}>
            {client.name} · {client.desc}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="fr" style={{ fontSize: '28px', fontWeight: 600, letterSpacing: '-.01em' }}>
            {fmt(client.value)}
          </div>
          <div style={{ fontSize: '12.5px', color: 'var(--muted)' }}>project value</div>
        </div>
      </div>

      {/* Lifecycle strip */}
      <div style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '16px', padding: '26px 28px', marginBottom: '26px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '22px' }}>
          <span style={{ fontSize: '11.5px', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 600 }}>
            Lifecycle
          </span>
          <span style={{ fontSize: '13px', color: 'var(--gold)', fontWeight: 600 }}>{curStageName}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {steps.map((st, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', flex: st.flex }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '9px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '15px',
                    flex: 'none',
                    background: st.bg,
                    color: st.color,
                    border: `2px solid ${st.border}`,
                    transition: 'all .3s',
                    animation: st.anim,
                  }}
                >
                  <LucideDynamicIcon name={st.icon} />
                </div>
                <span style={{ fontSize: '11.5px', fontWeight: 600, color: st.labelColor, whiteSpace: 'nowrap' }}>{st.name}</span>
              </div>
              {st.line && (
                <div style={{ flex: 1, height: '2px', margin: '0 5px', marginBottom: '24px', background: 'var(--line)', position: 'relative', overflow: 'hidden' }}>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'var(--gold)',
                      width: st.fill,
                      transform: 'scaleX(0)',
                      transformOrigin: 'left',
                      animation: 'growW .6s cubic-bezier(.16,1,.3,1) both',
                      animationDelay: st.delay,
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Grid: AI quotation + timeline & sidebar facts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 330px', gap: '26px' }}>
        <div>
          {client.stage <= 1 && (
            <div style={{ background: 'linear-gradient(140deg,#22493A,#12261C)', border: '1px solid rgba(255,255,255,.16)', borderRadius: '16px', padding: '24px 26px', marginBottom: '20px', overflow: 'hidden', color: '#F0EDE2' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '8px' }}>
                <LucideDynamicIcon name="sparkles" style={{ color: '#8FD3AB' }} />
                <span style={{ fontSize: '11px', letterSpacing: '.1em', textTransform: 'uppercase', color: '#8FD3AB', fontWeight: 700 }}>
                  AI quotation
                </span>
              </div>

              {aiStatus === 'idle' && (
                <>
                  <div className="fr" style={{ fontSize: '21px', marginBottom: '7px' }}>
                    Draft a quote in your voice.
                  </div>
                  <div style={{ fontSize: '13.5px', color: '#B4C0B6', marginBottom: '18px', lineHeight: 1.55, maxWidth: '46ch' }}>
                    Built from your rates, past invoices, and this brief — not a generic average.
                  </div>
                  <button
                    onClick={aiGenerate}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '12px 20px',
                      borderRadius: '11px',
                      border: 'none',
                      background: '#F0EDE2',
                      color: '#12261C',
                      fontWeight: 600,
                      fontSize: '14px',
                      cursor: 'pointer',
                      transition: 'transform .18s cubic-bezier(.34,1.5,.5,1),background .2s',
                    }}
                    onMouseDown={(e) => {
                      e.currentTarget.style.transform = 'scale(.97)';
                    }}
                    onMouseUp={(e) => {
                      e.currentTarget.style.transform = 'none';
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = '#FFFFFF';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = '#F0EDE2';
                    }}
                  >
                    <LucideDynamicIcon name="sparkles" />
                    Generate quote
                  </button>
                </>
              )}

              {aiStatus === 'thinking' && (
                <>
                  <div className="fr" style={{ fontSize: '21px', marginBottom: '16px' }}>
                    Reading the brief…
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ height: '12px', borderRadius: '6px', width: '92%', background: 'linear-gradient(90deg,rgba(255,255,255,.06) 25%,rgba(127,199,155,.4) 50%,rgba(255,255,255,.06) 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.2s infinite' }} />
                    <div style={{ height: '12px', borderRadius: '6px', width: '72%', background: 'linear-gradient(90deg,rgba(255,255,255,.06) 25%,rgba(127,199,155,.4) 50%,rgba(255,255,255,.06) 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.2s infinite .15s' }} />
                    <div style={{ height: '12px', borderRadius: '6px', width: '82%', background: 'linear-gradient(90deg,rgba(255,255,255,.06) 25%,rgba(127,199,155,.4) 50%,rgba(255,255,255,.06) 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.2s infinite .3s' }} />
                  </div>
                </>
              )}

              {aiStatus === 'done' && (
                <div style={{ animation: 'riseIn .5s cubic-bezier(.16,1,.3,1) both' }}>
                  <div className="fr" style={{ fontSize: '21px', marginBottom: '14px' }}>
                    Suggested quote
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '18px' }}>
                    {aiLines.map((l) => (
                      <div key={l.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px', color: '#B4C0B6', borderBottom: '1px solid rgba(255,255,255,.12)', paddingBottom: '9px', animation: 'riseIn .45s both', animationDelay: l.delay }}>
                        <span>{l.label}</span>
                        <span style={{ fontWeight: 600, color: '#F0EDE2' }}>{l.amount}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontSize: '12px', color: '#90A096' }}>Total, GST incl.</div>
                      <div className="fr" style={{ fontSize: '28px', fontWeight: 600, color: '#8FD3AB' }}>
                        ₹4,20,000
                      </div>
                    </div>
                    <button
                      onClick={aiSend}
                      style={{
                        padding: '12px 20px',
                        borderRadius: '11px',
                        border: 'none',
                        background: 'var(--cream)',
                        color: 'var(--forest-deep)',
                        fontWeight: 600,
                        fontSize: '14px',
                        cursor: 'pointer',
                      }}
                    >
                      Send to client
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="fr" style={{ fontSize: '19px', fontWeight: 600, marginBottom: '16px' }}>
            Timeline
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {client.timeline.map((t, i) => (
              <div key={i} style={{ display: 'flex', gap: '15px', animation: 'riseIn .5s cubic-bezier(.16,1,.3,1) both', animationDelay: `${i * 100}ms` }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 'none' }}>
                  <span
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      background: i === 0 ? 'var(--gold)' : 'var(--panel)',
                      color: i === 0 ? 'var(--on-accent)' : 'var(--gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '14px',
                    }}
                  >
                    <LucideDynamicIcon name={t.icon} />
                  </span>
                  <span style={{ width: '2px', flex: 1, background: 'var(--line)', margin: '5px 0', minHeight: '18px' }} />
                </div>
                <div style={{ paddingBottom: '22px' }}>
                  <div style={{ fontSize: '14.5px', fontWeight: 600, color: 'var(--text)' }}>{t.title}</div>
                  <div style={{ fontSize: '13px', color: 'var(--sage)', marginTop: '3px', lineHeight: 1.5 }}>{t.text}</div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '5px' }}>{t.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="fr" style={{ fontSize: '19px', fontWeight: 600, marginBottom: '16px' }}>
            Invoices
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '11px', marginBottom: '26px' }}>
            {client.invoices.map((iv, i) => {
              const st = invStyle(iv.status);
              return (
                <div key={iv.id} style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '13px', padding: '16px 17px', animation: 'riseIn .5s both', animationDelay: `${i * 80}ms` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px' }}>
                    <span style={{ fontSize: '12.5px', color: 'var(--muted)', fontWeight: 600 }}>{iv.id}</span>
                    <span style={{ fontSize: '12px', fontWeight: 600, padding: '3px 11px', borderRadius: '20px', background: st[0], color: st[1] }}>{iv.status}</span>
                  </div>
                  <div className="fr" style={{ fontSize: '21px', fontWeight: 600 }}>
                    {fmt(iv.amount)}
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--sage)', marginTop: '3px' }}>{iv.date}</div>
                </div>
              );
            })}
          </div>

          <div style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '13px', padding: '17px' }}>
            <div style={{ fontSize: '11.5px', letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 600, marginBottom: '13px' }}>
              Quick facts
            </div>
            {client.facts.map((f, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px', padding: '8px 0', borderBottom: '1px solid var(--line)' }}>
                <span style={{ color: 'var(--sage)' }}>{f.k}</span>
                <span style={{ fontWeight: 600, color: 'var(--text)' }}>{f.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
