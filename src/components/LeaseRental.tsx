import React, { useState } from 'react';
import { pageFaqs } from '../data/pageFaqs.js';
import QuickAnswer from './QuickAnswer';
import PageHero from './PageHero';
import CtaBand from './CtaBand';
import LeaseCalculator from './LeaseCalculator';
import { Link } from 'react-router-dom';
import {
  CheckCircle, ArrowRight, Phone, Printer, Activity,
  Zap, Shield, ChevronDown, ChevronUp, Calendar, FileText, Truck
} from 'lucide-react';

const leaseOptions = [
  {
    title: "Long-Term Lease",
    duration: "36, 48 or 60 months",
    service: "equipment-lease",
    description: "A new Kyocera or HP printer or copier for a fixed monthly payment and no large upfront cost. Predictable budgeting, with local support in Saskatoon and Regina.",
    features: [
      "Low, fixed monthly payment",
      "Service and repairs included on managed plans",
      "Upgrade to a newer model at end of term",
      "Delivery, setup and staff training included",
    ],
  },
  {
    title: "Short-Term Rental",
    duration: "1 day to 12 months",
    service: "rentals",
    description: "For elections, events, audits, busy seasons, job-site trailers or a temporary office. No long-term commitment.",
    features: [
      "No long-term commitment",
      "Daily, weekly or monthly rates",
      "Delivery and setup included",
      "Black & white or colour",
    ],
  },
  {
    title: "Lease-to-Own",
    duration: "Buyout at end of term",
    service: "equipment-lease",
    description: "Prefer to own the equipment? Choose a lease with a buyout option at the end of the term.",
    features: [
      "Own the equipment when the term ends",
      "Fixed monthly payments",
      "Buyout amount agreed up front",
      "Service plan available",
    ],
  },
];

const steps = [
  { icon: Phone, title: "Tell us what you print", text: "How many people, roughly how many pages a month, colour or black & white, and whether you need scanning or fax." },
  { icon: FileText, title: "Get a written quote", text: "We recommend a model and send a written quote with the monthly payment and what's included, usually within one business day." },
  { icon: Truck, title: "We deliver and set it up", text: "Our technician installs the device, connects it to your network, sets up scan-to-email and shows your staff how to use it." },
  { icon: Activity, title: "We look after it", text: "On a managed plan we monitor the device, ship toner before you run out and send a local technician when something needs fixing." },
];

const faqs = pageFaqs['/lease-rental'];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
        aria-expanded={open}
      >
        <span className="text-lg font-bold text-gray-900 pr-4">{q}</span>
        {open ? <ChevronUp className="h-5 w-5 text-blue-600 flex-shrink-0" /> : <ChevronDown className="h-5 w-5 text-blue-600 flex-shrink-0" />}
      </button>
      {open && <p className="px-6 pb-5 text-gray-600 leading-relaxed">{a}</p>}
    </div>
  );
}

export default function LeaseRental() {
  return (
    <>
      <PageHero
        eyebrow="Lease · Rent · Lease-to-Own"
        title="Printer & Copier Leasing in Saskatchewan"
        subtitle={<>Lease a new or refurbished printer, copier or multifunction device <strong className="text-white">on 36, 48 or 60 month terms</strong>, or rent one for a day, a week or a season. Delivery, setup and local service for businesses in Saskatoon and Regina.</>}
        ctaLabel="Get a Lease Quote"
        ctaTo="/contact?service=equipment-lease#quote-form"
      />

      <QuickAnswer question="How much does it cost to lease a copier in Saskatchewan?">
        At Vonex, printer and copier leases run 36, 48 or 60 months, with the payment set by the model and volume. Larger multifunction copiers cost more depending on speed, colour and finishing. Leases include
        delivery and setup in Saskatoon and Regina, and service and toner can be added on one monthly invoice.
      </QuickAnswer>

      <section className="bg-white">
        <div className="container-custom pb-4 grid sm:grid-cols-2 gap-4">
          <Link to="/used-copiers-saskatoon" className="rounded-2xl border border-gray-200 p-5 hover:border-primary-300 hover:bg-primary-50 transition-colors">
            <p className="font-bold text-gray-900">Lease a used or refurbished copier →</p>
            <p className="text-sm text-gray-600">Lower monthly payments, backed by a 90-day Vonex warranty.</p>
          </Link>
          <Link to="/switch-copier-provider" className="rounded-2xl border border-gray-200 p-5 hover:border-primary-300 hover:bg-primary-50 transition-colors">
            <p className="font-bold text-gray-900">Already leasing from another provider? →</p>
            <p className="text-sm text-gray-600">We’ll review your current lease and service contract for free and show you your options.</p>
          </Link>
        </div>
      </section>

    <div className="bg-white">
      {/* OPTIONS */}
      <section className="py-20">
        <div className="container-custom">
          <h2 className="text-3xl lg:text-4xl font-black text-gray-900 text-center mb-12">Lease, Rent or Lease-to-Own</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {leaseOptions.map((option) => (
              <div key={option.title} className="border-2 border-gray-100 hover:border-blue-500 rounded-3xl p-8 flex flex-col transition-colors">
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <Printer className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{option.title}</h3>
                <p className="text-sm font-bold text-blue-600 uppercase tracking-wide mb-4">{option.duration}</p>
                <p className="text-gray-600 mb-6">{option.description}</p>
                <ul className="space-y-3 mb-8 flex-grow">
                  {option.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/contact?service=${option.service}#quote-form`}
                  className="w-full bg-blue-900 hover:bg-blue-600 text-white py-4 rounded-xl font-bold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  Get a Quote <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LeaseCalculator />

      {/* MANAGED PLAN */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-black mb-6">Add a Managed Print Plan</h2>
            <p className="text-lg text-gray-300 mb-8">
              Put your lease, service, parts and toner on one monthly invoice, so you know exactly what printing costs each month and have fewer vendors to call.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <Activity className="h-6 w-6 text-primary-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg">Remote monitoring</h3>
                  <p className="text-gray-400">The device reports its status to us, so we often spot a problem before your staff do.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Zap className="h-6 w-6 text-primary-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg">Automatic toner</h3>
                  <p className="text-gray-400">When toner runs low we ship the next genuine cartridge, so you don't run out.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Shield className="h-6 w-6 text-primary-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg">Service and parts included</h3>
                  <p className="text-gray-400">Repairs, parts and labour are covered (physical damage excluded). You just buy paper.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-800 rounded-3xl p-8 border border-white/10">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Calendar className="h-5 w-5 text-primary-400" /> How It Works</h3>
            <ol className="space-y-6">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <div className="w-9 h-9 rounded-full bg-primary-500 text-gray-900 font-black flex items-center justify-center flex-shrink-0">{i + 1}</div>
                  <div>
                    <p className="font-bold">{step.title}</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl lg:text-4xl font-black text-gray-900 text-center mb-10">Leasing Questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => <FAQItem key={f.q} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>

    </div>
      <CtaBand
        title="Need a Rental Fast?"
        text="Election, event, audit or new office opening? Call us. In Saskatoon and area we can often deliver and set up the next business day."
        ctaLabel="Request a Rental"
        ctaTo="/contact?service=rentals#quote-form"
      />
    </>
  );
}
