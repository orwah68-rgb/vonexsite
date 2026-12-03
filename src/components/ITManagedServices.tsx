import React from 'react';
import PageHero from './PageHero';
import CtaBand from './CtaBand';
import FaqSection from './FaqSection';
import { pageFaqs } from '../data/pageFaqs.js';
import { useNavigate } from 'react-router-dom';
import { 
  Monitor, Shield, Cloud, Headphones, Server, TrendingUp, 
  CheckCircle, Clock, DollarSign, Users, ArrowRight, 
  Award, Phone, ShieldAlert, ShieldCheck, MapPin, Zap 
} from 'lucide-react';

const services = [
  {
    icon: Shield,
    title: "Cybersecurity First",
    description: "Layered protection for your computers, email and network, plus training so your staff can spot phishing.",
    features: ["Managed antivirus & endpoint protection", "Firewall management", "Email & phishing protection", "Staff security training"]
  },
  {
    icon: Headphones,
    title: "Responsive Help Desk",
    description: "Call, email or open a ticket and talk to a local technician who knows your setup.",
    features: ["Remote support during business hours", "Onsite visits in Saskatoon", "Local technicians", "Proactive monitoring"]
  },
  {
    icon: Cloud,
    title: "Cloud & Disaster Recovery",
    description: "Regular backups stored in Canada, so you can get your files back after a hardware failure, fire or ransomware attack.",
    features: ["Cloud Backup & DR", "Microsoft 365 Management", "Secure Data Migration", "Business Continuity Planning"]
  }
];

const stats = [
  { number: "Local", label: "Saskatoon Team", sublabel: "Onsite when you need it" },
  { number: "Remote", label: "Monitoring", sublabel: "Alerts on managed devices" },
  { number: "1", label: "Monthly Price", sublabel: "Per user or per device" },
  { number: "Free", label: "IT Risk Check", sublabel: "No obligation" }
];

export default function ITManagedServices() {
  const navigate = useNavigate();
  const handleLeadMagnetClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/contact?service=it-services#quote-form');
  };

  return (
    <>
      <PageHero
        eyebrow="IT Support in Saskatoon & Regina"
        title="Stop Fighting Your IT. Start Growing Your Business."
        subtitle="Managed IT services for small and mid-size offices: help desk, security, backups and Microsoft 365, for a predictable monthly price. Local, from our Saskatoon office."
        ctaLabel="Book a Free IT Risk Check"
        ctaTo="/contact?service=it-services#quote-form"
      />

    <section id="it-managed-services" className="bg-white">
      {/* ALERT BANNER REMOVED */}

      <div className="container-custom pt-12 pb-8">
        {/* 2. REFACTORED HERO */}
        <div className="text-center mb-20">
          {/* THE HIGH-CONVERSION OFFER CARD */}
          <div className="bg-white p-8 rounded-[2rem] shadow-2xl max-w-4xl mx-auto border-2 border-blue-100 flex flex-col md:flex-row items-center gap-8 text-left mb-16">
            <div className="bg-blue-50 p-6 rounded-2xl shrink-0">
              <ShieldCheck className="h-12 w-12 text-blue-600" />
            </div>
            <div className="flex-grow">
              <h3 className="text-2xl font-black text-gray-900 mb-2">Free IT Risk Check</h3>
              <p className="text-gray-600 font-medium italic">We'll review your backups, security and weak spots, and tell you what we'd fix first. No cost, no pressure.</p>
            </div>
            <button 
              onClick={handleLeadMagnetClick}
              className="w-full md:w-auto bg-blue-600 text-white px-10 py-5 rounded-xl font-black text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-lg"
            >
              Get My Audit <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 3. PROVEN RESULTS BAR */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32 bg-blue-900 rounded-[3rem] p-12 text-white shadow-xl">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-black text-blue-400 mb-2">{stat.number}</div>
              <div className="text-lg font-bold">{stat.label}</div>
              <div className="text-gray-400 text-sm">{stat.sublabel}</div>
            </div>
          ))}
        </div>

        {/* 4. CORE SERVICES */}
        <div className="mb-32">
          <h2 className="text-4xl font-black text-gray-900 text-center mb-16">What's Included</h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 border border-gray-200 rounded-3xl p-10 hover:border-blue-300 transition-all group flex flex-col h-full">
                <div className="p-4 bg-white rounded-2xl w-fit shadow-md mb-8 group-hover:scale-110 transition-transform">
                  <service.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-8 font-medium leading-relaxed">{service.description}</p>
                <ul className="space-y-4 flex-grow">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 font-bold text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 5. THE "MOAT" - LOCAL SPEED */}
        <div className="grid lg:grid-cols-2 gap-16 items-center bg-blue-600 rounded-[4rem] p-12 lg:p-20 text-white overflow-hidden relative">
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">Local IT Support. <br/>Not a Call Centre.</h2>
            <p className="text-xl text-blue-100 mb-10 leading-relaxed">
              When your network goes down in the middle of a workday, you want someone local who already knows your setup.
              Managed clients get priority response and onsite visits when a remote fix isn't enough.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:306-881-0341" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-black flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
                <Phone className="h-5 w-5" /> (306) 881-0341
              </a>
              <button onClick={handleLeadMagnetClick} className="bg-blue-800/50 border border-blue-400 text-white px-8 py-4 rounded-xl font-black hover:bg-blue-800 transition-colors">
                Claim Free Audit
              </button>
            </div>
          </div>
          <div className="relative">
             <div className="absolute -inset-4 bg-blue-400/20 blur-3xl rounded-full"></div>
             <img loading="lazy" 
               src="/it-support.webp" 
               alt="Local IT Support Saskatoon" 
               className="rounded-3xl shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
             />
          </div>
        </div>

      </div>
    </section>
      <FaqSection faqs={pageFaqs['/it-managed-services']} title="IT Services Questions" bg="bg-gray-50" />
      <CtaBand
        title="Ready for IT That Just Works?"
        text="Book a free IT risk check and see where you stand. No cost, no pressure."
        ctaLabel="Book My Free IT Risk Check"
        ctaTo="/contact?service=it-services#quote-form"
      />
    </>
  );
}