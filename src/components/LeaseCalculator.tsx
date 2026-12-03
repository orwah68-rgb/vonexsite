import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ArrowRight, Check, PiggyBank } from 'lucide-react';
import { DEVICE_TYPES, TERMS, Term } from '../data/leaseRates';

// Lease estimate: customer picks a device type and term and sees a starting
// monthly price. Exact payment comes with the written quote.
export default function LeaseCalculator() {
  const [typeId, setTypeId] = useState<string>(DEVICE_TYPES[1].id);
  const [term, setTerm] = useState<Term>(60);
  const type = DEVICE_TYPES.find((t) => t.id === typeId) ?? DEVICE_TYPES[0];
  const note = `Lease estimate request: ${type.title}, ${term} months.`;

  return (
    <section id="lease-calculator" className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-primary-700 font-bold text-sm uppercase tracking-wider mb-3">
            <Calculator className="h-4 w-4" /> Lease estimate
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">What Would My Lease Cost?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Pick the kind of machine and the term. We send the exact monthly payment in writing.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 items-start">
          <div>
            <p className="font-semibold text-gray-900 mb-3">1. What do you need?</p>
            <div className="grid sm:grid-cols-2 gap-3 mb-8" role="radiogroup" aria-label="Type of machine">
              {DEVICE_TYPES.map((t) => {
                const active = t.id === typeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setTypeId(t.id)}
                    className={`text-left rounded-2xl border-2 p-4 transition-colors ${
                      active ? 'border-primary-600 bg-white shadow-md' : 'border-gray-200 bg-white hover:border-primary-300'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-bold text-gray-900">{t.title}</span>
                      {active && <Check className="h-5 w-5 text-primary-600 flex-shrink-0" />}
                    </span>
                    <span className="block text-sm text-gray-600 mt-1">{t.text}</span>
                  </button>
                );
              })}
            </div>

            <p className="font-semibold text-gray-900 mb-3">2. How long?</p>
            <div className="flex gap-3" role="radiogroup" aria-label="Lease term">
              {TERMS.map((m) => (
                <button
                  key={m}
                  type="button"
                  role="radio"
                  aria-checked={term === m}
                  onClick={() => setTerm(m)}
                  className={`flex-1 rounded-xl border-2 py-3 font-bold transition-colors ${
                    term === m ? 'border-primary-600 bg-primary-600 text-white' : 'border-gray-200 bg-white text-gray-800 hover:border-primary-300'
                  }`}
                >
                  {m} months
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-blue-900 text-white p-8 lg:sticky lg:top-32" aria-live="polite">
            <p className="text-blue-200 font-semibold">{type.title} · {term} months</p>
            <p className="text-3xl lg:text-4xl font-black mt-3">Your payment, in writing</p>
            <ul className="mt-5 space-y-2 text-blue-50">
              {[
                'No large upfront cost: keep your cash for the business',
                'Toner and service on one predictable bill',
                'Upgrade at the end of the term instead of paying to fix an old machine',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-300 flex-shrink-0 mt-0.5" /> <span>{t}</span>
                </li>
              ))}
            </ul>
            <Link
              to={`/contact?service=equipment-lease&note=${encodeURIComponent(note)}#quote-form`}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-white text-blue-900 font-bold rounded-xl py-4 hover:bg-blue-50 transition-colors"
            >
              Get My Lease Estimate <ArrowRight className="h-5 w-5" />
            </Link>
            <p className="text-xs text-blue-200 mt-5 leading-relaxed">
              Leases are on approved credit. Your payment depends on the model, options and term. A buyout lease is also available.
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border-2 border-green-200 bg-green-50 p-6 lg:p-8 flex flex-col md:flex-row md:items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center flex-shrink-0">
            <PiggyBank className="h-7 w-7 text-green-700" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900">Paying too much for printing now?</h3>
            <p className="text-gray-700 mt-1">
              Many offices pay more than they think: several small printers, expensive cartridges and repair bills on old
              machines. Our free print assessment compares what you spend today with a Vonex plan, in writing.
            </p>
          </div>
          <Link
            to="/contact?service=consultation#quote-form"
            className="inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl px-6 py-4 whitespace-nowrap transition-colors"
          >
            See What I Could Save <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
