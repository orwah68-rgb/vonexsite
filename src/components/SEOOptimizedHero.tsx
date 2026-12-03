import React, { useState } from 'react';
import { 
  ArrowRight, Shield, Award, Clock, Phone, 
  Settings, Package, ShieldCheck, RefreshCw, CheckCircle2,
  Wrench, Printer, Users, Check
} from 'lucide-react';
import FreeAssessmentForm from './FreeAssessmentForm';
import { Link } from 'react-router-dom';
import { InternalLink } from './InternalLinks';

export default function HomeContent() {
  const [isAssessmentFormOpen, setIsAssessmentFormOpen] = useState(false);

  return (
    <>
      {/* SECTION 1: HERO — photo background with Get a Quote button */}
      <section className="relative overflow-hidden">
        <img
          src="/hero-office-copier.webp"
          srcSet="/hero-office-copier-sm.webp 900w, /hero-office-copier.webp 1920w"
          sizes="100vw"
          alt="Office worker using a multifunction copier"
          className="absolute inset-0 w-full h-full object-cover object-[70%_30%]"
          {...{ fetchpriority: "high" }}
        />
        <div className="absolute inset-0 bg-blue-900/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-blue-900/95 lg:via-blue-900/80 lg:to-blue-800/30" />

        <div className="relative container-custom py-12 md:py-20 lg:py-24">
          <div className="max-w-3xl">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-400/15 border border-cyan-400/40 rounded-full text-cyan-300 text-sm font-bold mb-6">
                <span className="w-2 h-2 rounded-full bg-cyan-300" />
                Authorized Kyocera, HP, Xerox & Zebra Dealer
              </div>
              <h1 className="text-4xl md:text-6xl font-black leading-tight mb-5">
                Your office copier, handled.
              </h1>
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed mb-7 max-w-xl">
                New and refurbished printers and copiers to buy, lease or rent — plus onsite repairs,
                toner and service from a local team you can actually reach.
              </p>
              <ul className="space-y-3">
                {[
                  'Sales, leasing & rentals',
                  'Managed print & automatic toner',
                  'Onsite repair for all major brands',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 font-semibold text-slate-100">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-700 flex-shrink-0">
                      <Check className="h-4 w-4" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact#quote-form"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-lg font-bold px-8 py-4 rounded-xl shadow-lg shadow-blue-950/40 transition-colors"
                >
                  Get a Quote <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href="tel:306-881-0341"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/70 hover:bg-white hover:text-blue-900 text-white text-lg font-bold px-8 py-4 rounded-xl transition-colors"
                >
                  <Phone className="h-5 w-5" /> (306) 881-0341
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST/OFFER STRIP */}
      <div className="bg-white border-t border-gray-100 py-4">
        <div className="container-custom text-center">
          <p className="text-sm md:text-base font-black uppercase tracking-[0.25em] text-gray-700">
            OFFICE PHOTOCOPIER & PRINTER SPECIALISTS
          </p>
          <p className="text-primary-600 font-black uppercase tracking-widest mt-1">
            Buy • Lease • Rent • Service • Manage
          </p>
        </div>
      </div>

      {/* SECTION 2: BRAND PARTNERS */}
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="container-custom">
          <p className="text-center text-sm md:text-base font-black uppercase tracking-[0.25em] text-gray-700 mb-12">Brands We Service</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center justify-items-center">
            <div className="flex flex-col items-center justify-center group w-full h-16">
              <img src="/Kyocera-logo.png" alt="Kyocera logo" className="max-h-full w-auto grayscale group-hover:grayscale-0 transition-all object-contain" />
            </div>
            <div className="flex flex-col items-center justify-center group w-full h-16">
              <img src="/640px-HP_logo_2012.svg.png" alt="HP logo" className="max-h-full w-auto grayscale group-hover:grayscale-0 transition-all object-contain" />
            </div>
            <div className="flex flex-col items-center justify-center group w-full h-20">
              <img src="/Lexmark-Logo.wine.png" alt="Lexmark logo" className="max-h-full w-auto grayscale group-hover:grayscale-0 transition-all object-contain scale-125" />
            </div>
            <div className="flex flex-col items-center justify-center group w-full h-16">
              <img src="/Xerox-logo.jpg" alt="Xerox logo" className="max-h-full w-auto grayscale group-hover:grayscale-0 transition-all object-contain" />
            </div>
            <div className="flex flex-col items-center justify-center group w-full h-16">
              <img src="/Brother-logo.png" alt="Brother logo" className="max-h-full w-auto grayscale group-hover:grayscale-0 transition-all object-contain" />
            </div>
            <div className="flex flex-col items-center justify-center group w-full h-16">
              <img src="/Zebra-logo-2015-logotype.webp" alt="Zebra logo" className="max-h-full w-auto grayscale group-hover:grayscale-0 transition-all object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE VONEX PROMISE */}
      <section className="py-24 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">The Vonex Promise</h2>
            <div className="h-1.5 w-24 bg-primary-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">

            {/* Card 1 - Loaner Unit */}
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 flex flex-col hover:scale-[1.02] transition-transform">
              <div className="p-4 bg-primary-100 text-primary-600 rounded-2xl w-fit mb-6">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Loaner When You Need It Most</h3>
              <p className="text-gray-600 leading-relaxed flex-grow">
                If equipment we service goes down and can't be fixed quickly, we'll bring in a loaner unit where one is available, so you can keep printing while we sort it out.
              </p>
              <div className="mt-6 text-primary-600 font-black text-xs uppercase tracking-widest">Vonex Promise</div>
            </div>

            {/* Card 2 - Fast Response */}
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 flex flex-col hover:scale-[1.02] transition-transform">
              <div className="p-4 bg-blue-100 text-blue-600 rounded-2xl w-fit mb-6">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Prompt Onsite Response</h3>
              <p className="text-gray-600 leading-relaxed flex-grow">
                Our technicians come to you. Service clients get same-business-day response, so your office keeps printing.
              </p>
              <div className="mt-6 text-blue-600 font-black text-xs uppercase tracking-widest">Vonex Promise</div>
            </div>

            {/* Card 3 - Equipment Support */}
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 flex flex-col hover:scale-[1.02] transition-transform">
              <div className="p-4 bg-primary-100 text-primary-600 rounded-2xl w-fit mb-6">
                <RefreshCw className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ongoing Equipment Support</h3>
              <p className="text-gray-600 leading-relaxed flex-grow">
                We stand behind the equipment we sell and service. If issues arise, our team works to get you back up and running quickly, with loaner units available when needed.
              </p>
              <div className="mt-6 text-primary-600 font-black text-xs uppercase tracking-widest">Vonex Promise</div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: COMPLETE SOLUTIONS */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Complete Print Solutions</h2>
            <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything your office needs to print, copy and scan — from one team.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">

            {/* Card 1 - Sales & Leasing */}
            <div className="bg-gray-50 p-10 rounded-3xl border border-gray-200 flex flex-col hover:scale-[1.02] transition-transform">
              <div className="p-4 bg-blue-100 text-blue-600 rounded-2xl w-fit mb-6">
                <Printer className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Photocopier & Printer Sales & Leasing</h3>
              <p className="text-gray-600 leading-relaxed flex-grow">
                Authorized dealer for Kyocera, HP, Xerox and Zebra. Buy outright or lease. We handle delivery, setup, staff training and ongoing support.
              </p>
              <div className="mt-6 text-blue-600 font-black text-xs uppercase tracking-widest flex items-center gap-2">
                Predictable costs, no surprises
              </div>
            </div>

            {/* Card 2 - Expert Repair */}
            <div className="bg-gray-50 p-10 rounded-3xl border border-gray-200 flex flex-col hover:scale-[1.02] transition-transform">
              <div className="p-4 bg-primary-100 text-primary-600 rounded-2xl w-fit mb-6">
                <Wrench className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Expert Onsite Repair</h3>
              <p className="text-gray-600 leading-relaxed flex-grow">
                Technicians for every major brand, from urgent breakdowns to scheduled maintenance. We come to you.
              </p>
              <div className="mt-6 text-primary-600 font-black text-xs uppercase tracking-widest flex items-center gap-2">
                Fewer tickets, faster fixes
              </div>
            </div>

            {/* Card 3 - Managed Print */}
            <div className="bg-gray-50 p-10 rounded-3xl border border-gray-200 flex flex-col hover:scale-[1.02] transition-transform">
              <div className="p-4 bg-primary-100 text-primary-600 rounded-2xl w-fit mb-6">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Managed Print Services</h3>
              <p className="text-gray-600 leading-relaxed flex-grow">
                One predictable monthly cost for your equipment, toner and service. We monitor your devices and ship toner before you run out.
              </p>
              <div className="mt-6 text-primary-600 font-black text-xs uppercase tracking-widest flex items-center gap-2">
                Print that scales with you
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: SERVICES GRID */}
      <section className="py-20 bg-blue-900">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 items-stretch">
            {[
              { title: "Onsite Repair", desc: "Every major brand repaired, same business day for service clients.", icon: Phone, link: "/repairs", label: "Book Repair" },
              { title: "Managed Print", desc: "Toner, service and parts on one predictable monthly invoice.", icon: Settings, link: "/managed-print", label: "Learn More" },
              { title: "Equipment Sales", desc: "Buy new Kyocera & HP photocopiers and printers with professional setup and training.", icon: Package, link: "/office-equipment", label: "Browse Models" },
              { title: "Service Plans", desc: "Customizable maintenance contracts for peace of mind and priority support.", icon: Shield, link: "/printer-maintenance-contract-saskatoon", label: "View Plans" },
              { title: "Lease & Rental", desc: "Lease new or refurbished equipment, plus short-term rentals for events and busy seasons.", icon: Clock, link: "/lease-rental", label: "Get Quote" }
            ].map((service, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary-500 group flex flex-col h-full transition-all duration-300">
                <div className="p-3 bg-primary-500/10 text-primary-400 rounded-xl group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300 w-fit mb-5">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 min-h-[56px]">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">{service.desc}</p>
                <div className="pt-4 border-t border-white/10/50 mt-auto">
                  <InternalLink to={service.link} className="inline-flex items-center text-[10px] font-black uppercase tracking-widest text-primary-400">
                    {service.label} <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </InternalLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FreeAssessmentForm isOpen={isAssessmentFormOpen} onClose={() => setIsAssessmentFormOpen(false)} />
    </>
  );
}