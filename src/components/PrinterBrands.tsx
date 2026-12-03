import React from 'react';
import CtaBand from './CtaBand';
import { Link } from 'react-router-dom';

const certifications = [
  { brand: "KYOCERA", color: "text-primary-700", desc: "Authorized Dealer & Local Service", badge: "Authorized" },
  { brand: "HP", color: "text-primary-700", desc: "Authorized Dealer & Local Service", badge: "Authorized" },
  { brand: "CANON", color: "text-primary-700", desc: "Repairs & Genuine Supplies", badge: "" },
  { brand: "KONICA MINOLTA", color: "text-primary-700", desc: "Repairs & Genuine Supplies", badge: "" },
  { brand: "ZEBRA", color: "text-primary-700", desc: "Authorized Dealer & Local Service", badge: "Authorized" },
  { brand: "LEXMARK", color: "text-primary-700", desc: "Repairs & Genuine Supplies", badge: "" },
  { brand: "XEROX", color: "text-primary-700", desc: "Authorized Dealer & Local Service", badge: "Authorized" },
  { brand: "BROTHER", color: "text-primary-700", desc: "Repairs & Genuine Supplies", badge: "" },
];

const comparisonFeatures = [
  { feature: "Technicians who come on-site", vonex: true, other: false },
  { feature: "Same business day for Saskatoon service clients", vonex: true, other: false },
  { feature: "Genuine OEM parts used", vonex: true, other: "Sometimes" },
  { feature: "Warranty stays valid after service", vonex: true, other: false },
  { feature: "One contact for all brands", vonex: true, other: false },
  { feature: "Free print cost audit", vonex: true, other: false },
  { feature: "Saskatoon-based support", vonex: true, other: false },
  { feature: "Managed print contracts", vonex: true, other: false },
];

export default function TrustAndConvert() {
  
  return (
    <div className="bg-white">
      {/* CERTIFICATIONS */}
      <div className="border-b border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="text-center mb-10">
            <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">Authorizations</p>
            <h2 className="text-3xl font-black text-gray-900">
              Brands We Sell & Service
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              Authorized dealer for Kyocera, HP, Xerox and Zebra. We also repair and supply every other major brand using genuine parts.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.brand}
                className="bg-white border border-gray-200 rounded-2xl p-5 text-center hover:border-blue-300 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 bg-gray-50 group-hover:scale-110 transition-transform duration-300">
                  <span className={`font-black text-[10px] leading-tight ${cert.color}`}>{cert.brand}</span>
                </div>
                <p className="text-gray-400 text-xs leading-tight mb-3">{cert.desc}</p>
                {cert.badge && (
                  <div className="inline-flex items-center gap-1 bg-green-50 border border-green-200 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {cert.badge}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* COMPARISON TABLE */}
      <div className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-10">
            <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">Why Local Matters</p>
            <h2 className="text-3xl font-black text-gray-900">Vonex vs. Ordering Online or Big Box</h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-4 px-6 text-gray-400 font-semibold w-1/2"></th>
                  <th className="py-4 px-6 text-center">
                    <div className="bg-blue-600 text-white font-black rounded-xl py-1.5 px-4 text-sm inline-block">
                      Vonex ✓
                    </div>
                  </th>
                  <th className="py-4 px-6 text-center text-gray-400 font-semibold text-sm">Big Box / Online</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {comparisonFeatures.map((item) => (
                  <tr key={item.feature} className="hover:bg-blue-50/30 transition-colors">
                    <td className="py-3.5 px-6 text-gray-700 font-medium">{item.feature}</td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="inline-flex items-center justify-center w-7 h-7 bg-green-100 rounded-full">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      {item.other === false ? (
                        <span className="inline-flex items-center justify-center w-7 h-7 bg-red-50 rounded-full">
                          <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs font-medium">{item.other}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* FINAL CTA */}
      <CtaBand
        title="Ready to Stop Overpaying for Printing?"
        text="Book a free print assessment. We'll show you where your money is going and what a better setup would cost — no obligation."
        ctaLabel="Book a Free Assessment"
        ctaTo="/contact?service=consultation#quote-form"
      />
    </div>
  );
}