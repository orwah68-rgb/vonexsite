import React, { useState } from 'react';
import QuickAnswer from './QuickAnswer';
import FaqSection from './FaqSection';
import { pageFaqs } from '../data/pageFaqs.js';
import PageHero from './PageHero';
import CtaBand from './CtaBand';
import FreeDesktopProgram from './FreeDesktopProgram';
import { 
  BarChart3, Settings, Shield, TrendingDown, ArrowRight, 
  Phone, Mail, CheckCircle2, Calculator, Zap 
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

// --- MAIN PAGE COMPONENT ---
export default function ManagedPrintServices() {
  const services = [
    {
      icon: BarChart3,
      title: "Assessment & Optimization",
      description: "Analysis of your current print environment to identify immediate cost savings.",
      features: ["Volume analysis", "Cost-per-page audit", "Workflow assessment"]
    },
    {
      icon: Settings,
      title: "Fleet Management",
      description: "We keep track of every device on the plan so you don't have to.",
      features: ["Remote monitoring", "Auto-supply ordering", "Usage tracking"]
    },
    {
      icon: Shield,
      title: "Proactive Maintenance",
      description: "Preventive support to minimize downtime and extend equipment life.",
      features: ["Scheduled maintenance", "Early fixes before breakdowns", "Parts included"]
    },
    {
      icon: TrendingDown,
      title: "Cost Control",
      description: "Usage reports so you can see who prints what and cut waste.",
      features: ["Monthly reporting", "Budget tracking", "Usage analytics"]
    }
  ];

  const benefits = [
    { metric: "1",        description: "Monthly Invoice" },
    { metric: "Auto",     description: "Toner Delivery" },
    { metric: "Same Business Day", description: "Saskatoon service clients" },
    { metric: "Genuine",  description: "Parts & Toner" }
  ];

  const packages = [
    {
      name: "Essential",
      description: "Basic management for small offices",
      features: ["Device monitoring", "Supply management", "Basic reporting", "Standard support"]
    },
    {
      name: "Professional",
      description: "Our most common plan for growing offices",
      features: ["Everything in Essential", "Advanced analytics", "Proactive maintenance", "Priority support", "Cost optimization"]
    },
    {
      name: "Enterprise",
      description: "Full service for larger and multi-location offices",
      features: ["Everything in Professional", "Dedicated account manager", "Custom reporting", "Written response-time commitment", "Fleet planning"]
    }
  ];

  const navigate = useNavigate();
  const handleGetStartedClick = () => navigate('/contact?service=managed-print#quote-form');

  return (
    <>
      <PageHero
        eyebrow="All Brands Supported"
        title="Managed Print Services in Saskatoon and Regina"
        subtitle="Stop buying toner, chasing repairs and paying surprise bills. With managed print, one predictable monthly cost covers your equipment, toner, parts and local service from our Saskatoon team."
        ctaLabel="Request a Free Print Assessment"
        ctaTo="/contact?service=managed-print#quote-form"
      />

      <QuickAnswer question="What are managed print services?">
        Managed print services (MPS) mean one company looks after all your printers and copiers for a predictable
        monthly cost. Vonex monitors your devices, ships genuine toner before you run out, handles maintenance and
        repairs, and sends one invoice, for businesses in Saskatoon and Regina.
      </QuickAnswer>

      <FreeDesktopProgram />

    <>

      {/* ── PAGE CONTENT ─────────────────────────────────────────────────── */}
      <section id="managed-print" className="py-20 bg-white">
        <div className="container-custom">
          
          {/* 2. SERVICES GRID */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {services.map((service, index) => (
              <div key={index} className="p-8 rounded-3xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-xl transition-all group">
                <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-200">
                  <service.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((f, i) => (
                    <li key={i} className="flex items-center text-xs font-bold text-gray-500">
                      <CheckCircle2 className="h-3 w-3 text-blue-500 mr-2" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 3. PROVEN RESULTS */}
          <div className="bg-blue-600 rounded-3xl p-10 mb-20 shadow-2xl shadow-blue-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {benefits.map((b, i) => (
                <div key={i} className="text-center border-r border-white/10 last:border-0">
                  <div className="text-4xl font-black text-white mb-1">{b.metric}</div>
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-wider">{b.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. SERVICE PACKAGES */}
          <div className="mb-20">
            <h2 className="text-3xl font-black text-gray-900 text-center mb-12">Flexible MPS Plans</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <div key={index} className={`relative rounded-3xl p-10 flex flex-col ${index === 1 ? 'bg-blue-900 text-white shadow-2xl scale-105 z-10' : 'bg-gray-50 border border-gray-200'}`}>
                  {index === 1 && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                      Best Value
                    </div>
                  )}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold mb-2">{pkg.name}</h4>
                    <p className={`text-sm ${index === 1 ? 'text-gray-400' : 'text-gray-500'}`}>{pkg.description}</p>
                  </div>
                  <ul className="space-y-4 mb-10 flex-grow">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm font-medium">
                        <CheckCircle2 className={`h-4 w-4 mr-3 ${index === 1 ? 'text-blue-400' : 'text-blue-600'}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={handleGetStartedClick}
                    className={`w-full py-4 rounded-xl font-bold transition-all ${
                      index === 1 ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-xl shadow-blue-500/20' : 'bg-white border border-gray-300 text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 6. HOW IT WORKS */}
          <div className="grid lg:grid-cols-2 gap-16 items-center py-20 border-t border-gray-100">
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-10">Simple 4-Step Onboarding</h2>
              <div className="space-y-10">
                {[
                  { n: "1", t: "Assessment",  d: "We audit your current fleet to find every hidden cost." },
                  { n: "2", t: "Strategy",    d: "We replace inefficient printers with high-yield, lower-cost devices." },
                  { n: "3", t: "Automation",  d: "Monitoring software handles your toner orders and service alerts." },
                  { n: "4", t: "Savings",     d: "You get one predictable monthly invoice instead of separate bills." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-black text-xl">{step.n}</div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{step.t}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{step.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-500/10 rounded-full blur-3xl"></div>
              <img loading="lazy" 
                src="/managed-print-service-vonex-saskatoon-opt.webp" 
                alt="Vonex Managed Print Dashboard"
                className="relative w-full h-auto rounded-3xl shadow-2xl border border-gray-100"
              />
            </div>
          </div>

          {/* 7. RELATED SERVICES */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Explore Related Services</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <Link to="/repairs" className="flex items-center justify-between gap-3 p-5 bg-gray-50 border border-gray-200 rounded-2xl hover:bg-blue-50 hover:border-blue-300 transition-all group">
                <div>
                  <p className="font-bold text-gray-900 group-hover:text-blue-700">Printer Repair</p>
                  <p className="text-sm text-gray-500 mt-0.5">Same business day for Saskatoon service clients</p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
              </Link>
              <Link to="/office-equipment" className="flex items-center justify-between gap-3 p-5 bg-gray-50 border border-gray-200 rounded-2xl hover:bg-blue-50 hover:border-blue-300 transition-all group">
                <div>
                  <p className="font-bold text-gray-900 group-hover:text-blue-700">Office Equipment Sales</p>
                  <p className="text-sm text-gray-500 mt-0.5">Kyocera & HP — new & refurbished</p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
              </Link>
              <Link to="/lease-rental" className="flex items-center justify-between gap-3 p-5 bg-gray-50 border border-gray-200 rounded-2xl hover:bg-blue-50 hover:border-blue-300 transition-all group">
                <div>
                  <p className="font-bold text-gray-900 group-hover:text-blue-700">Lease & Rental Options</p>
                  <p className="text-sm text-gray-500 mt-0.5">36, 48 or 60 month leases</p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
              </Link>
            </div>
          </div>


        </div>
      </section>
    </>
      <FaqSection faqs={pageFaqs['/managed-print']} title="Managed Print Questions" bg="bg-gray-50" />
      <CtaBand
        title="Find Out What You Could Save"
        text="The print assessment is free. We'll compare what you spend now with a managed plan and show you the difference in writing."
        ctaLabel="Request Print Assessment"
        ctaTo="/contact?service=managed-print#quote-form"
      />
    </>
  );
}