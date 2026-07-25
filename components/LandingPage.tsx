'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Squircle } from '@squircle-js/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { UnwindLogo } from './UnwindLogo';
import CardNav, { CardNavItem } from './CardNav';

export const LandingPage: React.FC = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let animationFrameId: number;

    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  const cardNavItems: CardNavItem[] = [
    {
      label: 'Product',
      bgColor: '#1E3A2B',
      textColor: '#F6F4EC',
      links: [
        { label: 'AI Quotations', href: '#showcase', ariaLabel: 'AI Quotations' },
        { label: 'Client Portal', href: '#showcase', ariaLabel: 'Client Portal' },
        { label: 'Dev Linkage', href: '#showcase', ariaLabel: 'Dev Linkage' },
      ],
    },
    {
      label: 'Lifecycle',
      bgColor: '#3E6B52',
      textColor: '#F6F4EC',
      links: [
        { label: '6-Stage Process', href: '#lifecycle', ariaLabel: '6 Stage Process' },
        { label: 'Maintenance & SLA', href: '#showcase', ariaLabel: 'Maintenance SLA' },
      ],
    },
    {
      label: 'Pricing',
      bgColor: '#0E1D15',
      textColor: '#F0EDE2',
      links: [
        { label: 'Free Tier (₹0)', href: '#pricing', ariaLabel: 'Free Tier' },
        { label: 'Starter (₹499)', href: '#pricing', ariaLabel: 'Starter Tier' },
        { label: 'Team (₹1,999)', href: '#pricing', ariaLabel: 'Team Tier' },
      ],
    },
  ];

  return (
    <div
      style={{
        background: 'var(--bg, #F1F4F0)',
        color: 'var(--ink, #1E3D2F)',
        fontFamily: 'Inter, sans-serif',
        minHeight: '100vh',
        position: 'relative',
      }}
    >
      {/* FLOATING CARD NAVBAR */}
      <CardNav
        items={cardNavItems}
        baseColor="#FBFAF6"
        menuColor="#1E3D2F"
        buttonBgColor="#FFFFFF"
        buttonTextColor="#1E3D2F"
        ctaText="Start free"
        ctaHref="/onboard"
      />

      {/* HERO */}
      <header style={{ padding: '128px 0 40px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 28px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr .85fr', gap: '56px', alignItems: 'center' }}>
            <div>
              <Squircle
                cornerRadius={999}
                cornerSmoothing={0.7}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--surface, #FBFAF6)',
                  border: '1px solid var(--line, #DCE3DA)',
                  padding: '8px 16px',
                  fontSize: '13px',
                  color: 'var(--muted, #5E6E62)',
                  marginBottom: '28px',
                }}
              >
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--gold, #C9A24B)', display: 'inline-block' }} />
                Free for your first 10 clients — no card needed
              </Squircle>

              <h1
                className="font-fraunces-bold"
                style={{
                  fontWeight: 600,
                  fontSize: 'clamp(42px,5.4vw,76px)',
                  lineHeight: 1.02,
                  letterSpacing: '-.02em',
                  margin: '0 0 22px',
                }}
              >
                Client work,
                <br />
                off your plate.
              </h1>

              <p style={{ fontSize: '18px', lineHeight: 1.6, color: 'var(--muted, #5E6E62)', maxWidth: '46ch', marginBottom: '34px' }}>
                Unwind runs your quotations, contracts, invoices, and client updates with AI — so the admin stops living in your head and starts living in one calm, shared workspace.
              </p>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
                <Link href="/onboard" style={{ textDecoration: 'none' }}>
                  <Squircle
                    cornerRadius={12}
                    cornerSmoothing={0.7}
                    style={{
                      background: 'var(--forest, #1E3D2F)',
                      color: '#F6F4EC',
                      padding: '15px 28px',
                      fontSize: '15px',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      display: 'inline-block',
                    }}
                  >
                    Start free — no card needed
                  </Squircle>
                </Link>
                <a href="#lifecycle" style={{ textDecoration: 'none', display: 'inline-block' }}>
                  <Squircle
                    cornerRadius={12}
                    cornerSmoothing={0.7}
                    style={{
                      padding: '14px 24px',
                      fontSize: '15px',
                      fontWeight: 600,
                      border: '1px solid var(--line, #DCE3DA)',
                      color: 'var(--forest, #1E3D2F)',
                      background: 'var(--surface, #FBFAF6)',
                      display: 'inline-block',
                    }}
                  >
                    See how it works
                  </Squircle>
                </a>
              </div>

              <div style={{ fontSize: '13px', color: 'var(--muted, #5E6E62)', marginTop: '16px' }}>
                Ten minutes to set up. Free forever for your first 10 clients.
              </div>
            </div>

            {/* RIGHT SIDE ANIMATED SWIRL LOGO */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UnwindLogo width={340} height={340} strokeColor="#1E3D2F" dotColor="#C9A24B" animated />
            </div>
          </div>

          <hr style={{ marginTop: '56px', border: 'none', borderTop: '1px solid var(--line, #DCE3DA)' }} />
        </div>
      </header>

      {/* INTRO */}
      <section style={{ padding: '80px 0' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 28px', display: 'grid', gridTemplateColumns: '.9fr 1.6fr', gap: '56px' }}>
          <div>
            <div style={{ fontSize: '12.5px', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--muted, #5E6E62)', fontWeight: 600 }}>
              Why we built this
            </div>
          </div>

          <div>
            <div className="fr" style={{ fontWeight: 500, fontSize: 'clamp(22px,3vw,32px)', lineHeight: 1.35, letterSpacing: '-.01em' }}>
              Most freelancers didn&apos;t get into this work to become{' '}
              <span style={{ color: 'var(--gold, #C9A24B)', fontStyle: 'italic', fontWeight: 400 }}>an admin department</span>. But somewhere between the third quotation revision and the fifth invoice reminder, that&apos;s exactly what happens.
            </div>

            <div style={{ display: 'flex', gap: '40px', marginTop: '36px', flexWrap: 'wrap' }}>
              <div>
                <div className="fr" style={{ fontSize: '32px', fontWeight: 600, color: 'var(--ink, #1E3D2F)' }}>
                  4-in-1
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--muted, #5E6E62)', maxWidth: '20ch', marginTop: '4px' }}>
                  tools replaced — CRM, invoicing, e-signature, client portal
                </div>
              </div>

              <div>
                <div className="fr" style={{ fontSize: '32px', fontWeight: 600, color: 'var(--ink, #1E3D2F)' }}>
                  73%
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--muted, #5E6E62)', maxWidth: '20ch', marginTop: '4px' }}>
                  of freelancer hours lost to admin, not billable work
                </div>
              </div>

              <div>
                <div className="fr" style={{ fontSize: '32px', fontWeight: 600, color: 'var(--ink, #1E3D2F)' }}>
                  10
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--muted, #5E6E62)', maxWidth: '20ch', marginTop: '4px' }}>
                  clients managed free before you pay anything
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOWCASE CASE STUDIES */}
      <section id="showcase" style={{ padding: '40px 0 80px' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 28px' }}>
          <div style={{ marginBottom: '56px' }}>
            <div style={{ fontSize: '12.5px', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted, #5E6E62)', marginBottom: '10px' }}>
              What changes
            </div>
            <div className="fr" style={{ fontWeight: 600, fontSize: 'clamp(26px,3.4vw,38px)', margin: 0, letterSpacing: '-.01em', maxWidth: '20ch' }}>
              Built around the parts that actually drain you.
            </div>
          </div>

          {/* Case 1 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center', padding: '52px 0', borderTop: '1px solid var(--line, #DCE3DA)' }}>
            <Squircle
              cornerRadius={22}
              cornerSmoothing={0.7}
              style={{
                aspectRatio: '4/3',
                background: 'var(--surface, #FBFAF6)',
                border: '1px solid var(--line, #DCE3DA)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', borderRadius: '50%', border: '1.5px solid var(--line, #DCE3DA)', width: '70%', height: '70%' }} />
              <UnwindLogo width={120} height={120} strokeColor="#1E3D2F" dotColor="#C9A24B" animated />
            </Squircle>
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
                <Squircle cornerRadius={999} cornerSmoothing={0.7} style={{ fontSize: '11.5px', padding: '5px 11px', background: 'var(--surface-2, #EFEDE3)', color: 'var(--muted, #5E6E62)', fontWeight: 600 }}>
                  AI-priced
                </Squircle>
                <Squircle cornerRadius={999} cornerSmoothing={0.7} style={{ fontSize: '11.5px', padding: '5px 11px', background: 'var(--surface-2, #EFEDE3)', color: 'var(--muted, #5E6E62)', fontWeight: 600 }}>
                  Quotations
                </Squircle>
              </div>
              <h3 className="fr" style={{ fontWeight: 600, fontSize: 'clamp(22px,2.6vw,30px)', margin: '0 0 14px', letterSpacing: '-.01em' }}>
                Pricing that knows your worth
              </h3>
              <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--muted, #5E6E62)', maxWidth: '44ch', marginBottom: '20px' }}>
                Quotes are built from your experience, portfolio, and past invoices — not a generic market average that scares off clients or undercuts freshers.
              </p>
              <a href="#pricing" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink, #1E3D2F)', textDecoration: 'none' }}>
                See how pricing works →
              </a>
            </div>
          </div>

          {/* Case 2 (Reverse) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center', padding: '52px 0', borderTop: '1px solid var(--line, #DCE3DA)' }}>
            <div style={{ order: 2 }}>
              <Squircle
                cornerRadius={22}
                cornerSmoothing={0.7}
                style={{
                  aspectRatio: '4/3',
                  background: 'var(--surface, #FBFAF6)',
                  border: '1px solid var(--line, #DCE3DA)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{ position: 'absolute', borderRadius: '50%', border: '1.5px solid var(--line, #DCE3DA)', width: '70%', height: '70%' }} />
                <UnwindLogo width={120} height={120} strokeColor="#1E3D2F" dotColor="#C9A24B" />
              </Squircle>
            </div>
            <div style={{ order: 1 }}>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
                <Squircle cornerRadius={999} cornerSmoothing={0.7} style={{ fontSize: '11.5px', padding: '5px 11px', background: 'var(--surface-2, #EFEDE3)', color: 'var(--muted, #5E6E62)', fontWeight: 600 }}>
                  Client-facing
                </Squircle>
                <Squircle cornerRadius={999} cornerSmoothing={0.7} style={{ fontSize: '11.5px', padding: '5px 11px', background: 'var(--surface-2, #EFEDE3)', color: 'var(--muted, #5E6E62)', fontWeight: 600 }}>
                  Portal
                </Squircle>
              </div>
              <h3 className="fr" style={{ fontWeight: 600, fontSize: 'clamp(22px,2.6vw,30px)', margin: '0 0 14px', letterSpacing: '-.01em' }}>
                Clients do more than watch
              </h3>
              <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--muted, #5E6E62)', maxWidth: '44ch', marginBottom: '20px' }}>
                They approve milestones, comment on deliverables, sign contracts, and pay — right in the portal, no more email threads.
              </p>
              <a href="#lifecycle" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink, #1E3D2F)', textDecoration: 'none' }}>
                Walk through the lifecycle →
              </a>
            </div>
          </div>

          {/* Case 3 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center', padding: '52px 0', borderTop: '1px solid var(--line, #DCE3DA)' }}>
            <Squircle
              cornerRadius={22}
              cornerSmoothing={0.7}
              style={{
                aspectRatio: '4/3',
                background: 'var(--surface, #FBFAF6)',
                border: '1px solid var(--line, #DCE3DA)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', borderRadius: '50%', border: '1.5px solid var(--line, #DCE3DA)', width: '70%', height: '70%' }} />
              <UnwindLogo width={120} height={120} strokeColor="#1E3D2F" dotColor="#C9A24B" />
            </Squircle>
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
                <Squircle cornerRadius={999} cornerSmoothing={0.7} style={{ fontSize: '11.5px', padding: '5px 11px', background: 'var(--surface-2, #EFEDE3)', color: 'var(--muted, #5E6E62)', fontWeight: 600 }}>
                  Dev linkage
                </Squircle>
                <Squircle cornerRadius={999} cornerSmoothing={0.7} style={{ fontSize: '11.5px', padding: '5px 11px', background: 'var(--surface-2, #EFEDE3)', color: 'var(--muted, #5E6E62)', fontWeight: 600 }}>
                  GitHub
                </Squircle>
              </div>
              <h3 className="fr" style={{ fontWeight: 600, fontSize: 'clamp(22px,2.6vw,30px)', margin: '0 0 14px', letterSpacing: '-.01em' }}>
                Progress your clients can see
              </h3>
              <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--muted, #5E6E62)', maxWidth: '44ch', marginBottom: '20px' }}>
                GitHub commits and deploy status show up automatically, translated into plain-language updates instead of raw activity logs.
              </p>
              <a href="#showcase" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink, #1E3D2F)', textDecoration: 'none' }}>
                See dev linkage →
              </a>
            </div>
          </div>

          {/* Case 4 (Reverse) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center', padding: '52px 0', borderTop: '1px solid var(--line, #DCE3DA)', borderBottom: '1px solid var(--line, #DCE3DA)' }}>
            <div style={{ order: 2 }}>
              <Squircle
                cornerRadius={22}
                cornerSmoothing={0.7}
                style={{
                  aspectRatio: '4/3',
                  background: 'var(--surface, #FBFAF6)',
                  border: '1px solid var(--line, #DCE3DA)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{ position: 'absolute', borderRadius: '50%', border: '1.5px solid var(--line, #DCE3DA)', width: '70%', height: '70%' }} />
                <UnwindLogo width={120} height={120} strokeColor="#1E3D2F" dotColor="#C9A24B" />
              </Squircle>
            </div>
            <div style={{ order: 1 }}>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
                <Squircle cornerRadius={999} cornerSmoothing={0.7} style={{ fontSize: '11.5px', padding: '5px 11px', background: 'var(--surface-2, #EFEDE3)', color: 'var(--muted, #5E6E62)', fontWeight: 600 }}>
                  Maintenance
                </Squircle>
                <Squircle cornerRadius={999} cornerSmoothing={0.7} style={{ fontSize: '11.5px', padding: '5px 11px', background: 'var(--surface-2, #EFEDE3)', color: 'var(--muted, #5E6E62)', fontWeight: 600 }}>
                  SLA
                </Squircle>
              </div>
              <h3 className="fr" style={{ fontWeight: 600, fontSize: 'clamp(22px,2.6vw,30px)', margin: '0 0 14px', letterSpacing: '-.01em' }}>
                Nothing drops after launch
              </h3>
              <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--muted, #5E6E62)', maxWidth: '44ch', marginBottom: '20px' }}>
                Retainers, SLA tracking, and renewal reminders keep the relationship going instead of ending at the final invoice.
              </p>
              <a href="#pricing" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink, #1E3D2F)', textDecoration: 'none' }}>
                See retainer plans →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* LIFECYCLE STRIP */}
      <section id="lifecycle" style={{ padding: '72px 0', background: 'var(--surface, #FBFAF6)', borderTop: '1px solid var(--line, #DCE3DA)', borderBottom: '1px solid var(--line, #DCE3DA)' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 28px' }}>
          <div style={{ fontSize: '12.5px', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted, #5E6E62)', marginBottom: '10px' }}>
            The lifecycle
          </div>
          <div className="fr" style={{ fontWeight: 600, fontSize: '26px', margin: '0 0 40px', letterSpacing: '-.01em' }}>
            One thread, from lead to long after launch.
          </div>
          <div style={{ position: 'relative', marginTop: '44px' }}>
            <div style={{ position: 'absolute', top: '17px', left: 0, right: 0, height: '2px', background: 'var(--line, #DCE3DA)', zIndex: 0 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 1, gap: '8px' }}>
              {[
                { step: '1', label: 'Lead' },
                { step: '2', label: 'Quote' },
                { step: '3', label: 'Contract' },
                { step: '4', label: 'Invoice' },
                { step: '5', label: 'Deliver' },
                { step: '✓', label: 'Maintain', highlight: true },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', flex: 1, textAlign: 'center' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: s.highlight ? 'var(--gold, #C9A24B)' : 'var(--bg, #F1F4F0)',
                      border: `2px solid ${s.highlight ? 'var(--gold, #C9A24B)' : 'var(--ink, #1E3D2F)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '14px',
                      color: s.highlight ? '#12261C' : 'var(--ink, #1E3D2F)',
                      fontWeight: 600,
                    }}
                  >
                    {s.step}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--muted, #5E6E62)', fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ padding: '80px 0' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 28px' }}>
          <div style={{ fontSize: '12.5px', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted, #5E6E62)', marginBottom: '10px' }}>
            Pricing
          </div>
          <div className="fr" style={{ fontWeight: 600, fontSize: '26px', margin: 0, letterSpacing: '-.01em' }}>
            Start free. Grow into it.
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '20px', marginTop: '44px' }}>
            {/* Free */}
            <Squircle
              cornerRadius={20}
              cornerSmoothing={0.7}
              style={{ background: 'var(--surface, #FBFAF6)', border: '1px solid var(--line, #DCE3DA)', padding: '32px 26px', display: 'flex', flexDirection: 'column' }}
            >
              <div className="fr" style={{ fontSize: '19px', fontWeight: 600, marginBottom: '6px' }}>
                Free
              </div>
              <div style={{ fontSize: '32px', fontWeight: 700, marginBottom: '4px' }}>₹0</div>
              <div style={{ fontSize: '13px', color: 'var(--muted, #5E6E62)', marginBottom: '24px' }}>1 user · 10 clients · 15 projects</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', fontSize: '13.5px', lineHeight: 2, color: 'var(--ink, #1E3D2F)', flex: 1 }}>
                <li>— Quotation + GST invoicing</li>
                <li>— Basic client portal</li>
                <li>— 3 AI quotations / month</li>
              </ul>
              <Link href="/onboard" style={{ textDecoration: 'none' }}>
                <Squircle cornerRadius={10} cornerSmoothing={0.7} style={{ textAlign: 'center', padding: '12px', fontSize: '14px', fontWeight: 600, background: '#FFFFFF', color: '#1E3D2F', border: '1px solid var(--line, #DCE3DA)', boxShadow: '0 2px 4px rgba(0,0,0,0.04)', display: 'block' }}>
                  Start free
                </Squircle>
              </Link>
            </Squircle>

            {/* Starter (Featured) */}
            <Squircle
              cornerRadius={20}
              cornerSmoothing={0.7}
              style={{ background: 'var(--forest, #1E3D2F)', color: '#F6F4EC', padding: '32px 26px', display: 'flex', flexDirection: 'column' }}
            >
              <div className="fr" style={{ fontSize: '19px', fontWeight: 600, marginBottom: '6px' }}>
                Starter
              </div>
              <div style={{ fontSize: '32px', fontWeight: 700, marginBottom: '4px' }}>
                ₹499<span style={{ fontSize: '14px', fontWeight: 500, color: '#F6F4EC', opacity: 0.65 }}>/mo</span>
              </div>
              <div style={{ fontSize: '13px', color: '#F6F4EC', opacity: 0.65, marginBottom: '24px' }}>Solo freelancer, unlimited clients</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', fontSize: '13.5px', lineHeight: 2, color: '#F6F4EC', flex: 1 }}>
                <li>— Unlimited AI quotations + contracts</li>
                <li>— White-label client portal</li>
                <li>— E-signature + payments</li>
              </ul>
              <Link href="/onboard" style={{ textDecoration: 'none' }}>
                <Squircle cornerRadius={10} cornerSmoothing={0.7} style={{ textAlign: 'center', padding: '12px', fontSize: '14px', fontWeight: 600, background: '#FFFFFF', color: '#12261C', border: '1px solid #FFFFFF', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', display: 'block' }}>
                  Start 14-day trial
                </Squircle>
              </Link>
            </Squircle>

            {/* Team */}
            <Squircle
              cornerRadius={20}
              cornerSmoothing={0.7}
              style={{ background: 'var(--surface, #FBFAF6)', border: '1px solid var(--line, #DCE3DA)', padding: '32px 26px', display: 'flex', flexDirection: 'column' }}
            >
              <div className="fr" style={{ fontSize: '19px', fontWeight: 600, marginBottom: '6px' }}>
                Team
              </div>
              <div style={{ fontSize: '32px', fontWeight: 700, marginBottom: '4px' }}>
                ₹1,999<span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--muted, #5E6E62)' }}>/mo</span>
              </div>
              <div style={{ fontSize: '13px', color: 'var(--muted, #5E6E62)', marginBottom: '24px' }}>5–10 seats</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', fontSize: '13.5px', lineHeight: 2, color: 'var(--ink, #1E3D2F)', flex: 1 }}>
                <li>— GitHub + deploy linkage</li>
                <li>— AI risk analysis</li>
                <li>— Maintenance &amp; SLA tracking</li>
              </ul>
              <Link href="/onboard" style={{ textDecoration: 'none' }}>
                <Squircle cornerRadius={10} cornerSmoothing={0.7} style={{ textAlign: 'center', padding: '12px', fontSize: '14px', fontWeight: 600, background: '#FFFFFF', color: '#1E3D2F', border: '1px solid var(--line, #DCE3DA)', boxShadow: '0 2px 4px rgba(0,0,0,0.04)', display: 'block' }}>
                  Start 14-day trial
                </Squircle>
              </Link>
            </Squircle>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ background: '#12261C', color: '#F0EDE2', padding: '100px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 28px', position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '640px' }}>
            <h2 className="fr" style={{ fontWeight: 600, fontSize: 'clamp(32px,5vw,52px)', margin: '0 0 20px', letterSpacing: '-.01em', lineHeight: 1.05 }}>
              Let&apos;s get you unwound.
            </h2>
            <p style={{ color: '#F0EDE2', opacity: 0.72, fontSize: '16.5px', margin: '0 0 32px', maxWidth: '48ch', lineHeight: 1.6 }}>
              Ten minutes to set up, free for your first 10 clients, no card required. The admin can start running itself today.
            </p>
            <Link href="/onboard" style={{ textDecoration: 'none', display: 'inline-block' }}>
              <Squircle
                cornerRadius={12}
                cornerSmoothing={0.7}
                style={{
                  background: '#FFFFFF',
                  color: '#12261C',
                  padding: '15px 28px',
                  fontSize: '15px',
                  fontWeight: 600,
                  boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                  display: 'inline-block',
                }}
              >
                Start free
              </Squircle>
            </Link>
          </div>
        </div>

        <div style={{ position: 'absolute', right: '-60px', top: '50%', transform: 'translateY(-50%)', width: '420px', height: '420px', opacity: 0.9, pointerEvents: 'none' }}>
          <UnwindLogo width="100%" height="100%" strokeColor="#F0EDE2" dotColor="#DCB668" />
        </div>
      </section>

      {/* FLOATING ROUNDED FOOTER */}
      <div style={{ padding: '40px 28px 40px', maxWidth: '1160px', margin: '0 auto' }}>
        <Squircle
          cornerRadius={18}
          cornerSmoothing={0.7}
          style={{
            background: 'var(--surface, #FBFAF6)',
            border: '1px solid var(--line, #DCE3DA)',
            padding: '24px 32px',
            fontSize: '13.5px',
            color: 'var(--muted, #5E6E62)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            boxShadow: '0 8px 24px -6px rgba(18, 38, 28, 0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <UnwindLogo width={22} height={22} strokeColor="#1E3D2F" dotColor="#C9A24B" />
            <span className="fr" style={{ fontWeight: 600, color: 'var(--ink, #1E3D2F)' }}>
              © 2026 Unwind.
            </span>
          </div>

          <div style={{ display: 'flex', gap: '24px', fontWeight: 500 }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>
              Privacy
            </a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>
              Terms
            </a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>
              Contact
            </a>
          </div>
        </Squircle>
      </div>
    </div>
  );
};
