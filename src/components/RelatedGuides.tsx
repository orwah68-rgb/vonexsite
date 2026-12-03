import React from 'react';
import { Link } from 'react-router-dom';

export interface GuideLink { to: string; label: string; text: string }

export default function RelatedGuides({ guides }: { guides: GuideLink[] }) {
  return (
    <section className="bg-gray-50 py-12 border-t border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Helpful guides</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {guides.map((g) => (
            <Link
              key={g.to}
              to={g.to}
              className="block bg-white p-5 rounded-xl border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors"
            >
              <h3 className="font-bold text-gray-900 mb-1">{g.label}</h3>
              <p className="text-sm text-gray-600">{g.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
