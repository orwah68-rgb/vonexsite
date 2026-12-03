import React from 'react';
import CtaBand from '../components/CtaBand';
import PageHero from '../components/PageHero';
import {
  ShieldCheck, BadgeCheck, PenTool, BarChart3,
  Lock, CheckCircle2, ArrowRight, Phone, Award
} from 'lucide-react';
import { InternalLink } from '../components/InternalLinks';

const LEXMARK_MODELS = [
  {
    category: "Lexmark Workgroup & A3 Series",
    models: [
      "XC4140, XC4150 series",
      "XM3150, XM5365, XM7355 series",
      "XC9235, XC9245, XC9255 A3 colour MFPs",
    ],
    features: [
      "Built for busy departments",
      "High-yield toner options",
    ],
  },
  {
    category: "Lexmark CS/CX Color Series",
    models: [
      "CX522, CX622, CX625 series",
      "CS725, CS820, CS921 series",
    ],
    features: [
      "Pantone® color calibration",
      "Next-gen e-Task touch interface",
    ],
  },
];

const SECURITY_ITEMS = [
  "Encrypted Hard Disks with Wiping",
  "Trusted Platform Module (TPM) hardware",
  "Certificate-based Authentication",
  "Confidential Print Release",
];

export default function SaskatoonLexmarkService() {
  return (
    <div className="bg-white">

      <PageHero
        eyebrow="Lexmark Printer Service · Saskatoon"
        title="Lexmark Printer Service in Saskatoon"
        subtitle="Lexmark repairs, maintenance and genuine supplies for clinics, law offices and busy workplaces in Saskatoon and Regina."
        ctaLabel="Schedule Lexmark Service"
        ctaTo="/contact?service=priority-repairs#quote-form"
        points={['Experienced Lexmark technicians', 'Genuine Lexmark parts & toner', 'Onsite repairs & maintenance', 'Service contracts for fleets']}
      />


      {/* ── CORE CAPABILITIES ── */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              End-to-end Lexmark support — from procurement to ongoing service — delivered locally.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 card-hover">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <BarChart3 className="text-primary-600 h-6 w-6 flex-shrink-0" /> Supplies &amp; Contracts
              </h3>
              <h4 className="font-bold text-lg text-primary-700 mb-2">Supplies & Maintenance Kits</h4>
              <p className="text-gray-600 mb-6">
                Genuine Lexmark toner, imaging units and maintenance kits, available through shop.vonex.ca
                or delivered with your service visit.
              </p>
              <h4 className="font-bold text-lg text-primary-700 mb-2">Service Contracts</h4>
              <p className="text-gray-600">
                Scheduled maintenance and priority repair for offices running several Lexmark devices.
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 card-hover">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <PenTool className="text-primary-600 h-6 w-6 flex-shrink-0" /> Onsite Technical Support
              </h3>
              <h4 className="font-bold text-lg text-primary-700 mb-2">Priority Response Saskatoon</h4>
              <p className="text-gray-600 mb-6">
                Our technicians carry common Lexmark fusers, rollers, and maintenance kits
                so most repairs can be finished on the first visit.
              </p>
              <h4 className="font-bold text-lg text-primary-700 mb-2">Genuine Parts</h4>
              <p className="text-gray-600">
                We repair Lexmark devices using genuine parts, so your equipment
                keeps running the way it was designed to.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* ── HARDWARE LINEUP ── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Lexmark Hardware for Busy Workgroups
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We specialize in the high-performance XC and XM series, designed for heavy
              workloads and secure data handling.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {LEXMARK_MODELS.map((group, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-2xl border-t-4 border-primary-600 card-hover">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{group.category}</h3>
                <div className="space-y-3 mb-6">
                  {group.models.map((m) => (
                    <div key={m} className="flex items-start gap-2 text-gray-700">
                      <CheckCircle2 className="h-5 w-5 text-primary-600 mt-0.5 flex-shrink-0" /> {m}
                    </div>
                  ))}
                </div>
                <ul className="space-y-2 border-t border-gray-200 pt-4">
                  {group.features.map((f) => (
                    <li key={f} className="text-gray-500 text-sm italic">• {f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── SECURITY — dark contrast section ── */}
      <section className="section-padding bg-blue-900 text-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 flex items-center gap-3">
                <Lock className="text-primary-400 h-8 w-8 flex-shrink-0" /> Full-Spectrum Security
              </h2>
              <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                Lexmark devices include strong security features. We can set them up properly
                so confidential documents stay protected.
              </p>
              <div className="space-y-3">
                {SECURITY_ITEMS.map((item) => (
                  <div key={item} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                    <ShieldCheck className="h-5 w-5 text-primary-400 flex-shrink-0" />
                    <span className="text-gray-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-primary-600/20 p-10 rounded-3xl border border-primary-500/30">
              <h3 className="text-2xl font-bold mb-6 text-white">Why Local Matters</h3>
              <p className="text-gray-300 leading-relaxed text-lg mb-8">
                When a Lexmark printer goes down in a busy Saskatoon medical clinic or
                accounting firm, waiting 3 days for an out-of-province technician isn't an option.{' '}
                <strong className="text-white">
                  Vonex provides local parts, local dispatch, and local accountability.
                </strong>
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-primary-300">Onsite</div>
                  <div className="text-sm text-gray-400">Service Across SK</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-green-400">Same Business Day</div>
                  <div className="text-sm text-gray-400">Response in Saskatoon</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <CtaBand
        title="Need Your Lexmark Printers Looked After?"
        text="From a single repair to a service contract for your whole fleet, our Saskatoon team can help."
        ctaLabel="Request Lexmark Service"
        ctaTo="/contact?service=priority-repairs#quote-form"
      />

    </div>
  );
}