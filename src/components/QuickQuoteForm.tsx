import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { submitLead } from '../lib/submitForm';
import FormError from './FormError';

// Short 3-field quote form (name, phone, what you need) used in the homepage
// banner and on the ad landing page. Sends to Netlify Forms.
// askLeaseEnd adds an optional "when does your current lease end?" question,
// so visitors who aren't ready yet still become a lead with a follow-up date.
export const LEASE_END_OPTIONS = [
  'Not sure',
  'Within 3 months',
  '3–6 months',
  '6–12 months',
  'More than a year',
  'No current lease or contract',
];

export default function QuickQuoteForm({
  source,
  title = 'Get a quick quote',
  defaultService = '',
  askLeaseEnd = false,
}: {
  source: string;
  title?: string;
  defaultService?: string;
  askLeaseEnd?: boolean;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService);
  const [leaseEnd, setLeaseEnd] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const botField = (e.currentTarget.elements.namedItem('bot-field') as HTMLInputElement | null)?.value;
    setSending(true);
    setHasError(false);
    const ok = await submitLead({ name, phone, service, lease_end: leaseEnd, source, 'bot-field': botField });
    setSending(false);
    if (ok) setSent(true); else setHasError(true);
  };

  const field = 'w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent';

  if (sent) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-2xl text-center">
        <div className="w-14 h-14 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto mb-4">
          <Check className="h-7 w-7" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Thanks — we got it</h2>
        <p className="text-slate-600">We'll call you within one business day. Need us sooner? Call <a href="tel:306-881-0341" className="font-semibold text-blue-700">(306) 881-0341</a>.</p>
      </div>
    );
  }

  return (
    <form name="quote-request" onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl">
      <p className="hidden"><label>Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      <p className="text-slate-500 text-sm mb-5">We'll call you back within one business day.</p>
      <div className="space-y-3">
        <label className="block">
          <span className="sr-only">Your name</span>
          <input className={field} name="name" placeholder="Your name" autoComplete="name" required value={name} onChange={e => setName(e.target.value)} />
        </label>
        <label className="block">
          <span className="sr-only">Phone number</span>
          <input className={field} name="phone" type="tel" placeholder="Phone number" autoComplete="tel" required value={phone} onChange={e => setPhone(e.target.value)} />
        </label>
        <select
          aria-label="What do you need?"
          className={`${field} ${service ? '' : 'text-slate-400'}`}
          name="service"
          required
          value={service}
          onChange={e => setService(e.target.value)}
        >
          <option value="" disabled>What do you need?</option>
          <option value="Lease a printer or copier">Lease a printer or copier</option>
          <option value="Buy a printer or copier">Buy a new printer or copier</option>
          <option value="Used or refurbished copier">Used or refurbished copier</option>
          <option value="Short-term rental">Short-term rental</option>
          <option value="Repair or service">Repair or service</option>
          <option value="Managed print / toner">Managed print or toner</option>
          {defaultService === 'Switch from my current provider' && (
            <option value="Switch from my current provider">Switch from my current provider</option>
          )}
          <option value="Something else">Something else</option>
        </select>
        {askLeaseEnd && (
          <label className="block">
            <span className="block text-sm font-semibold text-slate-700 mb-1">When does your current lease or contract end? <span className="font-normal text-slate-500">(optional)</span></span>
            <select className={`${field} ${leaseEnd ? '' : 'text-slate-400'}`} name="lease_end" value={leaseEnd} onChange={e => setLeaseEnd(e.target.value)}>
              <option value="">Choose one</option>
              {LEASE_END_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </label>
        )}
        {hasError && <FormError />}
        <button type="submit" disabled={sending} className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold text-lg rounded-xl py-4 inline-flex items-center justify-center gap-2 transition-colors">
          {sending ? 'Sending…' : <>Request My Quote <ArrowRight className="h-5 w-5" /></>}
        </button>
      </div>
      <p className="text-center text-sm text-slate-500 mt-4">
        or call <a href="tel:306-881-0341" className="font-semibold text-slate-700 hover:text-blue-700">(306) 881-0341</a>
      </p>
    </form>
  );
}

