import React from 'react';
import CtaBand from '../components/CtaBand';
import PageHero from '../components/PageHero';
import {
  ShieldCheck, Zap, Truck, BadgeCheck,
  PenTool, BarChart3, Lock, CheckCircle2, ArrowRight, Phone, Award
} from 'lucide-react';
import { InternalLink } from '../components/InternalLinks';

const HP_MODELS = [
  {
    category: "HP LaserJet Enterprise",
    models: [
      "M507, M610, M611, M612 series",
      "MFP M635, M636 series",
      "Color LaserJet M555, M751, M776",
    ],
    features: [
      "High-volume departmental use",
      "JetIntelligence toner system",
    ],
  },
  {
    category: "HP PageWide Enterprise",
    models: [
      "PageWide Color 765, 780",
      "PageWide Pro MFP 772, 777",
    ],
    features: [
      "Up to 75 ppm color/mono",
      "Lower energy use vs. laser",
    ],
  },
];

const SECURITY_ITEMS = [
  "HP Sure Start self-healing BIOS",
  "Run-time intrusion detection",
  "Encrypted hard drives",
  "Secure pull-print release",
];

const SUPPORT_ITEMS = [
  "Same business day in Saskatoon for service clients",
  "Onsite preventive maintenance",
  "Toner auto-shipment",
  "Single invoice for fleet + service",
];

export default function SaskatoonHpService() {
  return (
    <div className="bg-white">

      <PageHero
        eyebrow="Authorized HP Dealer · Saskatoon"
        title="HP Printer Sales & Service in Saskatoon"
        subtitle="HP LaserJet printers and multifunction devices for Saskatoon and Regina businesses — sold, leased and serviced by our local technicians."
        ctaLabel="Get an HP Lease Quote"
        ctaTo="/contact?service=equipment-lease#quote-form"
        points={['Local HP service', 'Genuine HP parts & toner', 'Zero-down HP LaserJet leases', 'Managed print with auto toner']}
      />


      {/* ── CORE SERVICES ── */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              End-to-end HP support — from leasing to ongoing service — delivered locally in Saskatoon and Regina.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 card-hover">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <BarChart3 className="text-primary-600 h-6 w-6 flex-shrink-0" /> Sales &amp; Leasing
              </h3>
              <h4 className="font-bold text-lg text-primary-700 mb-2">Zero-Down HP LaserJet Enterprise Leases</h4>
              <p className="text-gray-600 mb-6">
                Lease the latest HP LaserJet Enterprise models with zero down and predictable
                monthly payments tailored to your print volume.
              </p>
              <h4 className="font-bold text-lg text-primary-700 mb-2">Managed Print Services (MPS)</h4>
              <p className="text-gray-600">
                Automate toner replenishment, preventive maintenance, and usage reporting
                so your team never runs out or chases service tickets.
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 card-hover">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <PenTool className="text-primary-600 h-6 w-6 flex-shrink-0" /> Service &amp; Supplies
              </h3>
              <h4 className="font-bold text-lg text-primary-700 mb-2">Onsite Repair</h4>
              <p className="text-gray-600 mb-6">
                Our technicians service HP LaserJet and PageWide models —
                onsite, in Saskatoon and Regina, with genuine HP parts.
              </p>
              <h4 className="font-bold text-lg text-primary-700 mb-2">Genuine HP Parts &amp; Toner In Stock</h4>
              <p className="text-gray-600">
                Order genuine HP toner, drums, and supplies from{' '}
                <strong>shop.vonex.ca</strong> with fast delivery in Saskatoon and Regina.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* ── HP LINEUP ── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              The HP Lineup We Sell &amp; Service
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From compact workgroup LaserJets to high-volume PageWide MFPs, we deploy the right
              HP fleet for your office and stand behind it with local service.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {HP_MODELS.map((group, idx) => (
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


      {/* ── SECURITY & LOCAL SUPPORT — dark contrast section ── */}
      <section className="section-padding bg-blue-900 text-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-8 flex items-center gap-3">
                <Lock className="text-primary-400 h-8 w-8 flex-shrink-0" /> Security &amp; Workflow
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SECURITY_ITEMS.map((item) => (
                  <div key={item} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                    <ShieldCheck className="h-5 w-5 text-primary-400 flex-shrink-0" />
                    <span className="text-gray-200 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary-600/20 p-10 rounded-3xl border border-primary-500/30">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-white">
                <Truck className="text-primary-400 h-7 w-7 flex-shrink-0" /> Local Vonex Support
              </h3>
              <ul className="space-y-4">
                {SUPPORT_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-primary-400 flex-shrink-0" />
                    <span className="text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-4 mt-8">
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
        title="Ready to Lease, Buy or Service Your HP Printers?"
        text="Talk to our local team about HP LaserJet leases, managed print or onsite repair anywhere in Saskatoon and Regina."
        ctaLabel="Get an HP Quote"
        ctaTo="/contact?service=equipment-lease#quote-form"
      />

    </div>
  );
}