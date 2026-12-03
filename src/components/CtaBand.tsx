import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

// Shared closing call-to-action used at the bottom of every page.
interface CtaBandProps {
  title?: string;
  text?: string;
  ctaLabel?: string;
  ctaTo?: string;
  ctaHref?: string;
}

export default function CtaBand({
  title = 'Ready to Talk About Your Printers?',
  text = "Tell us what you have and what you need. We'll give you a clear written quote, usually within one business day.",
  ctaLabel = 'Get a Free Quote',
  ctaTo = '/contact#quote-form',
  ctaHref,
}: CtaBandProps) {
  const btn =
    'inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-bold text-lg rounded-xl px-7 py-4 transition-colors';
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container-custom">
        <div className="rounded-3xl bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white px-6 py-12 md:px-14 md:py-14 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">{title}</h2>
          <p className="text-lg text-slate-200 max-w-2xl mx-auto mb-8">{text}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {ctaHref ? (
              <a href={ctaHref} className={btn} {...(ctaHref.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {ctaLabel} <ArrowRight className="h-5 w-5" />
              </a>
            ) : (
              <Link to={ctaTo} className={btn}>
                {ctaLabel} <ArrowRight className="h-5 w-5" />
              </Link>
            )}
            <a
              href="tel:306-881-0341"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:bg-white/10 text-white font-bold text-lg rounded-xl px-7 py-4 transition-colors"
            >
              <Phone className="h-5 w-5" /> (306) 881-0341
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
