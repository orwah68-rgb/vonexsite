import React from 'react';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { Copy, Zap, Shield, Phone, CheckCircle, MapPin, Wrench, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Copy,
    title: "Copier Repair & Service",
    description: "Expert repair and maintenance for all copier models",
    features: ["Fast response times", "All major brands", "Genuine parts", "Warranty service"]
  },
  {
    icon: Zap,
    title: "Maintenance Contracts",
    description: "Preventive maintenance to keep your equipment running smoothly",
    features: ["Scheduled visits", "Parts included", "Priority support", "Extended lifespan"]
  },
  {
    icon: Shield,
    title: "Equipment Support",
    description: "Comprehensive support for multifunction and color copiers",
    features: ["All major brands", "Technical support", "Troubleshooting", "Performance optimization"]
  }
];

const copierModels = [
  { brand: "Kyocera", models: "ECOSYS series, TASKalfa series" },
  { brand: "Lexmark", models: "CX, CS, MX series" },
  { brand: "HP", models: "Color LaserJet, PageWide series" },
  { brand: "Xerox", models: "WorkCentre, VersaLink, AltaLink series" },
  { brand: "Canon", models: "imageRUNNER, imageCLASS series" },
  { brand: "Brother", models: "MFC, DCP series" }
];

const benefits = [
  "Reduced downtime with fast service",
  "Predictable maintenance costs",
  "Extended equipment life",
  "Priority scheduling",
  "Genuine replacement parts",
  "Expert technical support"
];

export default function CopierServiceReginaPage() {
  return (
    <>
      <PageHero
        eyebrow="Regina"
        title="Copier Service in Regina"
        subtitle="Professional copier repair, maintenance, and support services for Regina businesses. From routine maintenance to emergency repairs, we keep your equipment working efficiently."
        ctaLabel="Get a Quote"
        ctaTo="/contact?service=equipment-lease#quote-form"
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

          {/* Supported Models */}
          <div className="bg-white rounded-3xl p-12 shadow-lg mb-20">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Copier Brands We Service</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {copierModels.map((item, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.brand}</h3>
                  <p className="text-gray-600">{item.models}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-3xl p-12 mb-20">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Why Choose Our Service?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-primary-600 mr-4 mt-0.5 flex-shrink-0" />
                  <span className="text-lg text-gray-700 font-medium">{benefit}</span>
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
                to="/printer-repair-regina"
                className="bg-white border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-primary-600 hover:text-white transition-colors duration-200"
              >
                Printer Repair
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
        title="Need Copier Service in Regina?"
        text="Get reliable copier repair and maintenance service for your Regina business. Contact us for fast, professional support."
        ctaLabel="Get a Quote"
        ctaTo="/contact?service=equipment-lease#quote-form"
      />
    </>
  );
}
