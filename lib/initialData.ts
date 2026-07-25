import { Client } from './types';

export const INITIAL_CLIENTS: Client[] = [
  {
    id: 'bloom',
    company: 'Bloom Interiors',
    name: 'Priya Sharma',
    initials: 'BI',
    stage: 0,
    value: 0,
    status: 'New',
    desc: 'Portfolio & booking site',
    invoices: [],
    facts: [
      { k: 'Source', v: 'Referral' },
      { k: 'First contact', v: '2 days ago' },
      { k: 'Owner', v: 'You' },
    ],
    timeline: [
      {
        icon: 'user-plus',
        title: 'Lead added',
        text: 'Priya reached out about a portfolio site with online booking.',
        time: '2 days ago',
      },
    ],
  },
  {
    id: 'northwind',
    company: 'Northwind Labs',
    name: 'Rahul Verma',
    initials: 'NL',
    stage: 1,
    value: 420000,
    status: 'Awaiting you',
    desc: 'SaaS analytics dashboard',
    invoices: [{ id: 'Quote draft', amount: 420000, status: 'Draft', date: 'Not sent' }],
    facts: [
      { k: 'Scope', v: '12 weeks' },
      { k: 'Stack', v: 'React + Node' },
      { k: 'Owner', v: 'You' },
    ],
    timeline: [
      {
        icon: 'user-plus',
        title: 'Lead added',
        text: 'Inbound from the site — needs an internal analytics dashboard.',
        time: '6 days ago',
      },
      {
        icon: 'file-text',
        title: 'Brief captured',
        text: '12-week build, 4 dashboards, role-based access.',
        time: '4 days ago',
      },
    ],
  },
  {
    id: 'atlas',
    company: 'Atlas Freight',
    name: 'Meera Iyer',
    initials: 'AF',
    stage: 2,
    value: 650000,
    status: 'On track',
    desc: 'Logistics tracking portal',
    invoices: [{ id: 'INV-0031', amount: 195000, status: 'Paid', date: 'Advance · Jun 14' }],
    facts: [
      { k: 'Scope', v: '16 weeks' },
      { k: 'Contract', v: 'Signed' },
      { k: 'Owner', v: 'You' },
    ],
    timeline: [
      {
        icon: 'file-signature',
        title: 'Contract signed',
        text: 'Meera e-signed the SOW. 30% advance triggered.',
        time: 'Yesterday',
      },
      {
        icon: 'check-circle-2',
        title: 'Quote accepted',
        text: '₹6,50,000 fixed-scope accepted with one revision round.',
        time: '4 days ago',
      },
    ],
  },
  {
    id: 'kettle',
    company: 'Kettle & Co',
    name: 'Devon Rao',
    initials: 'KC',
    stage: 3,
    value: 85000,
    status: 'Overdue',
    desc: 'Shopify store build',
    invoices: [
      { id: 'INV-0028', amount: 42500, status: 'Overdue', date: 'Due 5 days ago' },
      { id: 'INV-0022', amount: 42500, status: 'Paid', date: 'Advance · May 30' },
    ],
    facts: [
      { k: 'Scope', v: 'Shopify + theme' },
      { k: 'Launched', v: 'Jul 2' },
      { k: 'Owner', v: 'You' },
    ],
    timeline: [
      {
        icon: 'send',
        title: 'Invoice reminder sent',
        text: 'Auto-nudge went out for the balance invoice.',
        time: '2 days ago',
      },
      {
        icon: 'rocket',
        title: 'Store launched',
        text: 'Shopify store went live with the new theme.',
        time: 'Jul 2',
      },
    ],
  },
  {
    id: 'meridian',
    company: 'Meridian Studio',
    name: 'Sana Kapoor',
    initials: 'MS',
    stage: 4,
    value: 240000,
    status: 'On track',
    desc: 'Brand site rebuild',
    invoices: [
      { id: 'INV-0026', amount: 120000, status: 'Paid', date: 'Milestone 1 · Jun 20' },
      { id: 'INV-0034', amount: 120000, status: 'Sent', date: 'Milestone 2 · due Jul 25' },
    ],
    facts: [
      { k: 'Scope', v: '8 weeks' },
      { k: 'GitHub', v: 'Linked' },
      { k: 'Owner', v: 'You' },
    ],
    timeline: [
      {
        icon: 'git-commit',
        title: 'Deploy: staging',
        text: 'GitHub push auto-translated: "Homepage & about pages ready to review."',
        time: '3 hours ago',
      },
      {
        icon: 'message-square',
        title: 'Client comment',
        text: 'Sana approved the homepage, asked for a warmer hero photo.',
        time: 'Yesterday',
      },
    ],
  },
  {
    id: 'saffron',
    company: 'Saffron Kitchen',
    name: 'Karan Nair',
    initials: 'SK',
    stage: 5,
    value: 18000,
    status: 'On track',
    desc: 'Retainer · site care',
    invoices: [
      { id: 'INV-0035', amount: 18000, status: 'Paid', date: 'Jul retainer' },
      { id: 'INV-0030', amount: 18000, status: 'Paid', date: 'Jun retainer' },
    ],
    facts: [
      { k: 'Retainer', v: '₹18,000/mo' },
      { k: 'SLA', v: '48h response' },
      { k: 'Renews', v: 'Aug 1' },
    ],
    timeline: [
      {
        icon: 'shield-check',
        title: 'SLA met',
        text: 'Menu update shipped in 6 hours — well inside the 48h SLA.',
        time: 'Yesterday',
      },
      {
        icon: 'refresh-cw',
        title: 'Retainer renewed',
        text: 'Auto-renewed for July. Reminder queued for Aug 1.',
        time: 'Jul 1',
      },
    ],
  },
];

export const STAGE_NAMES = ['Lead', 'Quote', 'Contract', 'Invoice', 'Deliver', 'Maintain'];
export const STAGE_COLORS = ['#9DAB9F', '#6FA588', '#3E7D57', '#2E6B4F', '#4E9E77', '#6FB894'];
export const STAGE_ICONS = ['search', 'file-text', 'file-signature', 'receipt', 'rocket', 'shield-check'];

export function fmt(n: number | undefined | null): string {
  return n ? '₹' + Number(n).toLocaleString('en-IN') : '—';
}

export function short(n: number | undefined | null): string {
  if (!n) return 'Lead';
  if (n >= 100000) return '₹' + (n / 100000).toFixed(n % 100000 ? 1 : 0) + 'L';
  return '₹' + (n / 1000) + 'k';
}

export function getLogoPath(): string {
  const turns = 2.15,
    startR = 4,
    endR = 32,
    cx = 46,
    cy = 54,
    tail = 26,
    steps = 140,
    pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps,
      th = t * turns * Math.PI * 2,
      r = startR + (endR - startR) * t;
    pts.push([cx + r * Math.cos(th - Math.PI / 2), cy + r * Math.sin(th - Math.PI / 2)]);
  }
  const last = pts[pts.length - 1],
    lt = turns * Math.PI * 2 - Math.PI / 2,
    dx = Math.cos(lt),
    dy = Math.sin(lt),
    nx = -dy,
    ny = dx;
  for (let i = 1; i <= 20; i++) {
    const t = i / 20,
      p = tail * t * t;
    pts.push([last[0] + dx * p * 0.6 + nx * p * 0.5, last[1] + dy * p * 0.6 + ny * p * 0.5]);
  }
  return 'M' + pts.map((p) => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join(' L');
}
