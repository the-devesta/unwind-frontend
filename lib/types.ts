export interface Invoice {
  id: string;
  amount: number;
  status: 'Paid' | 'Overdue' | 'Sent' | 'Draft' | string;
  date: string;
}

export interface Fact {
  k: string;
  v: string;
}

export interface TimelineItem {
  icon: string;
  title: string;
  text: string;
  time: string;
}

export interface Client {
  id: string;
  company: string;
  name: string;
  initials: string;
  stage: number; // 0: Lead, 1: Quote, 2: Contract, 3: Invoice, 4: Deliver, 5: Maintain
  value: number;
  status: string;
  desc: string;
  invoices: Invoice[];
  facts: Fact[];
  timeline: TimelineItem[];
}

export interface FormState {
  name: string;
  discipline: string;
  experience: 'fresh' | 'growing' | 'senior' | null;
  rate: 'invoices' | 'hourly' | 'later' | null;
}

export interface NewClientState {
  name: string;
  company: string;
}

export type RouteType = 'dashboard' | 'clients' | 'detail';
export type RoleType = 'freelancer' | 'agency';
export type PhaseType = 'onboard' | 'app';
export type AIStatusType = 'idle' | 'thinking' | 'done';
export type ThemeType = 'light' | 'dark';
export type CurtainType = 'idle' | 'cover' | 'reveal';
