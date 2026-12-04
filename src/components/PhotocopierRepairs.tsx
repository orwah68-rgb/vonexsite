import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Clock, Shield, CheckCircle, AlertTriangle, PhoneCall, Search, Truck, ThumbsUp, ArrowRight } from 'lucide-react';
import PageHero from './PageHero';
import CtaBand from './CtaBand';
import QuickAnswer from './QuickAnswer';
import FaqSection from './FaqSection';
import { pageFaqs } from '../data/pageFaqs.js';

// Every brand is listed the same way — we repair them all.
// Brands with their own page link to it.
const brands: { name: string; to?: string }[] = [
  { name: 'Kyocera', to: '/kyocera-authorized-dealer-saskatoon' },
  { name: 'HP', to: '/hp-printer-service-saskatoon' },
  { name: 'Canon', to: '/canon-printer-repair' },
  { name: 'Konica Minolta', to: '/konica-minolta-copier-repair' },
  { name: 'Xerox' }, { name: 'Toshiba' },
  { name: 'Lexmark', to: '/lexmark-printer-service-saskatoon' },
  { name: 'Brother' }, { name: 'Epson' }, { name: 'Zebra' },
];

const services = [
  {
    icon: Wrench,
    title: 'Onsite Repair',
    response: 'Same business day in Saskatoon',
    text: 'A technician comes to your office, finds the problem and fixes it with genuine parts — usually in one visit.',
    points: ['Priority scheduling for service clients', 'Common parts carried on every call', 'Upfront quote before work starts'],
  },
  {
    icon: Clock,
    title: 'Preventive Maintenance',
    response: 'Scheduled visits',
    text: 'Regular cleaning and wear-part replacement to reduce breakdowns and extend the life of your equipment.',
    points: ['Rollers, fusers and drums checked', 'Firmware kept up to date', 'Available as a maintenance contract'],
  },
  {
    icon: Shield,
    title: 'Warranty Repairs',
    response: 'Covered repairs',
    text: 'Warranty work on the Kyocera, HP, Xerox and Zebra equipment we sell, and warranty-compliant repairs on other brands.',
    points: ['Keeps your manufacturer warranty valid', 'No charge for covered repairs', 'Genuine OEM parts'],
  },
];

const steps = [
  { icon: PhoneCall, title: 'Call or send a request', text: 'Tell us the make, model and what the machine is doing, including any error codes.' },
  { icon: Search, title: 'We diagnose first', text: 'Error codes often tell us the fault before we arrive, so we bring the right part.' },
  { icon: Truck, title: 'A technician comes to you', text: 'Same business day for service clients in Saskatoon; a clear time for Regina and area.' },
  { icon: ThumbsUp, title: 'Fixed and tested', text: 'We test print, copy and scan before we leave, and tell you if anything else is wearing out.' },
];

const problems = [
  { issue: 'Paper jams', fix: 'Roller replacement, sensor cleaning, paper path cleaning' },
  { issue: 'Streaks, lines or faded prints', fix: 'Drum, fuser and transfer belt service, toner replacement' },
  { issue: "Can't print from computers", fix: 'Network setup, drivers and connection troubleshooting' },
  { issue: 'Error codes on the screen', fix: 'Diagnosis and replacement of the failed part' },
  { issue: 'Scanner or feeder problems', fix: 'Feeder rollers, glass cleaning, scan-to-email setup' },
  { issue: 'Grinding or clicking noises', fix: 'Gear, motor and fuser inspection before it gets worse' },
];

export default function PhotocopierRepairs() {
  return (
    <>
      <PageHero
        eyebrow="Same-business-day response in Saskatoon"
        title="Photocopier & Printer Repair in Saskatoon & Regina"
        subtitle="We fix every major brand of office printer, photocopier and multifunction device onsite at your office, with genuine parts."
        ctaLabel="Book a Repair"
        ctaTo="/contact?service=priority-repairs#quote-form"
        points={['Every major brand', 'Onsite at your office', 'Genuine parts', 'Upfront quote before work starts']}
      />

      <QuickAnswer question="Who repairs office printers and photocopiers in Saskatoon and Regina?">
        Vonex Business Solutions repairs and services office printers, photocopiers and multifunction devices of
        every major brand onsite in Saskatoon and Regina, including Kyocera, HP, Canon, Konica Minolta, Xerox,
        and Lexmark. Service clients in Saskatoon get same-business-day response; for Regina and area we give you a clear time on the call. Call (306) 881-0341 or request service online.
      </QuickAnswer>

      {/* BRANDS */}
      <section className="py-14 bg-white border-b border-gray-100">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">We Repair Every Major Brand</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Whatever is in your office, one call gets it fixed. Don't see your brand? Call us — we probably service it.
            </p>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {brands.map((b) => {
              const tile = 'flex h-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 font-semibold text-gray-800';
              return (
                <li key={b.name}>
                  {b.to ? (
                    <Link to={b.to} className={`${tile} hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 transition-colors`}>
                      <CheckCircle className="h-4 w-4 text-primary-600 flex-shrink-0" />
                      {b.name}
                    </Link>
                  ) : (
                    <span className={tile}>
                      <CheckCircle className="h-4 w-4 text-primary-600 flex-shrink-0" />
                      {b.name}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Repair & Service Options</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.title} className="bg-white rounded-2xl border border-gray-200 p-7 flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center mb-4">
                  <s.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{s.title}</h3>
                <p className="text-sm font-semibold text-primary-700 mb-3">{s.response}</p>
                <p className="text-gray-600 mb-4">{s.text}</p>
                <ul className="space-y-2 mt-auto">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-gray-700 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">How a Repair Works</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-9 h-9 rounded-full bg-primary-600 text-white font-black flex items-center justify-center">{i + 1}</span>
                  <s.icon className="h-5 w-5 text-primary-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* COMMON PROBLEMS + WHAT TO HAVE READY */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Common Problems We Fix</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {problems.map((p) => (
                <div key={p.issue} className="bg-white rounded-xl border border-gray-200 p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="h-4 w-4 text-primary-600 flex-shrink-0" />
                    <h3 className="font-bold text-gray-900">{p.issue}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{p.fix}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <img loading="lazy"
              src="/repair-technician.webp"
              alt="Technician replacing a toner cartridge in an office copier"
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Have this ready when you call</h3>
              <ul className="space-y-2 text-gray-700">
                {[
                  'Make and model (on the front of the machine)',
                  'Serial number (sticker at the back or inside the front door)',
                  'The error code, or a photo of the screen',
                  'What it is doing, and since when',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    {t}
                  </li>
                ))}
              </ul>
              <Link
                to="/blog/emergency-printer-repair-guide"
                className="inline-flex items-center gap-1 mt-5 text-primary-700 font-semibold hover:underline"
              >
                Printer down? Quick checks to try first <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EMERGENCY */}
      <section className="py-14 bg-white">
        <div className="container-custom">
          <div className="rounded-3xl bg-primary-50 border border-primary-200 p-8 lg:p-10 grid lg:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Emergency printer service</h2>
              <p className="text-gray-700 leading-relaxed max-w-3xl">
                Copier down on a deadline day? Call us first. Service clients are scheduled ahead of everyone else,
                and we tell you on the call when a technician will arrive. If a part has to be ordered, we explain the delay
                and help you find a way to keep printing in the meantime.
              </p>
            </div>
            <a href="tel:306-881-0341" className="btn-primary inline-flex items-center justify-center gap-2 whitespace-nowrap">
              <PhoneCall className="h-5 w-5" /> (306) 881-0341
            </a>
          </div>
        </div>
      </section>

      <FaqSection faqs={pageFaqs['/repairs']} title="Repair Questions" bg="bg-gray-50" />

      <CtaBand
        title="Printer or Copier Down?"
        text="Call us and tell us the make, model and what it's doing. In Saskatoon we can usually have a technician on site the same business day; in Regina and area we'll give you a clear time on the call."
        ctaLabel="Request Service Online"
        ctaTo="/contact?service=priority-repairs#quote-form"
      />
    </>
  );
}
