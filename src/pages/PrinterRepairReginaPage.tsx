import React from 'react';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { Wrench, Clock, Shield, Phone, CheckCircle, MapPin, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Wrench,
    title: "Emergency Printer Repair",
    description: "Fast response printer repair for critical business equipment",
    features: ["Priority response for service clients", "Onsite at your office", "All major brands", "Warranty repairs"]
  },
  {
    icon: Clock,
    title: "Preventive Maintenance",
    description: "Regular maintenance to prevent costly breakdowns",
    features: ["Scheduled service visits", "Performance optimization", "Genuine parts", "Extended equipment life"]
  },
  {
    icon: Shield,
    title: "Warranty Service",
    description: "Warranty repairs on Kyocera, HP, Xerox and Zebra, and warranty-compliant service on other brands",
    features: ["Local onsite technicians", "Genuine OEM parts", "Warranty compliance", "Full diagnostics"]
  }
];

const commonIssues = [
  { issue: "Paper Jams", solution: "Roller replacement, sensor calibration, paper path cleaning" },
  { issue: "Poor Print Quality", solution: "Toner replacement, drum cleaning, fuser maintenance" },
  { issue: "Network Connectivity", solution: "Driver updates, network configuration, connectivity troubleshooting" },
  { issue: "Error Codes", solution: "Diagnostic testing, component replacement, software updates" },
  { issue: "Slow Performance", solution: "Memory upgrades, software optimization, hardware maintenance" },
  { issue: "Scanner Issues", solution: "Calibration, glass cleaning, software configuration" }
];

const brands = ["Kyocera", "HP", "Konica Minolta", "Lexmark", "Canon", "Brother", "Xerox"];

export default function PrinterRepairReginaPage() {
  return (
    <>
      <PageHero
        eyebrow="Regina"
        title="Printer Repair in Regina"
        subtitle="Professional printer repair service for Regina businesses. Fast response times, experienced technicians, and warranty-compliant repairs for all major brands."
        ctaLabel="Book a Repair"
        ctaTo="/contact?service=priority-repairs#quote-form"
      />

    <div className="min-h-screen bg-gray-50">
      <section className="section-padding">
        <div className="container-custom">


          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg card-hover">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-2xl mb-6">
                  <service.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Common Issues */}
          <div className="bg-white rounded-3xl p-12 shadow-lg mb-20">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Common Printer Issues We Fix</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {commonIssues.map((item, index) => (
                <div key={index} className="border-l-4 border-primary-600 pl-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.issue}</h3>
                  <p className="text-gray-600">{item.solution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Brands Supported */}
          <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-3xl p-12 mb-20">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">We Service All Major Brands</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {brands.map((brand, index) => (
                <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md">
                  <p className="font-semibold text-gray-900">{brand}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}


          {/* Related Services */}
          <div className="mt-20 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">More Regina Services</h3>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/copier-service-regina"
                className="bg-white border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-primary-600 hover:text-white transition-colors duration-200"
              >
                Copier Service
              </Link>
              <Link
                to="/toner-supplier-regina"
                className="bg-white border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-primary-600 hover:text-white transition-colors duration-200"
              >
                Toner & Supplies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
      <CtaBand
        title="Need Printer Repair in Regina?"
        text="Contact us today for fast, professional printer repair service throughout Regina and the surrounding area."
        ctaLabel="Book a Repair"
        ctaTo="/contact?service=priority-repairs#quote-form"
      />
    </>
  );
}
