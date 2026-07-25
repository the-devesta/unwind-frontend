'use client';

import React, { useState, useEffect } from 'react';
import { Squircle } from '@squircle-js/react';
import { FormState } from '@/lib/types';
import { UnwindLogo } from './UnwindLogo';
import { LucideDynamicIcon } from './LucideDynamicIcon';
import { fmt } from '@/lib/initialData';

interface OnboardingProps {
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  step: number;
  setStep: (step: number) => void;
  dir: number;
  setDir: (dir: number) => void;
  enterApp: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({
  form,
  setForm,
  step,
  setStep,
  dir,
  setDir,
  enterApp,
}) => {
  const [quoteDisplay, setQuoteDisplay] = useState<number>(0);

  const disciplines = ['Full-stack developer', 'Designer', 'Agency owner', 'Consultant'];

  const exps = [
    {
      id: 'fresh' as const,
      icon: 'sprout',
      title: 'Just starting out',
      sub: '0–2 years · building a portfolio',
      label: 'Fresher · priced to win',
      caption: 'Priced to win your first clients — never undercut.',
      targetRate: 45000,
    },
    {
      id: 'growing' as const,
      icon: 'trending-up',
      title: 'Finding my rhythm',
      sub: '2–5 years · a steady client flow',
      label: 'Growing · mid-market',
      caption: 'Matched to steady, mid-market projects.',
      targetRate: 120000,
    },
    {
      id: 'senior' as const,
      icon: 'crown',
      title: 'Seasoned',
      sub: '5+ years · premium, high-trust work',
      label: 'Senior · premium',
      caption: 'A premium rate for senior, high-trust work.',
      targetRate: 280000,
    },
  ];

  const rates = [
    { id: 'invoices' as const, icon: 'receipt', title: 'From my past invoices', sub: 'Most accurate — learns your real numbers' },
    { id: 'hourly' as const, icon: 'clock', title: 'A day / hourly rate', sub: "I'll set one rate and scale from there" },
    { id: 'later' as const, icon: 'wand-2', title: 'Just estimate for now', sub: 'Use market ranges, refine later' },
  ];

  const pickExp = (id: 'fresh' | 'growing' | 'senior') => {
    const target = exps.find((e) => e.id === id)?.targetRate || 0;
    setForm((prev) => ({ ...prev, experience: id }));
    animateQuote(target);
  };

  const animateQuote = (target: number) => {
    const from = quoteDisplay;
    const start = performance.now();
    const dur = 900;

    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setQuoteDisplay(Math.round(from + (target - from) * e));
      if (p < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const curExp = exps.find((e) => e.id === form.experience);
  const firstName = form.name.trim().split(' ')[0];
  const pInit = form.name.trim()
    ? (
        (form.name.trim().split(' ')[0][0] || '') +
        (form.name.trim().split(' ')[1] ? form.name.trim().split(' ')[1][0] : '')
      ).toUpperCase()
    : 'U';

  const nextStep = () => {
    if (step < 3) {
      setDir(1);
      setStep(step + 1);
    } else {
      enterApp();
    }
  };

  const prevStep = () => {
    if (step > 0) {
      setDir(-1);
      setStep(step - 1);
    }
  };

  const stepBars = [0, 1, 2, 3].map((i) => ({
    w: i === step ? '34px' : '10px',
    bg: i <= step ? 'var(--gold)' : 'var(--line)',
  }));

  const readyChecks = [
    { label: 'Workspace created', delay: '250ms' },
    { label: 'AI tuned to your pricing', delay: '350ms' },
    { label: '6 sample clients loaded', delay: '450ms' },
  ];

  const previewLines = curExp
    ? [
        { l: 'Discovery & UX', a: fmt(Math.round(quoteDisplay * 0.22)), d: '0ms' },
        { l: 'Design & build', a: fmt(Math.round(quoteDisplay * 0.6)), d: '90ms' },
        { l: 'QA & handover', a: fmt(Math.round(quoteDisplay * 0.18)), d: '180ms' },
      ]
    : [];

  const stepAnim = `${dir >= 0 ? 'stepIn' : 'stepInB'} .6s cubic-bezier(.16,1,.3,1) both`;

  return (
    <div style={{ height: '100vh', display: 'grid', gridTemplateColumns: '1.1fr .9fr', background: 'var(--bg)' }}>
      {/* Left Column: Form Steps */}
      <div style={{ padding: '40px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(var(--dot) 1.1px,transparent 1.1px)',
            backgroundSize: '26px 26px',
            WebkitMaskImage: 'radial-gradient(120% 95% at 18% 88%,#000,transparent 68%)',
            maskImage: 'radial-gradient(120% 95% at 18% 88%,#000,transparent 68%)',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative' }}>
          <UnwindLogo width={34} height={34} strokeColor="var(--text)" dotColor="#C9A24B" animated />
          <span className="fr" style={{ fontWeight: 600, fontSize: '21px' }}>
            Unwind
          </span>
        </div>

        <div style={{ position: 'relative' }}>
          {step === 0 && (
            <div style={{ animation: stepAnim }}>
              <div style={{ fontSize: '12px', letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 600, marginBottom: '22px' }}>
                01 — Studio
              </div>
              <h1 className="fr" style={{ fontWeight: 500, fontSize: 'clamp(32px,3.6vw,50px)', lineHeight: 1, letterSpacing: '-.02em', margin: '0 0 22px', maxWidth: '18ch' }}>
                <span className="rev">
                  <span style={{ animationDelay: '.05s' }}>Let&apos;s</span>
                </span>{' '}
                <span className="rev">
                  <span style={{ animationDelay: '.12s' }}>set</span>
                </span>{' '}
                <span className="rev">
                  <span style={{ animationDelay: '.19s' }}>up</span>
                </span>{' '}
                <span className="rev">
                  <span style={{ animationDelay: '.26s', color: 'var(--gold)', fontStyle: 'italic' }}>your</span>
                </span>{' '}
                <span className="rev">
                  <span style={{ animationDelay: '.33s', color: 'var(--gold)', fontStyle: 'italic' }}>studio.</span>
                </span>
              </h1>

              <div style={{ maxWidth: '400px', animation: 'riseIn .6s .35s both' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '9px', color: 'var(--sage)' }}>
                  What should clients call you?
                </label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Aarav Mehta"
                  style={{
                    width: '100%',
                    padding: '15px 17px',
                    border: '1px solid var(--line)',
                    borderRadius: '12px',
                    fontSize: '16px',
                    background: 'var(--panel)',
                    color: 'var(--text)',
                    marginBottom: '24px',
                    transition: 'border-color .25s,box-shadow .25s,background .25s',
                  }}
                />

                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '9px', color: 'var(--sage)' }}>
                  What do you do?
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px' }}>
                  {disciplines.map((name) => {
                    const on = form.discipline === name;
                    return (
                      <button
                        key={name}
                        onClick={() => setForm((prev) => ({ ...prev, discipline: name }))}
                        style={{
                          padding: '10px 16px',
                          borderRadius: '22px',
                          fontSize: '14px',
                          fontWeight: 500,
                          cursor: 'pointer',
                          transition: 'transform .2s cubic-bezier(.34,1.5,.5,1),background .25s,border-color .25s,color .25s',
                          border: `1px solid ${on ? 'var(--gold)' : 'var(--line)'}`,
                          background: on ? 'var(--gold)' : 'var(--panel)',
                          color: on ? 'var(--on-accent)' : 'var(--text)',
                        }}
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div style={{ animation: stepAnim }}>
              <div style={{ fontSize: '12px', letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 600, marginBottom: '22px' }}>
                02 — Experience
              </div>
              <h1 className="fr" style={{ fontWeight: 500, fontSize: 'clamp(36px,4.6vw,60px)', lineHeight: 1, letterSpacing: '-.02em', margin: '0 0 12px', maxWidth: '16ch' }}>
                How long have you <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>been at this?</span>
              </h1>
              <div style={{ color: 'var(--sage)', fontSize: '15.5px', marginBottom: '26px', maxWidth: '44ch', animation: 'riseIn .5s .15s both' }}>
                Freshers priced to win, seniors never underquoting — this tunes every AI quote.
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '11px', maxWidth: '440px' }}>
                {exps.map((e, i) => {
                  const on = form.experience === e.id;
                  return (
                    <button
                      key={e.id}
                      onClick={() => pickExp(e.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        textAlign: 'left',
                        display: 'block',
                        width: '100%',
                      }}
                    >
                      <Squircle
                        cornerRadius={14}
                        cornerSmoothing={0.7}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '15px',
                          padding: '16px 18px',
                          transition: 'transform .2s cubic-bezier(.34,1.5,.5,1),background .3s,border-color .3s',
                          border: `1.5px solid ${on ? 'var(--gold)' : 'var(--line)'}`,
                          background: on ? 'var(--gold-soft)' : 'var(--panel)',
                          animation: 'riseIn .55s cubic-bezier(.16,1,.3,1) both',
                          animationDelay: `${i * 70 + 150}ms`,
                        }}
                      >
                      <span
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '11px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '19px',
                          background: on ? 'var(--gold)' : 'var(--panel2)',
                          color: on ? 'var(--on-accent)' : 'var(--sage)',
                          flex: 'none',
                        }}
                      >
                        <LucideDynamicIcon name={e.icon} />
                      </span>
                      <span style={{ flex: 1 }}>
                        <span style={{ display: 'block', fontWeight: 600, fontSize: '15.5px', color: 'var(--text)' }}>
                          {e.title}
                        </span>
                        <span style={{ display: 'block', fontSize: '13px', color: 'var(--sage)', marginTop: '2px' }}>
                          {e.sub}
                        </span>
                      </span>
                      <span style={{ color: 'var(--gold)', opacity: on ? 1 : 0, transition: 'opacity .2s' }}>
                        <LucideDynamicIcon name="check-circle-2" />
                      </span>
                    </Squircle>
                  </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ animation: stepAnim }}>
              <div style={{ fontSize: '12px', letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 600, marginBottom: '22px' }}>
                03 — Pricing
              </div>
              <h1 className="fr" style={{ fontWeight: 500, fontSize: 'clamp(36px,4.6vw,60px)', lineHeight: 1, letterSpacing: '-.02em', margin: '0 0 12px', maxWidth: '15ch' }}>
                Teach Unwind <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>your rates.</span>
              </h1>
              <div style={{ color: 'var(--sage)', fontSize: '15.5px', marginBottom: '26px', maxWidth: '42ch', animation: 'riseIn .5s .15s both' }}>
                So AI quotes sound like you — never a generic market average.
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '11px', maxWidth: '440px' }}>
                {rates.map((r, i) => {
                  const on = form.rate === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => setForm((prev) => ({ ...prev, rate: r.id }))}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '15px',
                        textAlign: 'left',
                        padding: '16px 18px',
                        borderRadius: '14px',
                        cursor: 'pointer',
                        transition: 'transform .2s cubic-bezier(.34,1.5,.5,1),background .3s,border-color .3s',
                        border: `1.5px solid ${on ? 'var(--gold)' : 'var(--line)'}`,
                        background: on ? 'var(--gold-soft)' : 'var(--panel)',
                        animation: 'riseIn .55s cubic-bezier(.16,1,.3,1) both',
                        animationDelay: `${i * 70 + 150}ms`,
                      }}
                    >
                      <span
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '11px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '19px',
                          background: on ? 'var(--gold)' : 'var(--panel2)',
                          color: on ? 'var(--on-accent)' : 'var(--sage)',
                          flex: 'none',
                        }}
                      >
                        <LucideDynamicIcon name={r.icon} />
                      </span>
                      <span style={{ flex: 1 }}>
                        <span style={{ display: 'block', fontWeight: 600, fontSize: '15.5px', color: 'var(--text)' }}>
                          {r.title}
                        </span>
                        <span style={{ display: 'block', fontSize: '13px', color: 'var(--sage)', marginTop: '2px' }}>
                          {r.sub}
                        </span>
                      </span>
                      <span style={{ color: 'var(--gold)', opacity: on ? 1 : 0, transition: 'opacity .2s' }}>
                        <LucideDynamicIcon name="check-circle-2" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ animation: stepAnim }}>
              <div
                style={{
                  width: '82px',
                  height: '82px',
                  borderRadius: '22px',
                  background: 'var(--forest)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '26px',
                  animation: 'popIn .6s cubic-bezier(.34,1.56,.6,1) both',
                }}
              >
                <UnwindLogo width={52} height={52} strokeColor="var(--cream)" dotColor="var(--gold)" animated />
              </div>
              <h1 className="fr" style={{ fontWeight: 500, fontSize: 'clamp(40px,5vw,64px)', lineHeight: 1, letterSpacing: '-.02em', margin: '0 0 14px' }}>
                You&apos;re <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>all set</span>
                {firstName ? `, ${firstName}` : ''}.
              </h1>
              <div style={{ color: 'var(--sage)', fontSize: '15.5px', marginBottom: '28px', maxWidth: '40ch', lineHeight: 1.6, animation: 'riseIn .5s .15s both' }}>
                We&apos;ve loaded six sample clients so you can feel the workspace. Clear them anytime.
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
                {readyChecks.map((c) => (
                  <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: '13px', fontSize: '15px', color: 'var(--text)', animation: 'riseIn .5s cubic-bezier(.16,1,.3,1) both', animationDelay: c.delay }}>
                    <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--gold-soft)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', flex: 'none' }}>
                      <LucideDynamicIcon name="check" />
                    </span>
                    {c.label}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer controls */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '20px' }}>
          {step > 0 && (
            <button
              onClick={prevStep}
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                border: '1px solid var(--line)',
                background: 'var(--panel)',
                color: 'var(--text)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                transition: 'background .2s, transform .18s',
              }}
            >
              <LucideDynamicIcon name="arrow-left" />
            </button>
          )}

          <button
            onClick={nextStep}
            style={{
              flex: 1,
              maxWidth: '440px',
              padding: '16px 24px',
              borderRadius: '14px',
              border: 'none',
              background: 'var(--gold)',
              color: 'var(--on-accent)',
              fontSize: '15.5px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'transform .18s cubic-bezier(.34,1.5,.5,1),background .2s',
            }}
          >
            <span>{step < 3 ? 'Continue' : 'Enter Unwind'}</span>
            <LucideDynamicIcon name="arrow-right" />
          </button>

          <div style={{ display: 'flex', gap: '7px', marginLeft: 'auto' }}>
            {stepBars.map((b, idx) => (
              <div
                key={idx}
                style={{
                  width: b.w,
                  height: '7px',
                  borderRadius: '20px',
                  background: b.bg,
                  transition: 'width .5s cubic-bezier(.34,1.4,.5,1),background .4s',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Live Quote Preview */}
      <div style={{ background: 'var(--bg2)', borderLeft: '1px solid var(--line)', padding: '44px 46px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(var(--dot) 1.1px,transparent 1.1px)',
            backgroundSize: '26px 26px',
            WebkitMaskImage: 'radial-gradient(115% 85% at 82% 28%,#000,transparent 70%)',
            maskImage: 'radial-gradient(115% 85% at 82% 28%,#000,transparent 70%)',
          }}
        />

        <div style={{ position: 'relative', width: '100%', maxWidth: '372px', margin: '0 auto' }}>
          <div style={{ fontSize: '11.5px', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '16px' }}>
            Live preview · your first quote
          </div>

          <div
            style={{
              background: 'var(--panel)',
              border: '1px solid var(--line)',
              borderRadius: '24px',
              overflow: 'hidden',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 34px 80px -34px rgba(0,0,0,.7)',
              animation: 'cardIn .6s cubic-bezier(.34,1.4,.5,1) both',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '17px 22px', borderBottom: '1px solid var(--line)', background: 'rgba(240,237,226,.03)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                <UnwindLogo width={22} height={22} strokeColor="var(--text)" dotColor="var(--gold)" />
                <span className="fr" style={{ fontWeight: 600, fontSize: '15px' }}>
                  Unwind
                </span>
              </div>
              <span style={{ fontSize: '10.5px', letterSpacing: '.1em', fontWeight: 700, color: 'var(--gold)', background: 'var(--gold-soft)', padding: '5px 11px', borderRadius: '20px' }}>
                QUOTE · DRAFT
              </span>
            </div>

            <div style={{ padding: '20px 22px' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', marginBottom: '15px' }}>
                <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: '11px', animation: 'sInL .5s cubic-bezier(.16,1,.3,1) both' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '13px', background: 'var(--gold)', color: 'var(--on-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '16px', flex: 'none' }}>
                    {pInit}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '9.5px', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '2px' }}>Prepared by</div>
                    <div className="fr" style={{ fontSize: '16px', fontWeight: 600, lineHeight: 1.1, color: form.name.trim() ? 'var(--text)' : 'var(--muted)', overflowWrap: 'anywhere' }}>
                      {form.name.trim() || 'Your name'}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--sage)', marginTop: '1px' }}>{form.discipline}</div>
                  </div>
                </div>

                {step >= 1 && (
                  <div style={{ textAlign: 'right', flex: 'none', maxWidth: '46%', animation: 'sInR .5s cubic-bezier(.16,1,.3,1) both' }}>
                    <div style={{ fontSize: '9.5px', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '2px' }}>Prepared for</div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)', lineHeight: 1.15 }}>Northwind Labs</div>
                    <div style={{ fontSize: '11.5px', color: 'var(--sage)', marginTop: '1px' }}>SaaS analytics dashboard</div>
                  </div>
                )}
              </div>

              {curExp && (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'var(--gold-soft)', border: '1px solid rgba(46,107,79,.32)', color: 'var(--gold)', borderRadius: '22px', padding: '6px 13px', fontSize: '12px', fontWeight: 600, marginBottom: '14px', animation: 'chipPop .5s cubic-bezier(.34,1.5,.5,1) both' }}>
                  <LucideDynamicIcon name="award" />
                  {curExp.label}
                </div>
              )}

              {curExp && (
                <div style={{ borderTop: '1px solid var(--line)', paddingTop: '12px', marginBottom: '2px' }}>
                  {previewLines.map((l) => (
                    <div key={l.l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', padding: '5px 0', color: 'var(--sage)', animation: 'sInL .45s cubic-bezier(.16,1,.3,1) both', animationDelay: l.d }}>
                      <span>{l.l}</span>
                      <span style={{ color: 'var(--text)', fontWeight: 600 }}>{l.a}</span>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '9.5px', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '4px' }}>Estimated total</div>
                    <div className="fr" style={{ fontSize: '34px', fontWeight: 600, letterSpacing: '-.02em', lineHeight: 1, color: form.name.trim() ? 'var(--text)' : 'var(--muted)' }}>
                      {curExp ? `₹${Number(quoteDisplay).toLocaleString('en-IN')}` : '₹ —'}
                    </div>
                  </div>
                  {curExp && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '10.5px', fontWeight: 700, color: 'var(--gold)', whiteSpace: 'nowrap', animation: 'fadeIn .5s both' }}>
                      <LucideDynamicIcon name="sparkles" /> AI drafted
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '9px', lineHeight: 1.5 }}>
                  {curExp ? 'Incl. 18% GST · valid 30 days · e-sign in portal' : 'Answer a couple of questions and your first AI quote appears here.'}
                </div>
              </div>
            </div>

            <div style={{ padding: '12px 22px', borderTop: '1px solid var(--line)', background: 'rgba(240,237,226,.03)', display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--muted)' }}>
              <span>Sent through your client portal</span>
              <span>GST-ready</span>
            </div>
          </div>

          <div style={{ marginTop: '24px', display: 'flex', gap: '22px', color: 'var(--muted)', fontSize: '12.5px' }}>
            <span>
              <b style={{ color: 'var(--gold)', fontWeight: 600 }}>10 min</b> setup
            </span>
            <span>
              <b style={{ color: 'var(--gold)', fontWeight: 600 }}>Free</b> · 10 clients
            </span>
            <span>
              <b style={{ color: 'var(--gold)', fontWeight: 600 }}>No card</b>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
