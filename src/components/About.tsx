import React from 'react';
import PageHero from './PageHero';
import { Award, Clock, MapPin, Wrench } from 'lucide-react';

const stats = [
  { icon: MapPin, number: "2023",     label: "Founded in Saskatoon" },
  { icon: Award,  number: "4 Brands", label: "Authorized: Kyocera, HP, Xerox, Zebra" },
  { icon: Clock,  number: "Same Business Day", label: "Saskatoon Service Clients" },
  { icon: Wrench, number: "All Brands", label: "Serviced" }
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Locally owned in Saskatoon since 2023"
        title="About Vonex Business Solutions"
        subtitle="We sell, lease, rent and repair office printers, copiers and multifunction devices, supply genuine ink and toner, and offer managed print and IT services to businesses in Saskatoon and Regina."
        ctaLabel="Contact Us"
      />

    <>

      {/* ── PAGE CONTENT ─────────────────────────────────────────────────── */}
      <div>
        <section id="about" className="py-20 bg-white">
          <div className="container-custom">

            <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
              <div>
                <div className="grid grid-cols-2 gap-8">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-2xl mb-4 shadow-md">
                        <stat.icon className="h-8 w-8 text-primary-600" />
                      </div>
                      <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                      <div className="text-gray-600 font-medium">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <img loading="lazy"
                  src="/vonex-bussiness-about-us-opt.webp"
                  alt="Office worker using a multifunction printer"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>

            <div className="bg-primary-50 rounded-3xl p-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Vonex Business Solutions?</h2>
              <p className="text-xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
                One local team for your equipment, supplies and service — and a straight answer on what things cost.
              </p>
              <div className="flex items-center justify-center space-x-3 text-gray-700">
                <MapPin className="h-6 w-6 text-primary-600" />
                <span className="text-lg font-semibold">Proudly Serving Saskatoon & Regina</span>
              </div>
            </div>

          </div>
        </section>
      </div>
    </>
    </>
  );
}