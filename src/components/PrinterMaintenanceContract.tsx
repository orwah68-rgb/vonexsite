import React, { useState } from 'react';
import { pageFaqs } from '../data/pageFaqs.js';
import { Link } from 'react-router-dom';
import {
  Wrench, Shield, Zap, Check, Minus, ArrowRight, CalendarCheck, Clock, PhoneCall,
  ClipboardList, FileText, ThumbsUp, ChevronDown, XCircle,
} from 'lucide-react';
import PageHero from './PageHero';
import CtaBand from './CtaBand';

type PlanId = 'essentials' | 'business' | 'priority';

// Plans are written around the customer's situation, so it's clear which one
// to ask for. Prices are always quoted per office (devices, volume, brand).
const plans: {
  id: PlanId; name: string; icon: typeof Wrench; bestFor: string; summary: string;
  visits: string; response: string; covered: string; extras: string[]; featured?: boolean;
}[] = [
  {
    id: 'essentials',
    name: 'Essentials',
    icon: Wrench,
    bestFor: '1–3 printers, light to moderate printing',
    summary: 'Regular check-ups and a fixed cost, so small problems get caught before they turn into big repairs.',
    visits: '4 maintenance visits a year',
    response: 'Next business day',
    covered: 'Labour and parts for minor repairs',
    extras: ['Firmware updates', 'Phone troubleshooting'],
  },
  {
    id: 'business',
    name: 'Business',
    icon: Shield,
    bestFor: 'Busy offices that print every day',
    summary: 'Everything in Essentials, plus all parts covered and faster response when something stops working.',
    visits: '6 maintenance visits a year',
    response: 'Same business day in Saskatoon',
    covered: 'All parts and labour',
    extras: ['Priority scheduling', 'Usage reports'],
    featured: true,
  },
  {
    id: 'priority',
    name: 'Priority',
    icon: Zap,
    bestFor: "Offices that can't be without printing",
    summary: 'For clinics, law offices and high-volume teams: monthly care, first-in-line response and a loaner if needed.',
    visits: 'Monthly maintenance visits',
    response: 'First in the queue',
    covered: 'All parts and labour',
    extras: ['Dedicated technician', 'Loaner equipment when available'],
  },
];

const compareRows: { label: string; values: (string | boolean)[] }[] = [
  { label: 'Scheduled maintenance visits', values: ['4 a year', '6 a year', 'Monthly'] },
  { label: 'Repair response time', values: ['Next business day', 'Same business day (Saskatoon)', 'First in the queue'] },
  { label: 'Labour included', values: [true, true, true] },
  { label: 'Parts included', values: ['Minor repairs', 'All parts', 'All parts'] },
  { label: 'Cleaning & firmware updates', values: [true, true, true] },
  { label: 'Priority scheduling', values: [false, true, true] },
  { label: 'Usage reports', values: [false, true, true] },
  { label: 'Dedicated technician', values: [false, false, true] },
  { label: 'Loaner equipment', values: [false, false, 'When available'] },
];

const covered = ['Scheduled maintenance visits', 'Labour on covered repairs', 'Parts (per your plan)', 'Cleaning and adjustments', 'Firmware and software updates', 'Phone troubleshooting'];
const notCovered = ['Toner and paper (ask about managed print)', 'Damage from accidents or misuse', 'Water or liquid damage', 'Repairs done by others', 'Moving the equipment', 'Software licences'];

const faqs = pageFaqs['/printer-maintenance-contract-saskatoon'];

const chooser: { q: string; options: { label: string; plan: PlanId }[] } = {
  q: 'How would a day without your printer affect your office?',
  options: [
    { label: "We'd manage — it's not critical", plan: 'essentials' },
    { label: "It slows us down — we print daily", plan: 'business' },
    { label: "We can't work without it", plan: 'priority' },
  ],
};

const quoteLink = (plan: string) => `/contact?service=maintenance-contract&plan=${encodeURIComponent(plan)}#quote-form`;

export default function PrinterMaintenanceContract() {
  const [pick, setPick] = useState<PlanId | null>(null);
  const picked = plans.find((p) => p.id === pick);

  return (
    <>
      <PageHero
        eyebrow="Saskatoon & Regina"
        title="Printer Maintenance Contracts"
        subtitle="A fixed cost to keep your printers and copiers running: scheduled maintenance, covered repairs and a clear response time — for every major brand."
        ctaLabel="Help Me Choose a Plan"
        ctaHref="#plans"
        points={['Fixed, predictable cost', 'Every major brand', 'Written quote, no obligation', 'Change plans anytime']}
      />

      {/* PLAN CHOOSER */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container-custom max-w-4xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Not sure which plan you need?</h2>
          <p className="text-gray-600 mb-6">{chooser.q}</p>
          <div className="grid sm:grid-cols-3 gap-3">
            {chooser.options.map((o) => (
              <button
                key={o.plan}
                onClick={() => setPick(o.plan)}
                aria-pressed={pick === o.plan}
                className={`rounded-xl border-2 px-4 py-4 font-semibold text-left sm:text-center transition-colors ${
                  pick === o.plan ? 'border-primary-600 bg-primary-50 text-primary-800' : 'border-gray-200 text-gray-800 hover:border-primary-300'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
          {picked && (
            <p className="mt-5 text-lg text-gray-800" role="status">
              We'd suggest <strong className="text-primary-700">{picked.name}</strong> — {picked.bestFor.toLowerCase()}.{' '}
              <a href={`#plan-${picked.id}`} className="text-primary-700 font-semibold underline">See what's included</a>
            </p>
          )}
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Choose the Care Your Office Needs</h2>
            <p className="text-lg text-gray-600">Every plan is quoted for your equipment. Pick the one that sounds like you and we'll confirm the price.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {plans.map((p) => (
              <div
                key={p.id}
                id={`plan-${p.id}`}
                className={`relative flex h-full flex-col rounded-2xl bg-white p-7 border-2 ${
                  p.featured || pick === p.id ? 'border-primary-600 shadow-lg' : 'border-gray-200'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-primary-600 px-3 py-1 text-xs font-bold text-white">Most offices choose this</span>
                )}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-primary-100 flex items-center justify-center">
                    <p.icon className="h-5 w-5 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{p.name}</h3>
                </div>
                <p className="text-sm font-semibold text-primary-700 mb-3">Best for: {p.bestFor}</p>
                <p className="text-gray-600 mb-5">{p.summary}</p>

                <dl className="space-y-3 border-t border-gray-100 pt-5 mb-5">
                  <div className="flex gap-3">
                    <CalendarCheck className="h-5 w-5 text-primary-600 flex-shrink-0 mt-0.5" />
                    <div><dt className="text-xs uppercase tracking-wider text-gray-500 font-bold">Maintenance</dt><dd className="font-semibold text-gray-900">{p.visits}</dd></div>
                  </div>
                  <div className="flex gap-3">
                    <Clock className="h-5 w-5 text-primary-600 flex-shrink-0 mt-0.5" />
                    <div><dt className="text-xs uppercase tracking-wider text-gray-500 font-bold">When something breaks</dt><dd className="font-semibold text-gray-900">{p.response}</dd></div>
                  </div>
                  <div className="flex gap-3">
                    <Shield className="h-5 w-5 text-primary-600 flex-shrink-0 mt-0.5" />
                    <div><dt className="text-xs uppercase tracking-wider text-gray-500 font-bold">Covered</dt><dd className="font-semibold text-gray-900">{p.covered}</dd></div>
                  </div>
                </dl>

                <ul className="space-y-2 mb-6">
                  {p.extras.map((e) => (
                    <li key={e} className="flex items-start gap-2 text-gray-700">
                      <Check className="h-5 w-5 text-green-600 flex-shrink-0" /> {e}
                    </li>
                  ))}
                </ul>

                <Link
                  to={quoteLink(p.name)}
                  className={`mt-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-bold transition-colors ${
                    p.featured ? 'bg-primary-600 text-white hover:bg-primary-700' : 'border-2 border-primary-600 text-primary-700 hover:bg-primary-50'
                  }`}
                >
                  Get a {p.name} quote <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-16 bg-white">
        <div className="container-custom max-w-5xl">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Compare Plans</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-4 text-sm font-bold text-gray-500">What you get</th>
                  {plans.map((p) => (
                    <th key={p.id} className={`px-5 py-4 text-base font-bold ${p.featured ? 'text-primary-700' : 'text-gray-900'}`}>{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.label} className="border-t border-gray-100">
                    <td className="px-5 py-3.5 font-semibold text-gray-800">{r.label}</td>
                    {r.values.map((v, i) => (
                      <td key={i} className="px-5 py-3.5 text-gray-700">
                        {v === true ? (
                          <Check className="h-5 w-5 text-green-600" aria-label="Included" />
                        ) : v === false ? (
                          <Minus className="h-5 w-5 text-gray-300" aria-label="Not included" />
                        ) : (
                          v
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* WHAT HAPPENS WHEN YOU CALL */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-3">What Happens When You Call</h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-10">No pressure and no commitment until you've seen the price in writing.</p>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: PhoneCall, t: 'A quick conversation', d: 'We ask how many printers you have, the brands and roughly how much you print.' },
              { icon: ClipboardList, t: 'We recommend a plan', d: "We tell you which plan fits — and if a contract isn't worth it for you, we say so." },
              { icon: FileText, t: 'Written quote', d: 'A fixed price and exactly what is covered, usually within one business day.' },
              { icon: ThumbsUp, t: 'First visit', d: 'Once you approve, we book the first maintenance visit and your coverage starts.' },
            ].map((s, i) => (
              <li key={s.t} className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-9 h-9 rounded-full bg-primary-600 text-white font-black flex items-center justify-center">{i + 1}</span>
                  <s.icon className="h-5 w-5 text-primary-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{s.t}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* COVERED / NOT COVERED + FAQ */}
      <section className="py-16 bg-white">
        <div className="container-custom grid lg:grid-cols-2 gap-10 items-start">
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Covered</h3>
              <ul className="space-y-2.5">
                {covered.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-gray-700"><Check className="h-5 w-5 text-green-600 flex-shrink-0" />{c}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Not covered</h3>
              <ul className="space-y-2.5">
                {notCovered.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-gray-700"><XCircle className="h-5 w-5 text-gray-400 flex-shrink-0" />{c}</li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-gray-200 bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-gray-900">
                    {f.q}
                    <ChevronDown className="h-5 w-5 text-primary-600 transition-transform group-open:rotate-180 flex-shrink-0" />
                  </summary>
                  <p className="px-5 pb-5 text-gray-600 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Get a Maintenance Quote"
        text="Tell us what printers and copiers you have. We'll recommend a plan and send a fixed price in writing — no obligation."
        ctaLabel="Request a Quote"
        ctaTo="/contact?service=maintenance-contract#quote-form"
      />
    </>
  );
}
