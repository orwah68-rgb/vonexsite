import React from 'react';
import { Award, Wrench, FileText, Truck, Phone, Check } from 'lucide-react';
import QuickQuoteForm from '../components/QuickQuoteForm';

// Landing page for paid ads (Google Ads, Facebook, etc.). One goal: get the
// visitor to send the form or call. Not in the sitemap and set to noindex so
// it doesn't compete with the regular pages in Google.
const reasons = [
  { icon: Award, title: 'Authorized Kyocera, HP, Xerox & Zebra dealer', text: 'New equipment with full manufacturer warranty and genuine supplies.' },
  { icon: Wrench, title: 'Local technicians', text: 'Onsite repair in Saskatoon and Regina, same business day in Saskatoon for service clients.' },
  { icon: FileText, title: 'Written quote, no surprises', text: 'You see the monthly payment and exactly what is included before you sign.' },
  { icon: Truck, title: 'Delivered and set up', text: 'We install it, connect it to your network and show your staff how to use it.' },
];

export default function GetQuotePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="relative container-custom py-12 md:py-20">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-400/15 border border-cyan-400/40 rounded-full text-cyan-300 text-sm font-bold mb-6">
                <span className="w-2 h-2 rounded-full bg-cyan-300" /> Saskatoon & Regina
              </div>
              <h1 className="text-4xl md:text-6xl font-black leading-tight mb-5">
                Get a Copier or Printer Quote in One Business Day
              </h1>
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed mb-7">
                Lease, buy or rent a Kyocera or HP printer or copier — or get your current one fixed. Tell us what you
                need and we'll call you back with a clear written quote.
              </p>
              <ul className="space-y-3 mb-8">
                {['36, 48 or 60 month leases', 'Short-term rentals available', 'Repairs for all major brands'].map((p) => (
                  <li key={p} className="flex items-center gap-3 font-semibold">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-700"><Check className="h-4 w-4" /></span>
                    {p}
                  </li>
                ))}
              </ul>
              <a href="tel:306-881-0341" className="inline-flex items-center gap-2 text-lg font-bold text-white hover:text-cyan-200">
                <Phone className="h-5 w-5" /> Prefer to talk? (306) 881-0341
              </a>
            </div>
            <QuickQuoteForm source="Ad landing page (/get-a-quote)" title="Get your free quote" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Why offices choose Vonex</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-gray-200 p-6 bg-gray-50">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center mb-4">
                  <r.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{r.title}</h3>
                <p className="text-gray-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">How it works</h2>
          <ol className="grid md:grid-cols-3 gap-6">
            {[
              ['Send the form or call', 'Takes a minute. Tell us roughly what you print and what you need.'],
              ['Get a written quote', 'We recommend the right machine and send the price, usually within one business day.'],
              ['We deliver and set it up', 'Installed, connected and working, with local service after.'],
            ].map(([t, d], i) => (
              <li key={t} className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="w-10 h-10 rounded-full bg-primary-600 text-white font-black flex items-center justify-center mb-4">{i + 1}</div>
                <p className="font-bold text-gray-900 mb-1">{t}</p>
                <p className="text-gray-600">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
