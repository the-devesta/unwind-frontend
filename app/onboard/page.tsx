'use client';

import React, { useState, useRef } from 'react';
import {
  Client,
  FormState,
  NewClientState,
  RouteType,
  RoleType,
  PhaseType,
  ThemeType,
  CurtainType,
} from '@/lib/types';
import { INITIAL_CLIENTS } from '@/lib/initialData';
import { Onboarding } from '@/components/Onboarding';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { Dashboard } from '@/components/Dashboard';
import { ClientsList } from '@/components/ClientsList';
import { ClientDetail } from '@/components/ClientDetail';
import { AddClientModal } from '@/components/AddClientModal';
import { Toast } from '@/components/Toast';
import { CurtainOverlay } from '@/components/CurtainOverlay';

export default function OnboardPage() {
  const [phase, setPhase] = useState<PhaseType>('onboard');
  const [step, setStep] = useState<number>(0);
  const [dir, setDir] = useState<number>(1);
  const [form, setForm] = useState<FormState>({
    name: '',
    discipline: 'Full-stack developer',
    experience: null,
    rate: null,
  });
  const [route, setRoute] = useState<RouteType>('dashboard');
  const [role, setRole] = useState<RoleType>('freelancer');
  const [selectedId, setSelectedId] = useState<string>('northwind');
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);
  const [curtain, setCurtain] = useState<CurtainType>('idle');
  const [theme, setTheme] = useState<ThemeType>('light');
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [count, setCount] = useState<number>(1);

  const toastTimerRef = useRef<NodeJS.Timeout | null>(null);
  const curtain1Ref = useRef<NodeJS.Timeout | null>(null);
  const curtain2Ref = useRef<NodeJS.Timeout | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const flash = (m: string) => {
    setToast(m);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2600);
  };

  const animateStats = () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    const start = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setCount(e);
      if (p < 1) animFrameRef.current = requestAnimationFrame(tick);
    };
    setCount(0);
    animFrameRef.current = requestAnimationFrame(tick);
  };

  const navigate = (newRoute: RouteType, id?: string) => {
    if (newRoute === route && (!id || id === selectedId)) return;
    if (curtain1Ref.current) clearTimeout(curtain1Ref.current);
    if (curtain2Ref.current) clearTimeout(curtain2Ref.current);

    setCurtain('cover');
    curtain1Ref.current = setTimeout(() => {
      setRoute(newRoute);
      if (id) setSelectedId(id);
      setCurtain('reveal');
      if (newRoute === 'dashboard') animateStats();

      curtain2Ref.current = setTimeout(() => {
        setCurtain('idle');
      }, 540);
    }, 470);
  };

  const enterApp = () => {
    if (curtain1Ref.current) clearTimeout(curtain1Ref.current);
    if (curtain2Ref.current) clearTimeout(curtain2Ref.current);

    setCurtain('cover');
    curtain1Ref.current = setTimeout(() => {
      setPhase('app');
      setRoute('dashboard');
      setCurtain('reveal');
      animateStats();

      curtain2Ref.current = setTimeout(() => {
        setCurtain('idle');
      }, 540);
    }, 470);
  };

  const handleAddClient = (nc: NewClientState) => {
    if (!nc.company && !nc.name) {
      setModalOpen(false);
      return;
    }
    const company = nc.company || nc.name;
    const w = company.split(' ');
    const initials = ((w[0] || 'C')[0] + (w[1] ? w[1][0] : '')).toUpperCase().slice(0, 2);

    const client: Client = {
      id: 'c' + Date.now(),
      company,
      name: nc.name || 'New contact',
      initials,
      stage: 0,
      value: 0,
      status: 'New',
      desc: 'New lead',
      invoices: [],
      facts: [
        { k: 'Source', v: 'Manual' },
        { k: 'Added', v: 'Just now' },
        { k: 'Owner', v: 'You' },
      ],
      timeline: [
        {
          icon: 'user-plus',
          title: 'Lead added',
          text: 'Added manually to your pipeline.',
          time: 'Just now',
        },
      ],
    };

    setClients((prev) => [client, ...prev]);
    setModalOpen(false);
    flash(`${company} added to your pipeline`);
  };

  const userName = form.name.trim() || 'Aarav Mehta';
  const userFirst = userName.split(' ')[0];
  const p = userName.split(' ');
  const userInitials = ((p[0] || 'A')[0] + (p[1] ? p[1][0] : '')).toUpperCase().slice(0, 2);

  const curClient = clients.find((c) => c.id === selectedId) || clients[0];

  const pageTitles: Record<RouteType, [string, string]> = {
    dashboard: [
      'Dashboard',
      role === 'freelancer'
        ? 'Everything moving through your studio, at a glance.'
        : 'Studio overview — 3 people, 6 clients.',
    ],
    clients: ['Clients', "Everyone you're working with, one thread each."],
    detail: [curClient.company, curClient.desc],
  };

  const currentTitle = pageTitles[route] || pageTitles.dashboard;
  const curtainLabel = route === 'detail' ? curClient.company : route === 'clients' ? 'Clients' : 'Dashboard';

  return (
    <div
      className={theme === 'dark' ? 'theme-dark' : ''}
      style={{
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        position: 'relative',
        background: 'var(--bg)',
      }}
    >
      {phase === 'onboard' && (
        <Onboarding
          form={form}
          setForm={setForm}
          step={step}
          setStep={setStep}
          dir={dir}
          setDir={setDir}
          enterApp={enterApp}
        />
      )}

      {phase === 'app' && (
        <div style={{ height: '100vh', display: 'flex', background: 'var(--bg)' }}>
          <Sidebar
            route={route}
            navigate={navigate}
            role={role}
            setRole={setRole}
            clientCount={clients.length}
            userName={userName}
            userInitials={userInitials}
          />

          <main style={{ flex: 1, overflowY: 'auto', height: '100vh' }}>
            <Header
              pageTitle={currentTitle[0]}
              pageSub={currentTitle[1]}
              openModal={() => setModalOpen(true)}
            />

            <div style={{ padding: '32px 38px 70px' }}>
              {route === 'dashboard' && (
                <Dashboard
                  userFirst={userFirst}
                  dashSub={currentTitle[1]}
                  count={count}
                  clients={clients}
                  navigate={navigate}
                />
              )}

              {route === 'clients' && <ClientsList clients={clients} navigate={navigate} />}

              {route === 'detail' && (
                <ClientDetail client={curClient} navigate={navigate} flash={flash} />
              )}
            </div>
          </main>
        </div>
      )}

      <AddClientModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onAdd={handleAddClient} />

      <Toast message={toast} />

      <CurtainOverlay curtain={curtain} label={curtainLabel} />
    </div>
  );
}
