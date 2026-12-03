import React from 'react';
import { ChevronDown } from 'lucide-react';

// Visible FAQ list. The same questions feed the FAQPage structured data
// (src/data/pageFaqs.js → structured-data.js), so page and schema match.
export default function FaqSection({
  faqs,
  title = 'Questions',
  bg = 'bg-white',
}: {
  faqs: { q: string; a: string }[];
  title?: string;
  bg?: string;
}) {
  return (
    <section className={`py-16 ${bg}`}>
      <div className="container-custom max-w-4xl">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">{title}</h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-gray-200 bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-gray-900">
                {f.q}
                <ChevronDown className="h-5 w-5 text-primary-600 transition-transform group-open:rotate-180 flex-shrink-0" />
              </summary>
              <p className="px-5 pb-5 text-gray-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
