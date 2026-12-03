import React from 'react';
import { Award, MapPin, Wrench, FileText } from 'lucide-react';

// Honest trust points only. Add real customer reviews here (with the
// customer's permission) as you collect them — never invented ones.
const reasons = [
  {
    icon: Award,
    title: "Authorized Dealer",
    text: "Authorized dealer for Kyocera, HP, Xerox and Zebra.",
  },
  {
    icon: MapPin,
    title: "Local to Saskatoon",
    text: "Our office is at 111 2nd Avenue South. When you call, you talk to the people who will actually do the work.",
  },
  {
    icon: Wrench,
    title: "Every Brand Repaired",
    text: "We repair Canon, Konica Minolta, Xerox, Lexmark, Brother and more.",
  },
  {
    icon: FileText,
    title: "Clear Written Quotes",
    text: "You get the monthly price and what's included in writing before you sign. No surprise fees.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            Why Saskatoon & Regina Businesses Choose Vonex
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A local team that sells, leases and services office printers and copiers, and stands behind the equipment afterwards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {reasons.map((r) => (
            <div key={r.title} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                <r.icon className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{r.title}</h3>
              <p className="text-gray-600 leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
