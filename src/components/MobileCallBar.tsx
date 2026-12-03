import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, FileText } from 'lucide-react';

// Always-visible call / quote buttons on phones, where most urgent
// "copier repair near me" searches happen. Hidden on tablets and up.
export default function MobileCallBar() {
  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-40 flex border-t border-gray-200 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
      <a
        href="tel:306-881-0341"
        className="flex-1 flex items-center justify-center gap-2 py-3.5 font-bold text-primary-700"
        aria-label="Call Vonex at (306) 881-0341"
      >
        <Phone className="h-5 w-5" /> Call Now
      </a>
      <Link
        to="/contact#quote-form"
        className="flex-1 flex items-center justify-center gap-2 py-3.5 font-bold text-white bg-primary-600"
      >
        <FileText className="h-5 w-5" /> Get a Quote
      </Link>
    </div>
  );
}
