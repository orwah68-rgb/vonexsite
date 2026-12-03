import React from 'react';
import { Link } from 'react-router-dom';
import BrandsWeWorkWith from '../components/BrandsWeWorkWith';
import PrinterBrands from '../components/PrinterBrands';
import FaqSection from '../components/FaqSection';
import { pageFaqs } from '../data/pageFaqs.js';

const steps = [
  ['Make and model', 'Found on the front or side of the machine, for example "Kyocera TASKalfa 3253ci".'],
  ['Serial number', 'On a label inside a door or on the back. It tells us the age and exact version.'],
  ['What is going wrong', 'An error code, a jam, streaks on the page, or "it will not scan to email".'],
  ['Where it is', 'Your address, so we can tell you how fast we can get there. We are based in Saskatoon.'],
];

export default function BrandsPage() {
  return (
    <div className="min-h-screen">
      <BrandsWeWorkWith />
      <PrinterBrands />
      <FaqSection faqs={pageFaqs['/brands']} title="Brand Questions" bg="bg-gray-50" />
      <section className="py-16 bg-white">
        <div className="container-custom max-w-5xl">
          <h2 className="text-3xl font-black text-gray-900 text-center mb-10">Not sure where to start? Send us these four things</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {steps.map(([t, d]) => (
              <div key={t} className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
                <h3 className="font-bold text-gray-900 mb-1">{t}</h3>
                <p className="text-gray-600 text-sm">{d}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-8">
            Call <a href="tel:306-881-0341" className="font-bold text-blue-700">(306) 881-0341</a> or{' '}
            <Link to="/contact?service=repair#quote-form" className="font-bold text-blue-700">send the details online</Link>.
          </p>
          <p className="text-center text-sm mt-4">
            <Link to="/brother-printers-saskatoon" className="text-blue-700 hover:underline">Brother printers</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
